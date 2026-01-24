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
        print("Or run dependency checker: python check_dependencies.py")
        return False

def start_ai_server():
    """Start the Python AI server"""
    print("🚀 Starting AI Server on port 8000...")
    # Try python3 first, then python
    python_cmd = "python3"
    try:
        subprocess.run([python_cmd, "--version"], check=True, capture_output=True)
    except (subprocess.CalledProcessError, FileNotFoundError):
        python_cmd = "python"
    
    return subprocess.Popen([
        python_cmd, "ai_server.py"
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
    print("⚠️  First run may take several minutes to download AI models (~2GB)")
    print("⚠️  Ensure stable internet connection for model downloads")
    
    # Start AI server
    ai_process = start_ai_server()
    print("⏳ Waiting for AI server to load models...")
    time.sleep(5)  # Give AI server more time to start
    
    # Start Node.js server
    node_process = start_node_server()
    time.sleep(3)  # Give Node server time to start
    
    print("\n✅ Both servers are starting up...")
    print("🤖 AI Server: http://localhost:8000")
    print("🌐 API Server: http://localhost:5001")
    print("📊 Frontend: http://localhost:5173 (run 'npm run dev' in frontend folder)")
    print("\n💡 Tips:")
    print("   - First run downloads AI models, please be patient")
    print("   - Check server logs above for any errors")
    print("   - Use Ctrl+C to stop all servers")
    print("\n⚠️  Press Ctrl+C to stop all servers")
    
    try:
        # Wait for both processes
        while True:
            time.sleep(1)
            
            # Check if processes are still running
            if ai_process.poll() is not None:
                print("❌ AI Server stopped unexpectedly")
                print("💡 Check the error messages above")
                break
            if node_process.poll() is not None:
                print("❌ Node.js Server stopped unexpectedly")
                print("💡 Check the error messages above")
                break
                
    except KeyboardInterrupt:
        print("\n🛑 Shutting down servers...")
        
        # Terminate processes
        ai_process.terminate()
        node_process.terminate()
        
        # Wait for graceful shutdown
        try:
            ai_process.wait(timeout=10)
            node_process.wait(timeout=10)
        except subprocess.TimeoutExpired:
            print("⚠️  Force killing processes...")
            ai_process.kill()
            node_process.kill()
        
        print("✅ All servers stopped")

if __name__ == "__main__":
    main()