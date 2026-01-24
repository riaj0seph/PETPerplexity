# PET Perplexity Frontend

Frontend application for PET Perplexity - Automated Polymer Segregator.

## Features

- **Multi-file Upload**: Upload multiple bottle images simultaneously (JPG, JPEG, PNG)
- **AI-Powered Analysis**: Real-time backend API integration for accurate polymer identification
- **Professional Design**: Clean, modern interface with professional styling
- **Comprehensive Analytics**: Detailed breakdowns with interactive charts
- **Export Functionality**: Download results as CSV or PDF reports
- **Responsive Design**: Works seamlessly across all device sizes
- **API Integration**: Connected to Express.js backend for real analysis processing

## Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Interactive data visualization
- **Lucide React** - Beautiful icon library
- **React Dropzone** - Drag & drop file uploads

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Preview production build**
   ```bash
   npm run preview
   ```

## Usage

1. **Upload Images**: Drag and drop or click to select multiple bottle images
2. **Analyze**: Click the analyze button to process your images
3. **View Results**: See comprehensive analysis results and statistics
4. **Explore Analytics**: View detailed charts and breakdowns
5. **Export Data**: Download your results as CSV or PDF

## File Support

- **Formats**: JPG, JPEG, PNG
- **Size Limit**: 10MB per file
- **Multiple Files**: Upload and analyze multiple images at once

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Dashboard/
│   │   ├── Upload/
│   │   ├── Results/
│   │   └── Analytics/
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   ├── mockData.js
│   │   └── exportUtils.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── .env
├── .env.example
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Features Overview

### Upload Component
- Drag & drop interface
- Multiple file selection
- File validation and preview
- Progress indicators

### Results Component
- Color-coded bottle cards
- Pagination (24 cards per page)
- Summary statistics
- Pricing breakdown

### Analytics Component
- Interactive charts (Pie, Bar, Donut)
- Color-coded data visualization
- Detailed table with pagination (20 items per page)
- Real-time data from analysis

### Dashboard Component
- Professional navigation
- Export functionality (CSV, PDF)
- Responsive layout
- Smooth transitions

## Customization

### Colors
The application uses a professional color scheme:
- **Primary**: Emerald/Green shades
- **Secondary**: Blue for accents
- **Background**: Slate/Gray tones
- **Bottle Colors**: Realistic color representation

### Layout
- **Grid**: Responsive grid system (1-4 columns)
- **Cards**: Professional card design with color coding
- **Navigation**: Clean top navigation bar
- **Pagination**: Smart pagination controls

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Adding New Features

1. **New Components**: Add to `src/components/`
2. **Utilities**: Add to `src/utils/`
3. **Styling**: Use Tailwind CSS classes
4. **Icons**: Use Lucide React icons

## API Integration

The frontend now connects to the backend API for real-time analysis:

### API Service
- **Location**: `src/services/api.js`
- **Base URL**: Configurable via `VITE_API_URL` environment variable
- **Default**: `http://localhost:5000`

### Endpoints Used
- **Health Check**: `GET /api/health`
- **Image Analysis**: `POST /api/analyze`

### Configuration
Set the backend URL in your `.env` file:
```env
VITE_API_URL=http://localhost:5000
```

### Error Handling
- Network errors are caught and displayed to users
- Loading states during API calls
- Retry functionality for failed requests

## Integration with Backend

The frontend communicates with the PET Perplexity backend API:

- **Upload Endpoint**: `POST /api/analyze`
- **File Format**: multipart/form-data
- **Response**: JSON with analysis results
- **Error Handling**: Comprehensive error handling with user feedback

The API service handles:
- File upload with FormData
- Response parsing and validation
- Error handling and user feedback
- Environment-based URL configuration

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- **Bundle Size**: Optimized with Vite
- **Code Splitting**: Automatic code splitting
- **Image Optimization**: Efficient image handling
- **Responsive**: Mobile-first design