# PET Perplexity Backend

Backend API for PET Perplexity — automated PET plastic bottle detection and recycling valuation.

## How it works

Two servers run in parallel:

| Server | Port | Role |
|--------|------|------|
| `ai_server.py` (FastAPI) | 8000 | Runs YOLO + CLIP; returns detections |
| `server.js` (Express) | 5001 | API gateway; handles file uploads from the frontend |

**Detection pipeline per image:**
1. YOLO v8n locates bottles (bounding boxes)
2. CLIP classifies each crop as PET plastic / glass / aluminum
3. OpenCV HSV analysis detects actual bottle colour (clear, green, blue, brown…)
4. Bounding box area relative to image size determines volume estimate (200ml → 2L)
5. CLIP zero-shot matches crop against known brands (Bisleri, Coca Cola, Pepsi…)

## Prerequisites

- Python 3.8+ (3.10+ recommended)
- Node.js v16+
- ~3 GB free disk space (for YOLO + CLIP model weights, downloaded once on first run)
- Stable internet connection for that first run

## Installation

### 1. Python dependencies

```bash
# Recommended: use a virtual environment
python -m venv venv
source venv/bin/activate          # Linux / Mac
# venv\Scripts\activate           # Windows

pip install -r requirements.txt
```

### 2. Node dependencies

```bash
npm install
```

### 3. Environment variables

```bash
cp .env.example .env
```

The defaults in `.env.example` work for local development — no changes needed unless you're running on non-standard ports.

## Starting the servers

### Option A — single command (recommended)

```bash
python start_servers.py
```

This checks that all Python dependencies are present, then starts both servers. Press `Ctrl+C` to stop both cleanly.

### Option B — manual (two terminals)

**Terminal 1 — AI server:**
```bash
python ai_server.py
```

**Terminal 2 — API gateway:**
```bash
node server.js
# or for auto-reload during development:
npm run dev
```

### First run

YOLO (`yolov8n.pt`) and CLIP (`openai/clip-vit-base-patch32`) are downloaded automatically on first startup. This takes a few minutes and requires an internet connection. Subsequent starts are instant.

## API reference

### `GET /api/health`

Returns server status.

```json
{ "status": "healthy", "ai_models": "YOLO + CLIP" }
```

### `POST /api/analyze`

Upload one or more images for analysis.

- **Content-Type:** `multipart/form-data`
- **Field name:** `images`
- **Accepted formats:** JPG, JPEG, PNG
- **Max file size:** 10 MB per file
- **Max files per request:** 10

**Response:**
```json
{
  "success": true,
  "message": "Analysis complete. 3 bottle(s) detected.",
  "data": {
    "bottles": [
      {
        "id": 1,
        "instance": 1,
        "brand": "Coca Cola",
        "material": "PET",
        "color": "brown",
        "size": "500ml",
        "weight": 25,
        "confidence": 87.4,
        "material_confidence": 91.2,
        "coordinates": { "x1": 120, "y1": 45, "x2": 310, "y2": 420 },
        "source_image": "photo.jpg"
      }
    ],
    "stats": {
      "totalBottles": 3,
      "petBottles": 2,
      "nonPetBottles": 1,
      "totalWeight": 0.075,
      "petRate": 66.7,
      "grade": "D"
    },
    "pricing": {
      "clearWeight": 0.02,
      "coloredWeight": 0.055,
      "clearValue": 0.9,
      "coloredValue": 1.76,
      "totalValue": 2.66
    },
    "processed_images": [
      {
        "filename": "photo.jpg",
        "processed_image": "data:image/jpeg;base64,...",
        "detections_count": 3
      }
    ],
    "images_processed": 1,
    "total_detections": 3
  }
}
```

Pricing rates: ₹45/kg for clear PET, ₹32/kg for coloured PET.

## Project structure

```
backend/
├── ai_server.py        # FastAPI server — detection logic & response shaping
├── brand.py            # YOLO + CLIP + OpenCV detection (material, colour, size, brand)
├── server.js           # Express API gateway — file upload & forwarding
├── start_servers.py    # Convenience script to start both servers
├── requirements.txt    # Python dependencies
├── package.json        # Node dependencies
├── .env.example        # Environment variable template
└── uploads/            # Temporary upload directory (auto-created)
```

## Troubleshooting

### Python packages fail to install

```bash
# CPU-only PyTorch (faster to download, sufficient for most hardware)
pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu
pip install -r requirements.txt
```

### Port already in use

- AI server port: change the last line of `ai_server.py` (`port=8000`)
- Gateway port: change `PORT` in `.env`

### Force CPU mode (suppress CUDA errors)

```bash
CUDA_VISIBLE_DEVICES="" python ai_server.py
```

### Node packages fail

```bash
npm cache clean --force && npm install
```
