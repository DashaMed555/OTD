import numpy as np
import cv2
import torch
from transformers import AutoProcessor, AutoModelForZeroShotObjectDetection
from fastapi import APIRouter, UploadFile, File, HTTPException, Response, Depends
import requests
from PIL import Image
from io import BytesIO

from models.models import User
from auth.auth import current_active_user

POSTS_URL = "https://jsonplaceholder.typicode.com/posts"

router = APIRouter(
    prefix="/user",
    tags=["User"]
)

device = "cuda" if torch.cuda.is_available() else "cpu"
model_id = "IDEA-Research/grounding-dino-base"
processor = AutoProcessor.from_pretrained(model_id)
model = AutoModelForZeroShotObjectDetection.from_pretrained(model_id).to(device)
prompt = ['road sign .']

@router.get("/posts")
async def get_posts(user: User = Depends(current_active_user)):
    try:
        response = requests.get(POSTS_URL)
        response.raise_for_status()
        return response.json()
    except requests.RequestException as error:
        raise HTTPException(status_code=500, detail=str(error))

@router.post("/process-image")
async def process_image(file: UploadFile = File(...), user: User = Depends(current_active_user)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    try:
        image_bytes = await file.read()
        np_buffer = np.frombuffer(image_bytes, dtype=np.uint8)
        frame = cv2.imdecode(np_buffer, cv2.IMREAD_COLOR)
        height, width, _ = frame.shape

        inputs = processor(images=frame, text=prompt, return_tensors="pt").to(device)

        with torch.no_grad():
            outputs = model(**inputs)
            
        results = processor.post_process_grounded_object_detection(
            outputs,
            inputs.input_ids,
            threshold=0.4,
            text_threshold=0.4
        )[0]
        results = [{"box": box, "label": label, "score": score} for box, label, score in zip(results["boxes"], results["labels"], results["scores"])]
        for result in results:
            x0, y0, x1, y1 = result["box"]
            x0 = int(x0 * width)
            y0 = int(y0 * height)
            x1 = int(x1 * width)
            y1 = int(y1 * height)
            cv2.rectangle(frame, (x0, y0), (x1, y1), (0, 0, 255), 3)

        for result in results:
            x0, y0, _, _ = result["box"]
            x0 = int(x0 * width)
            y0 = int(y0 * height)
            label = result["label"]
            score = result["score"]
            cv2.putText(
                img=frame,
                text=f"{label} {score:.2f}", 
                org=(x0 + 13, y0 + 13), 
                fontFace=cv2.FONT_HERSHEY_SIMPLEX,
                fontScale=0.5,
                color=(255, 0, 0),
                thickness=2,
                lineType=cv2.FILLED,
            )

        ok, encoded = cv2.imencode(".jpg", frame)
        if not ok:
            raise RuntimeError("Failed to encode image")

        return Response(content=encoded.tobytes(), media_type="image/jpeg")
    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))
