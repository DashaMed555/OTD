from fastapi import FastAPI, UploadFile, File, HTTPException, Response
from fastapi.middleware.cors import CORSMiddleware
import requests
from PIL import Image
from io import BytesIO

POSTS_URL = "https://jsonplaceholder.typicode.com/posts"

app = FastAPI()

origins = [
    "http://localhost:3000"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("user/")
async def root():
    return {"message": "Welcome to FastAPI Server!"}

@app.get("user/posts")
async def get_posts():
    try:
        response = requests.get(POSTS_URL)
        response.raise_for_status()
        return response.json()
    except requests.RequestException as error:
        raise HTTPException(status_code=500, detail=str(error))

@app.post("user/invert-image")
async def invert_image(file: UploadFile = File(...)):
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
