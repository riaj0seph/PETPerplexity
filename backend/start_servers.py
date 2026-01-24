#!/usr/bin/env python3
"""
Startup script for PET Perplexity servers
Starts both the Python AI server and Node.js API server
"""

import subprocess
import sys
import time
import os
import signal
from pathlib import Path

def check_requirements():
    """Check if required dependencies are installed"""
    try:
        import torch
        import ultralytics
        import cv2
        import easyocr
        import transformers
        import fastapi
        import uvicorn
        print("✅ All Python dependencies are installed")
        return True
    except ImportError as e:
        print(f"❌ Missing Python dependency: {e}")
        print("Please install requirements: pip install -r requirements.txt")
        return False

def start_ai_server():
    """Start the Python AI server"""
    print("🚀 Starting AI Server on port 8000...")
    return subprocess.Popen([
        "python3", "ai_server.py"
    ], cwd=Path(__file__).parent)

def start_node_server():
    """Start the Node.js API server"""
    print("🚀 Starting Node.js API Server on port 5000...")
    return subprocess.Popen([
        "node", "server.js"
    ], cwd=Path(__file__).parent)

def main():
    if not check_requirements():
        sys.exit(1)
    
    print("🔄 Starting PET Perplexity Backend Services...")
    
    # Start AI server
    ai_process = start_ai_server()
    time.sleep(3)  # Give AI server time to start
    
    # Start Node.js server
    node_process = start_node_server()
    time.sleep(2)  # Give Node server time to start
    
    print("\n✅ Both servers are starting up...")
    print("🤖 AI Server: http://localhost:8000")
    print("🌐 API Server: http://localhost:5000")
    print("📊 Frontend: http://localhost:5173 (run 'npm run dev' in frontend folder)")
    print("\n⚠️  Press Ctrl+C to stop all servers")
    
    try:
        # Wait for both processes
        while True:
            time.sleep(1)
            
            # Check if processes are still running
            if ai_process.poll() is not None:
                print("❌ AI Server stopped unexpectedly")
                break
            if node_process.poll() is not None:
                print("❌ Node.js Server stopped unexpectedly")
                break
                
    except KeyboardInterrupt:
        print("\n🛑 Shutting down servers...")
        
        # Terminate processes
        ai_process.terminate()
        node_process.terminate()
        
        # Wait for graceful shutdown
        try:
            ai_process.wait(timeout=5)
            node_process.wait(timeout=5)
        except subprocess.TimeoutExpired:
            print("⚠️  Force killing processes...")
            ai_process.kill()
            node_process.kill()
        
        print("✅ All servers stopped")

if __name__ == "__main__":
    main()