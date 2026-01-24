import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only JPG, JPEG, and PNG files are allowed'));
    }
  }
});

// Create uploads directory if it doesn't exist
import fs from 'fs';
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'PET Perplexity Backend API',
    version: '1.0.0',
    status: 'running'
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Upload and analyze bottles endpoint
app.post('/api/analyze', upload.array('images', 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        error: 'No files uploaded',
        message: 'Please upload at least one image file'
      });
    }

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock analysis results (in real implementation, this would call AI model)
    const mockResults = generateMockAnalysis(req.files.length);

    res.json({
      success: true,
      message: 'Analysis completed successfully',
      data: mockResults,
      filesProcessed: req.files.length,
      processingTime: 2.0
    });

  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({
      error: 'Analysis failed',
      message: error.message
    });
  }
});

// Mock analysis function (replace with actual AI model integration)
function generateMockAnalysis(imageCount) {
  const colors = ['clear', 'light_blue', 'green', 'brown', 'mixed'];
  const materials = ['PET', 'Non-PET'];
  const sizes = ['200ml', '500ml', '1L', '2L'];
  const brands = ['Bisleri', 'Kinley', 'Aquafina', 'Coca-Cola', 'Generic'];

  const bottleCount = Math.floor(Math.random() * 50) + 50; // 50-100 bottles
  const bottles = [];

  for (let i = 0; i < bottleCount; i++) {
    const isPET = Math.random() > 0.06; // 94% PET rate
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = sizes[Math.floor(Math.random() * sizes.length)];
    const brand = brands[Math.floor(Math.random() * brands.length)];

    let weight = 0;
    switch (size) {
      case '200ml': weight = Math.random() * 5 + 12; break;
      case '500ml': weight = Math.random() * 8 + 18; break;
      case '1L': weight = Math.random() * 10 + 30; break;
      case '2L': weight = Math.random() * 15 + 45; break;
      default: weight = 22;
    }

    bottles.push({
      id: i + 1,
      color,
      material: isPET ? 'PET' : 'Non-PET',
      size,
      brand,
      weight: parseFloat(weight.toFixed(1)),
      confidence: parseFloat((Math.random() * 15 + 85).toFixed(1)),
    });
  }

  // Calculate statistics
  const totalBottles = bottles.length;
  const petBottles = bottles.filter(b => b.material === 'PET').length;
  const totalWeight = bottles.reduce((sum, b) => sum + b.weight, 0);
  const petRate = totalBottles > 0 ? (petBottles / totalBottles) * 100 : 0;

  let grade = 'F';
  if (petRate >= 95) grade = 'A';
  else if (petRate >= 90) grade = 'A';
  else if (petRate >= 85) grade = 'B+';
  else if (petRate >= 80) grade = 'B';
  else if (petRate >= 75) grade = 'C+';
  else if (petRate >= 70) grade = 'C';
  else if (petRate >= 60) grade = 'D';

  // Calculate pricing
  const clearBottles = bottles.filter(b => b.material === 'PET' && b.color === 'clear');
  const coloredBottles = bottles.filter(b => b.material === 'PET' && b.color !== 'clear');
  
  const clearWeight = clearBottles.reduce((sum, b) => sum + b.weight, 0) / 1000;
  const coloredWeight = coloredBottles.reduce((sum, b) => sum + b.weight, 0) / 1000;

  const clearValue = clearWeight * 45;
  const coloredValue = coloredWeight * 32;
  const totalValue = clearValue + coloredValue;

  return {
    bottles,
    stats: {
      totalBottles,
      petBottles,
      nonPetBottles: totalBottles - petBottles,
      totalWeight: parseFloat((totalWeight / 1000).toFixed(2)),
      petRate: parseFloat(petRate.toFixed(1)),
      grade,
    },
    pricing: {
      clearWeight: parseFloat(clearWeight.toFixed(2)),
      coloredWeight: parseFloat(coloredWeight.toFixed(2)),
      clearValue: parseFloat(clearValue.toFixed(2)),
      coloredValue: parseFloat(coloredValue.toFixed(2)),
      totalValue: parseFloat(totalValue.toFixed(2)),
    },
    imagesProcessed: imageCount
  };
}

// Error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        error: 'File too large',
        message: 'File size should not exceed 10MB'
      });
    }
  }
  
  res.status(500).json({
    error: 'Internal server error',
    message: error.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: 'The requested endpoint does not exist'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 PET Perplexity Backend running on port ${PORT}`);
  console.log(`📊 API Documentation: http://localhost:${PORT}/`);
  console.log(`🏥 Health Check: http://localhost:${PORT}/api/health`);
});