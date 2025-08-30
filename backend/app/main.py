from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from .DTOs.graph_data import GraphData
from typing import List
from .apply_operations import apply_operations, reverse_apply_operations
import numpy as np
import base64
import cv2
import os

app = FastAPI()

from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],            # permite cualquier origen
    allow_credentials=True,
    allow_methods=["*"],            # permite todos los métodos (GET, POST, ...)
    allow_headers=["*"],            # permite todos los headers
)

# Expose the public folder
if not os.path.exists("public"):
    os.makedirs("public")

app.mount("/public", StaticFiles(directory="public"), name="public")

# Store decoded images in memory (you could also save them to disk)
decoded_images: List[np.ndarray] = []

@app.post("/process")
def upload_graph(data: GraphData):
    global decoded_images
    decoded_images.clear()

    for img_str in data.images:
        try:
            # Decode base64
            img_bytes = base64.b64decode(img_str)
            np_arr = np.frombuffer(img_bytes, np.uint8)
            # Decode into numpy array (BGR image)
            img_np = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)
            if img_np is None:
                return {"error": "Failed to decode image into numpy array."}
            
            decoded_images.append(img_np.astype(np.uint8))

            processed_images = reverse_apply_operations(data.nodes, data.edges, decoded_images)

            if not processed_images:
                return {"error": "No processed images returned."}
        except Exception as e:
            return {"error": f"Failed to decode image: {str(e)}"}

    return {"processed_images": processed_images}


@app.get("/")
def root():
    return {"message": "FastAPI minimal server with static public folder and graph upload endpoint."}
