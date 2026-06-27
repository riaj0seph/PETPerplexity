import cv2
import torch
import numpy as np
from ultralytics import YOLO
from transformers import pipeline
from PIL import Image

BOTTLE_CLASS_ID = 39
CONF_THRES = 0.25

MATERIAL_LABELS = [
    "a transparent PET plastic bottle",
    "a glass bottle",
    "an aluminum can",
    "a plastic container",
    "other object",
]

BRANDS = [
    "Bisleri", "Kinley", "Aquafina",
    "Coca Cola", "Pepsi", "Sprite",
    "Fanta", "Minute Maid", "Tropicana",
]

device = 0 if torch.cuda.is_available() else -1

print("Loading YOLO model...")
yolo = YOLO("yolov8n.pt")
print("YOLO model loaded")

print("Loading CLIP model...")
clip_pipe = pipeline(
    "zero-shot-image-classification",
    model="openai/clip-vit-base-patch32",
    device=device,
)
print("CLIP model loaded")


def detect_color(crop_bgr):
    hsv = cv2.cvtColor(crop_bgr, cv2.COLOR_BGR2HSV)
    sat = hsv[:, :, 1].astype(float)
    val = hsv[:, :, 2].astype(float)
    hue = hsv[:, :, 0].astype(float)

    # Pixels with low saturation are bottle material (not label)
    material = sat < 60
    total_material = material.sum()

    # If most material pixels are also bright, the bottle itself is clear
    if total_material > 0:
        clear_frac = (material & (val > 130)).sum() / total_material
        if clear_frac > 0.5:
            return "clear"

    # Classify coloured bottles by the hue of label/tinted pixels only
    coloured = ~material
    if coloured.sum() == 0:
        return "clear"

    # Use median rather than mean — more robust to small cyan/shadow outliers
    median_hue = float(np.median(hue[coloured]))
    if median_hue < 15 or median_hue > 165:
        return "red"
    elif median_hue < 35:
        return "orange"
    elif median_hue < 70:
        return "green"
    elif median_hue < 130:
        return "blue"
    else:
        return "brown"


def estimate_size(x1, y1, x2, y2, img_h, img_w):
    """Estimate bottle size from bounding box area relative to image."""
    ratio = ((x2 - x1) * (y2 - y1)) / (img_h * img_w)
    if ratio > 0.30:
        return "2L"
    elif ratio > 0.15:
        return "1L"
    elif ratio > 0.05:
        return "500ml"
    else:
        return "200ml"


def classify_material(crop_rgb):
    """Use CLIP zero-shot classification to identify material."""
    pil = Image.fromarray(crop_rgb)
    results = clip_pipe(pil, candidate_labels=MATERIAL_LABELS)
    top = results[0]
    label, score = top["label"], top["score"]
    if "PET plastic" in label:
        return "PET", float(score)
    elif "glass" in label:
        return "Glass", float(score)
    elif "aluminum" in label:
        return "Aluminum", float(score)
    else:
        return "Unknown", float(score)


def identify_brand(crop_rgb):
    """Use CLIP to match against known brands."""
    pil = Image.fromarray(crop_rgb)
    labels = [f"a photo of a {b} bottle" for b in BRANDS]
    results = clip_pipe(pil, candidate_labels=labels)
    top = results[0]
    if top["score"] >= 0.4:
        return top["label"].replace("a photo of a ", "").replace(" bottle", "")
    return "Unknown"


def process_image(image_bgr, start_instance_id=1):
    img_h, img_w = image_bgr.shape[:2]
    image_rgb = cv2.cvtColor(image_bgr, cv2.COLOR_BGR2RGB)
    results = yolo(image_rgb)[0]

    outputs = []
    instance_id = start_instance_id

    for box, cls, conf in zip(
        results.boxes.xyxy,
        results.boxes.cls,
        results.boxes.conf,
    ):
        if int(cls) != BOTTLE_CLASS_ID or conf < CONF_THRES:
            continue

        x1, y1, x2, y2 = map(int, box.tolist())
        crop_bgr = image_bgr[y1:y2, x1:x2]
        crop_rgb = image_rgb[y1:y2, x1:x2]

        material, mat_score = classify_material(crop_rgb)
        color = detect_color(crop_bgr)
        size = estimate_size(x1, y1, x2, y2, img_h, img_w)
        brand = identify_brand(crop_rgb)

        cv2.rectangle(image_bgr, (x1, y1), (x2, y2), (0, 255, 0), 2)
        cv2.putText(
            image_bgr,
            f"#{instance_id} {material}",
            (x1, y1 - 10),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.7,
            (0, 255, 0),
            2,
        )

        outputs.append({
            "instance": instance_id,
            "brand": brand,
            "material": material,
            "color": color,
            "size": size,
            "coordinates": {"x1": x1, "y1": y1, "x2": x2, "y2": y2},
            "confidence": float(conf),
            "material_confidence": mat_score,
        })
        instance_id += 1

    return image_bgr, outputs, instance_id
