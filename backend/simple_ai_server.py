from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import numpy as np
from PIL import Image
import io
import base64
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="PET Perplexity AI Server (Simple)", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {
        "message": "PET Perplexity AI Server (Simple Mode)",
        "version": "1.0.0",
        "status": "running",
        "note": "This is a simplified version for testing without heavy AI models"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "ai_models": "mock_mode"
    }

def generate_mock_detections(image_filename, image_size):
    """Generate mock bottle detections for testing"""
    # Simulate 2-5 bottles detected per image
    num_bottles = np.random.randint(2, 6)
    detections = []
    
    brands = ["Bisleri", "Kinley", "Aquafina", "Coca Cola", "Pepsi", "Sprite", "Fanta", "Unknown"]
    
    for i in range(num_bottles):
        brand = np.random.choice(brands)
        detection = {
            "instance": i + 1,
            "brand": brand
        }
        detections.append(detection)
    
    return detections

def create_mock_processed_image(original_image, detections):
    """Create a mock processed image with detection boxes drawn"""
    # For now, just return the original image as base64
    # In a real implementation, this would draw bounding boxes
    
    # Convert PIL image to base64
    buffer = io.BytesIO()
    original_image.save(buffer, format='JPEG')
    img_base64 = base64.b64encode(buffer.getvalue()).decode('utf-8')
    
    return f"data:image/jpeg;base64,{img_base64}"

def calculate_bottle_stats(bottles_data):
    """Calculate statistics from bottle detection results"""
    if not bottles_data:
        return {
            "totalBottles": 0,
            "petBottles": 0,
            "nonPetBottles": 0,
            "totalWeight": 0.0,
            "petRate": 0.0,
            "grade": "F"
        }
    
    total_bottles = len(bottles_data)
    # Assume all detected bottles are PET for now
    pet_bottles = total_bottles
    non_pet_bottles = 0
    
    # Estimate weight based on bottle count (rough estimation)
    total_weight = total_bottles * 30  # 30g average per bottle
    
    pet_rate = (pet_bottles / total_bottles) * 100 if total_bottles > 0 else 0
    
    # Calculate grade based on PET rate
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
        "totalBottles": total_bottles,
        "petBottles": pet_bottles,
        "nonPetBottles": non_pet_bottles,
        "totalWeight": round(total_weight / 1000, 2),  # Convert to kg
        "petRate": round(pet_rate, 1),
        "grade": grade
    }

def calculate_pricing(bottles_data):
    """Calculate pricing based on bottle analysis"""
    if not bottles_data:
        return {
            "clearWeight": 0.0,
            "coloredWeight": 0.0,
            "clearValue": 0.0,
            "coloredValue": 0.0,
            "totalValue": 0.0
        }
    
    clear_weight = 0
    colored_weight = 0
    
    for bottle in bottles_data:
        # Estimate weight (30g average)
        weight = 30  # grams
        
        # Classify as clear or colored based on brand (rough classification)
        clear_brands = ["Bisleri", "Kinley", "Aquafina"]
        if bottle.get("brand", "Unknown") in clear_brands:
            clear_weight += weight
        else:
            colored_weight += weight
    
    # Convert to kg
    clear_weight_kg = clear_weight / 1000
    colored_weight_kg = colored_weight / 1000
    
    # Calculate values (₹45/kg for clear, ₹32/kg for colored)
    clear_value = clear_weight_kg * 45
    colored_value = colored_weight_kg * 32
    total_value = clear_value + colored_value
    
    return {
        "clearWeight": round(clear_weight_kg, 2),
        "coloredWeight": round(colored_weight_kg, 2),
        "clearValue": round(clear_value, 2),
        "coloredValue": round(colored_value, 2),
        "totalValue": round(total_value, 2)
    }

def estimate_bottle_properties(bottle_data, image_filename):
    """Estimate additional bottle properties"""
    # Simple heuristic based on brand
    brand = bottle_data.get("brand", "Unknown")
    
    # Size estimation
    if brand in ["Coca Cola", "Pepsi"]:
        size = "500ml"
        weight = 25
    elif brand in ["Bisleri", "Kinley"]:
        size = "1L"
        weight = 35
    else:
        size = "500ml"
        weight = 30
    
    # Color estimation
    if brand in ["Coca Cola", "Pepsi"]:
        color = "brown"
    elif brand in ["Sprite"]:
        color = "green"
    elif brand in ["Aquafina"]:
        color = "light_blue"
    else:
        color = "clear"
    
    return {
        "size": size,
        "weight": weight,
        "color": color,
        "material": "PET"  # Assume PET for detected bottles
    }

@app.post("/analyze")
async def analyze_images(files: List[UploadFile] = File(...)):
    try:
        if not files:
            raise HTTPException(status_code=400, detail="No files uploaded")
        
        logger.info(f"Processing {len(files)} images in mock mode")
        
        all_bottles = []
        processed_images = []
        bottle_id_counter = 1
        
        for file_idx, file in enumerate(files):
            # Validate file type
            if not file.content_type.startswith('image/'):
                continue
                
            # Read image
            contents = await file.read()
            image = Image.open(io.BytesIO(contents))
            
            if image is None:
                logger.warning(f"Could not decode image {file.filename}")
                continue
            
            logger.info(f"Processing image {file.filename} ({image.size})")
            
            # Generate mock detections
            detections = generate_mock_detections(file.filename, image.size)
            
            # Create mock processed image
            processed_image_b64 = create_mock_processed_image(image, detections)
            processed_images.append({
                "filename": file.filename,
                "processed_image": processed_image_b64,
                "detections_count": len(detections)
            })
            
            # Process each detected bottle
            for detection in detections:
                bottle_props = estimate_bottle_properties(detection, file.filename)
                
                bottle_data = {
                    "id": bottle_id_counter,
                    "instance": detection["instance"],
                    "brand": detection["brand"],
                    "color": bottle_props["color"],
                    "material": bottle_props["material"],
                    "size": bottle_props["size"],
                    "weight": bottle_props["weight"],
                    "confidence": 85 + (bottle_id_counter % 15),  # Simulated confidence
                    "source_image": file.filename
                }
                
                all_bottles.append(bottle_data)
                bottle_id_counter += 1
        
        if not all_bottles:
            return {
                "success": False,
                "message": "No bottles detected in the uploaded images",
                "data": {
                    "bottles": [],
                    "stats": calculate_bottle_stats([]),
                    "pricing": calculate_pricing([]),
                    "processed_images": processed_images
                }
            }
        
        # Calculate statistics and pricing
        stats = calculate_bottle_stats(all_bottles)
        pricing = calculate_pricing(all_bottles)
        
        logger.info(f"Mock analysis complete: {len(all_bottles)} bottles detected")
        
        return {
            "success": True,
            "message": f"Mock analysis completed successfully. Detected {len(all_bottles)} bottles.",
            "data": {
                "bottles": all_bottles,
                "stats": stats,
                "pricing": pricing,
                "processed_images": processed_images,
                "images_processed": len(files),
                "total_detections": len(all_bottles)
            }
        }
        
    except Exception as e:
        logger.error(f"Analysis error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)