# PET Perplexity - Automated Polymer Segregator

A full-stack web application for AI-powered bottle analysis and polymer identification. Upload multiple bottle images and receive comprehensive analysis including material classification, recycling value estimates, and detailed analytics.

## 🎉 Project Status: COMPLETED & INTEGRATED

The PET Perplexity application is now fully functional with complete frontend-backend integration:

✅ **Frontend**: React application with professional UI, multi-file upload, analytics dashboard  
✅ **Backend**: Express.js API with file upload handling and mock AI analysis  
✅ **Integration**: Real-time API communication between frontend and backend  
✅ **Features**: All requested features implemented and working  

## Project Structure

```
pet-perplexity/
├── frontend/          # React frontend application
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
├── backend/           # Node.js/Express backend API
│   ├── server.js
│   ├── uploads/
│   ├── package.json
│   └── README.md
├── .gitignore
└── README.md
```

## Features

### Frontend
- **Multi-file Upload**: Upload multiple bottle images simultaneously (JPG, JPEG, PNG)
- **Professional UI**: Clean, modern interface with color-coded bottle visualization
- **Interactive Analytics**: Charts and graphs with real-time data
- **Export Options**: Download results as CSV or PDF
- **Responsive Design**: Works on all device sizes
- **Pagination**: Efficient browsing of large datasets

### Backend
- **RESTful API**: Clean API endpoints for frontend integration
- **File Upload**: Handle multiple image uploads with validation
- **Mock Analysis**: Simulate AI-powered bottle analysis
- **Error Handling**: Comprehensive error handling and validation
- **CORS Support**: Cross-origin resource sharing

## Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Interactive data visualization
- **Lucide React** - Beautiful icon library
- **React Dropzone** - Drag & drop file uploads

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pet-perplexity
   ```

2. **Start Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   npm run dev
   ```
   Backend will run on http://localhost:5000

3. **Start Frontend** (in a new terminal)
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   npm run dev
   ```
   Frontend will run on http://localhost:5173

4. **Open your browser**
   Navigate to http://localhost:5173

## API Integration

The frontend now connects to the backend API for real-time analysis:

- **Frontend**: React app with API integration
- **Backend**: Express.js API with file upload handling
- **Communication**: RESTful API calls with proper error handling

## API Endpoints

### Backend API
- `GET /api/health` - Health check
- `POST /api/analyze` - Upload and analyze bottle images

### File Upload Specifications
- **Supported formats**: JPG, JPEG, PNG
- **Maximum file size**: 10MB per file
- **Maximum files**: 10 files per request

## Development Workflow

### Both Servers Running
With both servers running, you can:

1. **Upload Images**: Use the frontend at http://localhost:5173
2. **API Testing**: Backend API available at http://localhost:5000
3. **Real-time Analysis**: Frontend communicates with backend for image processing
4. **Export Features**: Download CSV/PDF reports from the navbar

### Development Commands

**Backend Development:**
```bash
cd backend
npm run dev    # Start with nodemon (auto-restart)
npm start      # Production start
```

**Frontend Development:**
```bash
cd frontend  
npm run dev    # Start Vite dev server
npm run build  # Build for production
npm run preview # Preview production build
```

### Testing the Integration

1. **Health Check**: Visit http://localhost:5000/api/health
2. **Upload Test**: Use the frontend to upload bottle images
3. **API Response**: Check browser network tab for API calls
4. **Error Handling**: Test with invalid files to see error handling

## Usage

1. **Upload Images**: Drag and drop or select multiple bottle images
2. **Analyze**: Click analyze to process images (simulated AI analysis)
3. **View Results**: See color-coded bottle cards with detailed information
4. **Explore Analytics**: View interactive charts and detailed tables
5. **Export Data**: Download results as CSV or PDF from the navbar

## Development

### Frontend Development
```bash
cd frontend
npm run dev    # Start development server
npm run build  # Build for production
npm run lint   # Run linting
```

### Backend Development
```bash
cd backend
npm run dev    # Start with nodemon
npm start      # Start production server
```

## Features Overview

### Bottle Analysis
- **Color Detection**: Clear, Blue, Green, Brown, Mixed
- **Material Classification**: PET vs Non-PET identification
- **Size Recognition**: 200ml, 500ml, 1L, 2L
- **Brand Detection**: Major bottle brands
- **Confidence Scoring**: Analysis confidence levels

### Data Visualization
- **Color Distribution**: Pie chart with bottle-specific colors
- **Size Distribution**: Bar chart of bottle sizes
- **Material Breakdown**: Donut chart of PET vs Non-PET
- **Brand Distribution**: Horizontal bar chart of brands

### Export Options
- **CSV Export**: Detailed data for spreadsheet analysis
- **PDF Export**: Printable reports and documentation

## Future Enhancements

### Backend
- [ ] Real AI model integration
- [ ] Database integration for data persistence
- [ ] User authentication system
- [ ] API rate limiting
- [ ] Comprehensive logging
- [ ] Unit and integration tests

### Frontend
- [ ] Real-time analysis progress
- [ ] User accounts and history
- [ ] Advanced filtering and search
- [ ] Batch analysis management
- [ ] Mobile app version

## Integration Status

### ✅ Completed Features

**Frontend-Backend Communication:**
- Real-time API calls from React frontend to Express backend
- File upload handling with FormData
- Comprehensive error handling and user feedback
- Loading states during API processing
- Environment-based configuration

**API Endpoints:**
- `GET /api/health` - Backend health check
- `POST /api/analyze` - Image upload and analysis

**Data Flow:**
1. User uploads images via React frontend
2. Frontend sends files to backend via API call
3. Backend processes images and returns analysis data
4. Frontend displays results with interactive charts and tables
5. Users can export data as CSV or PDF

### 🔧 Technical Implementation

**Frontend (`frontend/`):**
- React 18 with Vite build system
- API service layer for backend communication
- Professional UI with Tailwind CSS
- Interactive charts with Recharts
- File upload with react-dropzone

**Backend (`backend/`):**
- Express.js server with CORS support
- Multer for file upload handling
- Mock AI analysis simulation
- Comprehensive error handling
- Environment configuration

**Integration:**
- Environment variables for API URL configuration
- Proper error handling across the stack
- Real-time communication between frontend and backend
- Production-ready setup with proper file structure

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is private and proprietary.

## Support

For support and questions, please refer to the individual README files in the frontend and backend directories.