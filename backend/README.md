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

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` file with your configuration.

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Start production server**
   ```bash
   npm start
   ```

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