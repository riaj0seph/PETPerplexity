# PET Perplexity Troubleshooting Guide

This guide addresses common issues encountered during installation and running of PET Perplexity.

## 🔧 Installation Issues

### Python Dependencies

#### Issue: `pip install` fails with permission errors
**Solution:**
```bash
# Use virtual environment (recommended)
python3 -m venv venv
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate
pip install -r requirements.txt
```

#### Issue: PyTorch installation fails or is slow
**Solution:**
```bash
# Install PyTorch separately first
pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu

# Then install other dependencies
pip install -r requirements.txt
```

#### Issue: EasyOCR SSL certificate errors
**Symptoms:** SSL certificate verification errors during EasyOCR initialization
**Solution:**
```bash
# Update certificates
pip install --upgrade certifi urllib3

# Alternative: Set environment variable
export SSL_CERT_FILE=$(python -m certifi)
```

#### Issue: OpenCV installation fails on Windows
**Solution:**
```bash
# Install Visual C++ redistributables first
# Download from: https://aka.ms/vs/17/release/vc_redist.x64.exe

# Then reinstall opencv
pip uninstall opencv-python
pip install opencv-python
```

### Node.js Dependencies

#### Issue: `npm install` fails in backend
**Solution:**
```bash
cd backend
npm cache clean --force
npm install
```

#### Issue: Module not found errors
**Solution:**
```bash
# Ensure package.json has "type": "module"
# Check that all imports use .js extensions for local files
```

## 🚀 Runtime Issues

### AI Server Issues

#### Issue: AI server takes too long to start
**Cause:** First run downloads AI models (~2GB)
**Solution:**
- Ensure stable internet connection
- Wait for model downloads to complete
- Check console output for download progress

#### Issue: "CUDA out of memory" errors
**Solution:**
```bash
# Force CPU-only mode
export CUDA_VISIBLE_DEVICES=""
python ai_server.py
```

#### Issue: EasyOCR initialization fails
**Symptoms:** SSL errors or download failures
**Solution:**
- System automatically falls back to CLIP-only detection
- No action needed, functionality continues with reduced accuracy

### Backend API Issues

#### Issue: Node.js server crashes with module errors
**Solution:**
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

#### Issue: Port conflicts
**Solution:**
```bash
# Change ports in respective files:
# ai_server.py: uvicorn.run(app, host="0.0.0.0", port=8001)
# server.js: const PORT = process.env.PORT || 5002;
```

### Frontend Issues

#### Issue: Frontend won't start
**Solution:**
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

#### Issue: API connection errors
**Symptoms:** Network errors when uploading images
**Solution:**
- Verify backend servers are running
- Check console for CORS errors
- Ensure correct API endpoints in frontend code

## 🔍 Debugging Steps

### Check Service Health

1. **AI Server Health:**
   ```bash
   curl http://localhost:8000/health
   # Expected: {"status":"healthy","ai_models":"loaded"}
   ```

2. **Backend API Health:**
   ```bash
   curl http://localhost:5001/api/health
   # Expected: {"status":"healthy","timestamp":"...","uptime":...}
   ```

3. **Frontend Access:**
   ```bash
   curl http://localhost:5173
   # Should return HTML content
   ```

### Verify Dependencies

```bash
cd backend
python check_dependencies.py
```

### Check Logs

1. **AI Server Logs:** Check console output for model loading progress
2. **Backend Logs:** Look for request/response errors
3. **Frontend Logs:** Check browser developer console

## 🐛 Common Error Messages

### "ModuleNotFoundError: No module named 'torch'"
**Solution:** Install PyTorch: `pip install torch torchvision`

### "Error: Cannot find module 'express'"
**Solution:** Install Node dependencies: `cd backend && npm install`

### "EADDRINUSE: address already in use"
**Solution:** Kill processes using the port or change port numbers

### "SSL: CERTIFICATE_VERIFY_FAILED"
**Solution:** Update certificates: `pip install --upgrade certifi`

### "RuntimeError: CUDA out of memory"
**Solution:** Use CPU mode or reduce batch size

## 💡 Performance Optimization

### Reduce Memory Usage
```bash
# Use CPU-only mode
# Windows (Command Prompt): set CUDA_VISIBLE_DEVICES=
# Windows (PowerShell): $env:CUDA_VISIBLE_DEVICES=""  
# Linux/Mac: export CUDA_VISIBLE_DEVICES=""

# Reduce model precision (if needed)
# Edit ai_server.py to use smaller models
```

### Speed Up Model Loading
- Models are cached after first download
- Use SSD storage for faster loading
- Ensure adequate RAM (8GB+ recommended)

## 🔄 Reset Instructions

### Complete Reset
```bash
# Stop all servers (Ctrl+C in each terminal)

# Clean Python cache
cd backend
rm -rf __pycache__ .pytest_cache

# Clean Node modules
rm -rf node_modules package-lock.json
cd ../frontend
rm -rf node_modules package-lock.json

# Reinstall everything
cd ..
./setup.sh  # Linux/Mac
# or
setup_windows.bat  # Windows
```

### Reset AI Models
```bash
# Clear model cache (models will re-download)
rm -rf ~/.cache/huggingface
rm -rf ~/.EasyOCR
rm -rf ~/.ultralytics
```

## 📞 Getting Help

### Before Reporting Issues

1. Run dependency checker: `python check_dependencies.py`
2. Check all three services are running
3. Verify network connectivity
4. Check system requirements (Python 3.8+, Node.js 16+)
5. Try the reset instructions above

### System Requirements

**Minimum:**
- Python 3.8+
- Node.js 16+
- 4GB RAM
- 5GB free disk space
- Internet connection (for initial setup)

**Recommended:**
- Python 3.10+
- Node.js 18+
- 8GB RAM
- SSD storage
- Stable internet connection

### Useful Commands

```bash
# Check versions
python3 --version
node --version
npm --version

# Check running processes
ps aux | grep python
ps aux | grep node

# Check port usage
netstat -tulpn | grep :8000
netstat -tulpn | grep :5001
netstat -tulpn | grep :5173

# Monitor system resources
top
htop
```

## 🔐 Security Notes

- The application runs locally by default
- No external network access required after initial setup
- AI models are downloaded from trusted sources (Hugging Face, Ultralytics)
- Uploaded images are processed locally and deleted after analysis

## 📝 Logging

Enable detailed logging for debugging:

```bash
# AI Server
export PYTHONPATH=.
export LOG_LEVEL=DEBUG
python ai_server.py

# Backend API
export NODE_ENV=development
node server.js

# Frontend
npm run dev -- --debug
```