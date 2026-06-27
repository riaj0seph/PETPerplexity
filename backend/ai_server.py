from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import cv2
import numpy as np
import io
import base64
from brand import process_image
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="PET Perplexity AI Server", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SIZE_WEIGHT_G = {"200ml": 20, "500ml": 25, "1L": 35, "2L": 50}


@app.get("/")
async def root():
    return {"message": "PET Perplexity AI Server", "version": "2.0.0", "status": "running"}


@app.get("/health")
async def health_check():
    return {"status": "healthy", "ai_models": "YOLO + CLIP"}


def calculate_bottle_stats(bottles):
    total = len(bottles)
    if not total:
        return {"totalBottles": 0, "petBottles": 0, "nonPetBottles": 0,
                "totalWeight": 0.0, "petRate": 0.0, "grade": "F"}

    pet = sum(1 for b in bottles if b["material"] == "PET")
    non_pet = total - pet
    total_weight_g = sum(b["weight"] for b in bottles)
    pet_rate = (pet / total) * 100

    if pet_rate >= 95:
        grade = "A"
    elif pet_rate >= 90:
        grade = "A-"
    elif pet_rate >= 85:
        grade = "B+"
    elif pet_rate >= 80:
        grade = "B"
    elif pet_rate >= 75:
        grade = "C+"
    elif pet_rate >= 70:
        grade = "C"
    elif pet_rate >= 60:
        grade = "D"
    else:
        grade = "F"

    return {
        "totalBottles": total,
        "petBottles": pet,
        "nonPetBottles": non_pet,
        "totalWeight": round(total_weight_g / 1000, 3),
        "petRate": round(pet_rate, 1),
        "grade": grade,
    }


def calculate_pricing(bottles):
    if not bottles:
        return {"clearWeight": 0.0, "coloredWeight": 0.0,
                "clearValue": 0.0, "coloredValue": 0.0, "totalValue": 0.0}

    clear_g = sum(b["weight"] for b in bottles if b["color"] == "clear")
    colored_g = sum(b["weight"] for b in bottles if b["color"] != "clear")

    clear_kg = clear_g / 1000
    colored_kg = colored_g / 1000
    clear_val = round(clear_kg * 45, 2)
    colored_val = round(colored_kg * 32, 2)

    return {
        "clearWeight": round(clear_kg, 3),
        "coloredWeight": round(colored_kg, 3),
        "clearValue": clear_val,
        "coloredValue": colored_val,
        "totalValue": round(clear_val + colored_val, 2),
    }


@app.post("/analyze")
async def analyze_images(files: List[UploadFile] = File(...)):
    try:
        if not files:
            raise HTTPException(status_code=400, detail="No files uploaded")

        logger.info(f"Processing {len(files)} image(s)")

        all_bottles = []
        processed_images = []
        bottle_id = 1
        instance_id = 1

        for file in files:
            if not file.content_type.startswith("image/"):
                continue

            contents = await file.read()
            arr = np.frombuffer(contents, np.uint8)
            image = cv2.imdecode(arr, cv2.IMREAD_COLOR)

            if image is None:
                logger.warning(f"Could not decode {file.filename}")
                continue

            logger.info(f"Processing {file.filename} {image.shape}")

            processed, detections, instance_id = process_image(image.copy(), instance_id)

            _, buf = cv2.imencode(".jpg", processed)
            img_b64 = base64.b64encode(buf).decode("utf-8")
            processed_images.append({
                "filename": file.filename,
                "processed_image": f"data:image/jpeg;base64,{img_b64}",
                "detections_count": len(detections),
            })

            for det in detections:
                weight = SIZE_WEIGHT_G.get(det["size"], 25)
                all_bottles.append({
                    "id": bottle_id,
                    "instance": det["instance"],
                    "brand": det["brand"],
                    "material": det["material"],
                    "color": det["color"],
                    "size": det["size"],
                    "weight": weight,
                    "coordinates": det["coordinates"],
                    "confidence": round(det["confidence"] * 100, 1),
                    "material_confidence": round(det["material_confidence"] * 100, 1),
                    "source_image": file.filename,
                })
                bottle_id += 1

        if not all_bottles:
            return {
                "success": False,
                "message": "No bottles detected in the uploaded images",
                "data": {
                    "bottles": [],
                    "stats": calculate_bottle_stats([]),
                    "pricing": calculate_pricing([]),
                    "processed_images": processed_images,
                },
            }

        stats = calculate_bottle_stats(all_bottles)
        pricing = calculate_pricing(all_bottles)

        logger.info(f"Done: {len(all_bottles)} bottle(s) detected")

        return {
            "success": True,
            "message": f"Analysis complete. {len(all_bottles)} bottle(s) detected.",
            "data": {
                "bottles": all_bottles,
                "stats": stats,
                "pricing": pricing,
                "processed_images": processed_images,
                "images_processed": len(files),
                "total_detections": len(all_bottles),
            },
        }

    except Exception as e:
        logger.error(f"Analysis error: {e}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
