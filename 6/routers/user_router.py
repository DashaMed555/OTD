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

@router.get("/posts")
async def get_posts(user: User = Depends(current_active_user)):
    try:
        response = requests.get(POSTS_URL)
        response.raise_for_status()
        return response.json()
    except requests.RequestException as error:
        raise HTTPException(status_code=500, detail=str(error))

@router.post("/invert-image")
async def invert_image(file: UploadFile = File(...), user: User = Depends(current_active_user)):
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    try:
        image_bytes = await file.read()
        image = Image.open(BytesIO(image_bytes))
        if image.mode != 'RGB':
            background = Image.new('RGB', image.size)
            background.paste(image)
            image = background
        
        inverted_image = Image.eval(image, lambda x: 255 - x)

        output_buffer = BytesIO()
        inverted_image.save(output_buffer, format="JPEG")
        output_buffer.seek(0)
        inverted_image_bytes = output_buffer.getvalue()
        return Response(content=inverted_image_bytes, media_type="image/jpeg")
    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))
