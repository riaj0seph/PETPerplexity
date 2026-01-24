import cv2
import torch
import easyocr
from ultralytics import YOLO
from transformers import pipeline
from PIL import Image

BOTTLE_CLASS_ID = 39
CONF_THRES = 0.3

BRANDS = [
    "Bisleri", "Kinley", "Aquafina",
    "Coca Cola", "Pepsi", "Sprite",
    "Fanta", "Minute Maid", "Tropicana"
]

device = 0 if torch.cuda.is_available() else -1

# Load once (IMPORTANT)
yolo = YOLO("yolov8n.pt")
ocr = easyocr.Reader(["en"], gpu=(device != -1))
clip_pipe = pipeline(
    "zero-shot-image-classification",
    model="openai/clip-vit-base-patch32",
    device=device
)

def process_image(image_bgr):
    image_rgb = cv2.cvtColor(image_bgr, cv2.COLOR_BGR2RGB)
    results = yolo(image_rgb)[0]

    outputs = []
    instance_id = 1

    for box, cls, conf in zip(
        results.boxes.xyxy,
        results.boxes.cls,
        results.boxes.conf
    ):
        if int(cls) != BOTTLE_CLASS_ID or conf < CONF_THRES:
            continue

        x1, y1, x2, y2 = map(int, box.tolist())
        crop = image_rgb[y1:y2, x1:x2]

        # OCR
        text = " ".join([r[1] for r in ocr.readtext(crop)]).lower()
        brand = None
        for b in BRANDS:
            if b.lower() in text:
                brand = b
                break

        # CLIP fallback
        if brand is None:
            pil = Image.fromarray(crop)
            labels = [f"a photo of a {b} bottle" for b in BRANDS]
            res = clip_pipe(pil, candidate_labels=labels)[0]
            brand = res["label"].replace("a photo of a ", "").replace(" bottle", "") \
                if res["score"] >= 0.4 else "Unknown"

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
            "brand": brand
        })
        instance_id += 1

    return image_bgr, outputs
