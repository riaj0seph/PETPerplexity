import cv2
import torch
from ultralytics import YOLO
from transformers import pipeline
from PIL import Image
import ssl
import certifi
import os
import urllib3

# Disable SSL warnings and fix certificate issues
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)
ssl._create_default_https_context = ssl._create_unverified_context

# Set environment variables to bypass SSL issues
os.environ['CURL_CA_BUNDLE'] = ''
os.environ['REQUESTS_CA_BUNDLE'] = ''

BOTTLE_CLASS_ID = 39
CONF_THRES = 0.25  # Balanced threshold for bottle detection

BRANDS = [
    "Bisleri", "Kinley", "Aquafina",
    "Coca Cola", "Pepsi", "Sprite",
    "Fanta", "Minute Maid", "Tropicana"
]

device = 0 if torch.cuda.is_available() else -1

print("Loading YOLO model...")
# Load once (IMPORTANT)
yolo = YOLO("yolov8n.pt")
print("YOLO model loaded successfully")

print("Loading CLIP model...")
clip_pipe = pipeline(
    "zero-shot-image-classification",
    model="openai/clip-vit-base-patch32",
    device=device
)
print("CLIP model loaded successfully")

# Initialize OCR with multiple fallback strategies
OCR_AVAILABLE = False
ocr = None

def init_ocr():
    global ocr, OCR_AVAILABLE
    
    if OCR_AVAILABLE:
        return True
        
    print("Attempting to initialize EasyOCR...")
    
    # Strategy 1: Try with SSL bypass
    try:
        import easyocr
        # Set additional environment variables for EasyOCR
        os.environ['EASYOCR_MODULE_PATH'] = os.path.expanduser('~/.EasyOCR')
        
        # Try to initialize with minimal settings
        ocr = easyocr.Reader(['en'], gpu=(device != -1), download_enabled=True, verbose=False)
        OCR_AVAILABLE = True
        print("EasyOCR initialized successfully")
        return True
    except Exception as e:
        print(f"EasyOCR initialization failed: {e}")
    
    # Strategy 2: Try offline mode if models exist
    try:
        import easyocr
        ocr = easyocr.Reader(['en'], gpu=(device != -1), download_enabled=False, verbose=False)
        OCR_AVAILABLE = True
        print("EasyOCR initialized in offline mode")
        return True
    except Exception as e:
        print(f"EasyOCR offline mode failed: {e}")
    
    print("EasyOCR not available - using CLIP-only brand detection")
    return False

# Try to initialize OCR, but don't fail if it doesn't work
init_ocr()

def process_image(image_bgr, start_instance_id=1):
    image_rgb = cv2.cvtColor(image_bgr, cv2.COLOR_BGR2RGB)
    results = yolo(image_rgb)[0]

    outputs = []
    instance_id = start_instance_id

    for box, cls, conf in zip(
        results.boxes.xyxy,
        results.boxes.cls,
        results.boxes.conf
    ):
        if int(cls) != BOTTLE_CLASS_ID or conf < CONF_THRES:
            continue

        x1, y1, x2, y2 = map(int, box.tolist())
        crop = image_rgb[y1:y2, x1:x2]

        brand = None
        
        # Try OCR first if available
        if OCR_AVAILABLE and ocr is not None:
            try:
                text = " ".join([r[1] for r in ocr.readtext(crop)]).lower()
                for b in BRANDS:
                    if b.lower() in text:
                        brand = b
                        break
            except Exception as e:
                print(f"OCR failed for instance {instance_id}: {e}")
                # Try to reinitialize OCR if it failed
                if not init_ocr():
                    print("OCR reinitialization failed, continuing with CLIP only")

        # CLIP fallback (or primary method if OCR unavailable)
        if brand is None:
            try:
                pil = Image.fromarray(crop)
                labels = [f"a photo of a {b} bottle" for b in BRANDS]
                res = clip_pipe(pil, candidate_labels=labels)[0]
                brand = res["label"].replace("a photo of a ", "").replace(" bottle", "") \
                    if res["score"] >= 0.4 else "Unknown"
            except Exception as e:
                print(f"CLIP failed for instance {instance_id}: {e}")
                brand = "Unknown"

        # Draw
        cv2.rectangle(image_bgr, (x1, y1), (x2, y2), (0,255,0), 2)
        cv2.putText(
            image_bgr,
            f"Instance {instance_id}",
            (x1, y1 - 10),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.8,
            (0,255,0),
            2
        )

        outputs.append({
            "instance": instance_id,
            "brand": brand,
            "coordinates": {
                "x1": x1,
                "y1": y1,
                "x2": x2,
                "y2": y2
            },
            "confidence": float(conf)
        })
        instance_id += 1

    return image_bgr, outputs, instance_id
