# PET Perplexity

AI-powered PET plastic bottle detection and recycling valuation. Upload bottle images and get material classification, brand recognition, size estimation, and recycling value estimates.

## Prerequisites

- Python 3.8+ (3.10+ recommended)
- Node.js 16+
- ~3 GB free disk space (YOLO + CLIP models downloaded on first run)

## Installation

```bash
# Python dependencies
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt

# Node dependencies (backend gateway + frontend)
cd ..
npm install
cd frontend && npm install
```

## Starting the app

**Option A — single command:**
```bash
cd backend
python start_servers.py
# In a second terminal:
cd frontend && npm run dev
```

**Option B — three terminals:**
```bash
# Terminal 1 — AI server (FastAPI, port 8000)
cd backend && python ai_server.py

# Terminal 2 — API gateway (Express, port 5001)
cd backend && node server.js

# Terminal 3 — Frontend (React/Vite, port 5173)
cd frontend && npm run dev
```

Open **http://localhost:5173**

> First run downloads YOLO (`yolov8n.pt`) and CLIP (`openai/clip-vit-base-patch32`) — allow a few minutes and a stable internet connection.

## How it works

```
Frontend (React) → Express gateway (5001) → FastAPI AI server (8000)
```

Per image:
1. YOLO v8n detects bottles (class 39, confidence ≥ 0.25)
2. CLIP classifies each crop as PET / glass / aluminum
3. OpenCV HSV analysis detects colour (clear, green, blue, brown…)
4. Bounding-box area relative to image size estimates volume (200 ml → 2 L)
5. CLIP zero-shot matches crop against known brands (Bisleri, Coca Cola, Pepsi…)

## Project structure

```
backend/
├── ai_server.py      # FastAPI server — detection & response shaping
├── brand.py          # YOLO + CLIP + OpenCV detection logic
├── server.js         # Express API gateway — file upload & forwarding
├── start_servers.py  # Starts both servers in one command
├── requirements.txt  # Python dependencies
└── package.json      # Node dependencies
frontend/
└── src/
    ├── components/   # React UI (Upload, Results, Analytics, Layout)
    ├── services/     # API integration
    └── utils/        # CSV / PDF export
```

## Troubleshooting

**Python packages fail:**
```bash
# CPU-only PyTorch (faster download, sufficient for most hardware)
pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu
pip install -r requirements.txt
```

**CUDA out of memory:**
```bash
CUDA_VISIBLE_DEVICES="" python ai_server.py
```

**Port already in use:**
- AI server: change `port=8000` at the bottom of `ai_server.py`
- Gateway: change `PORT` in `.env`

**Node packages fail:**
```bash
npm cache clean --force && npm install
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Submit a pull request
