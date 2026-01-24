# PET Perplexity Backend

Backend API for PET Perplexity - Automated Polymer Segregator application.

## Features

- **File Upload**: Handle multiple bottle image uploads
- **Mock Analysis**: Simulate AI-powered bottle analysis
- **RESTful API**: Clean API endpoints for frontend integration
- **Error Handling**: Comprehensive error handling and validation
- **CORS Support**: Cross-origin resource sharing for frontend integration

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## Getting Started

## Getting Started

### Prerequisites

- Python 3.8+ (preferably 3.10+)
- Node.js (v16 or higher)
- npm or yarn
- Stable internet connection (for initial AI model downloads)

### Installation

1. **Install Python dependencies**
   ```bash
   # Full installation (recommended)
   pip install -r requirements.txt
   
   # OR minimal installation (faster, limited features)
   pip install -r requirements-minimal.txt
   
   # OR with virtual environment (recommended)
   python -m venv venv
   # Windows: venv\Scripts\activate
   # Linux/Mac: source venv/bin/activate
   pip install -r requirements.txt
   ```

2. **Verify Python installation**
   ```bash
   python check_dependencies.py
   ```

3. **Install Node.js dependencies**
   ```bash
   npm install
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` file with your configuration.

### Starting the Servers

#### Option 1: Start both servers automatically
```bash
python start_servers.py
```

#### Option 2: Start servers manually

**AI Server (Terminal 1):**
```bash
python ai_server.py
```

**Backend API (Terminal 2):**
```bash
npm run dev
# or
node server.js
```

### First Run Notes

- **Model Downloads**: First run downloads AI models (~2GB)
- **Patience Required**: Initial startup can take 5-10 minutes
- **Internet Required**: Stable connection needed for model downloads
- **Disk Space**: Ensure 5GB+ free space

## Troubleshooting

### Common Issues

#### Python Dependencies
```bash
# If pip install fails
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt

# If torch installation is slow
pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu
pip install -r requirements.txt
```

#### Node.js Dependencies
```bash
# If npm install fails
npm cache clean --force
npm install
```

#### SSL Certificate Issues
```bash
# Update certificates
pip install --upgrade certifi urllib3
```

#### Port Conflicts
- AI Server: Edit `ai_server.py` to change port 8000
- Backend API: Edit `server.js` to change port 5001

#### Memory Issues
```bash
# Force CPU-only mode
export CUDA_VISIBLE_DEVICES=""
python ai_server.py
```

For detailed troubleshooting, see [../TROUBLESHOOTING.md](../TROUBLESHOOTING.md)

## API Endpoints

### Health Check
```
GET /api/health
```
Returns server health status.

### Analyze Bottles
```
POST /api/analyze
```
Upload and analyze bottle images.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: Form data with 'images' field containing image files

**Response:**
```json
{
  "success": true,
  "message": "Analysis completed successfully",
  "data": {
    "bottles": [...],
    "stats": {...},
    "pricing": {...}
  },
  "filesProcessed": 3,
  "processingTime": 2.0
}
```

## File Upload Specifications

- **Supported formats**: JPG, JPEG, PNG
- **Maximum file size**: 10MB per file
- **Maximum files**: 10 files per request
- **Upload directory**: `uploads/` (created automatically)

## Development

### Project Structure
```
backend/
├── server.js          # Main server file
├── package.json       # Dependencies and scripts
├── .env.example       # Environment variables template
├── uploads/           # File upload directory
└── README.md          # This file
```

### Adding New Features

1. **Database Integration**: Add MongoDB/PostgreSQL for data persistence
2. **AI Model Integration**: Connect to actual AI model for bottle analysis
3. **Authentication**: Add user authentication and authorization
4. **Rate Limiting**: Implement API rate limiting
5. **Logging**: Add comprehensive logging system

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `MAX_FILE_SIZE` | Maximum file size in bytes | 10485760 |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:5173 |

## Error Handling

The API returns consistent error responses:

```json
{
  "error": "Error type",
  "message": "Detailed error message"
}
```

Common HTTP status codes:
- `200` - Success
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

## Future Enhancements

- [ ] Database integration for data persistence
- [ ] Real AI model integration
- [ ] User authentication system
- [ ] API rate limiting
- [ ] Comprehensive logging
- [ ] Unit and integration tests
- [ ] Docker containerization
- [ ] API documentation with Swagger