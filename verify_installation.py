#!/usr/bin/env python3
"""
Installation verification script for PET Perplexity
Checks all components and provides detailed status report
"""

import sys
import os
import subprocess
import importlib
import platform
import json
from pathlib import Path

def print_header(title):
    """Print a formatted header"""
    print(f"\n{'='*60}")
    print(f"  {title}")
    print(f"{'='*60}")

def print_section(title):
    """Print a formatted section header"""
    print(f"\n🔍 {title}")
    print("-" * 40)

def check_command(command, name):
    """Check if a command is available"""
    try:
        result = subprocess.run([command, "--version"], 
                              capture_output=True, text=True, timeout=10)
        if result.returncode == 0:
            version = result.stdout.strip().split('\n')[0]
            print(f"✅ {name}: {version}")
            return True
    except (subprocess.TimeoutExpired, FileNotFoundError, subprocess.SubprocessError):
        pass
    
    print(f"❌ {name}: Not found or not working")
    return False

def check_python_package(package_name, import_name=None):
    """Check if a Python package is installed"""
    if import_name is None:
        import_name = package_name
    
    try:
        module = importlib.import_module(import_name)
        version = getattr(module, '__version__', 'Unknown version')
        print(f"✅ {package_name}: {version}")
        return True
    except ImportError:
        print(f"❌ {package_name}: Not installed")
        return False

def check_node_package(package_path):
    """Check if Node.js packages are installed"""
    package_json_path = Path(package_path) / "package.json"
    node_modules_path = Path(package_path) / "node_modules"
    
    if not package_json_path.exists():
        print(f"❌ {package_path}: package.json not found")
        return False
    
    if not node_modules_path.exists():
        print(f"❌ {package_path}: node_modules not found")
        return False
    
    try:
        with open(package_json_path) as f:
            package_data = json.load(f)
        
        name = package_data.get('name', 'Unknown')
        version = package_data.get('version', 'Unknown')
        print(f"✅ {package_path}: {name} v{version}")
        return True
    except Exception as e:
        print(f"❌ {package_path}: Error reading package.json - {e}")
        return False

def check_file_exists(file_path, description):
    """Check if a file exists"""
    if Path(file_path).exists():
        print(f"✅ {description}: Found")
        return True
    else:
        print(f"❌ {description}: Missing")
        return False

def check_port_available(port):
    """Check if a port is available"""
    import socket
    try:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            s.bind(('localhost', port))
            print(f"✅ Port {port}: Available")
            return True
    except OSError:
        print(f"⚠️  Port {port}: In use (this is OK if servers are running)")
        return False

def main():
    print_header("PET Perplexity Installation Verification")
    
    # System Information
    print_section("System Information")
    print(f"Platform: {platform.system()} {platform.release()}")
    print(f"Architecture: {platform.machine()}")
    print(f"Python: {sys.version}")
    
    issues = []
    
    # Check System Requirements
    print_section("System Requirements")
    
    # Python version
    version = sys.version_info
    if version.major >= 3 and version.minor >= 8:
        print(f"✅ Python Version: {version.major}.{version.minor}.{version.micro}")
    else:
        print(f"❌ Python Version: {version.major}.{version.minor}.{version.micro} (3.8+ required)")
        issues.append("Python version too old")
    
    # Node.js
    if not check_command("node", "Node.js"):
        issues.append("Node.js not installed")
    
    # npm
    if not check_command("npm", "npm"):
        issues.append("npm not installed")
    
    # Check Python Dependencies
    print_section("Python Dependencies")
    
    python_packages = [
        ("fastapi", "fastapi"),
        ("uvicorn", "uvicorn"),
        ("torch", "torch"),
        ("torchvision", "torchvision"),
        ("ultralytics", "ultralytics"),
        ("opencv-python", "cv2"),
        ("pillow", "PIL"),
        ("easyocr", "easyocr"),
        ("transformers", "transformers"),
        ("numpy", "numpy"),
        ("scipy", "scipy"),
        ("requests", "requests"),
        ("matplotlib", "matplotlib"),
        ("psutil", "psutil"),
    ]
    
    missing_python = []
    for package_name, import_name in python_packages:
        if not check_python_package(package_name, import_name):
            missing_python.append(package_name)
    
    if missing_python:
        issues.append(f"Missing Python packages: {', '.join(missing_python)}")
    
    # Check Node.js Dependencies
    print_section("Node.js Dependencies")
    
    if not check_node_package("backend"):
        issues.append("Backend Node.js dependencies not installed")
    
    if not check_node_package("frontend"):
        issues.append("Frontend Node.js dependencies not installed")
    
    # Check Project Files
    print_section("Project Files")
    
    required_files = [
        ("backend/ai_server.py", "AI Server"),
        ("backend/server.js", "Backend API Server"),
        ("backend/brand.py", "AI Detection Logic"),
        ("backend/requirements.txt", "Python Requirements"),
        ("backend/package.json", "Backend Package Config"),
        ("frontend/package.json", "Frontend Package Config"),
        ("frontend/src/App.jsx", "Frontend App Component"),
    ]
    
    for file_path, description in required_files:
        if not check_file_exists(file_path, description):
            issues.append(f"Missing file: {file_path}")
    
    # Check Network Ports
    print_section("Network Ports")
    check_port_available(8000)  # AI Server
    check_port_available(5001)  # Backend API
    check_port_available(5173)  # Frontend
    
    # Check Disk Space
    print_section("Disk Space")
    try:
        import shutil
        total, used, free = shutil.disk_usage(".")
        free_gb = free // (1024**3)
        if free_gb >= 5:
            print(f"✅ Free Disk Space: {free_gb}GB")
        else:
            print(f"⚠️  Free Disk Space: {free_gb}GB (5GB+ recommended)")
            issues.append("Low disk space")
    except Exception as e:
        print(f"❌ Could not check disk space: {e}")
    
    # Summary
    print_section("Verification Summary")
    
    if not issues:
        print("🎉 All checks passed! PET Perplexity is ready to run.")
        print("\n🚀 To start the application:")
        print("   Option 1: python start_servers.py (in backend folder)")
        print("   Option 2: Use start_windows.bat (Windows)")
        print("   Option 3: Manual start (see README.md)")
    else:
        print(f"❌ Found {len(issues)} issues:")
        for i, issue in enumerate(issues, 1):
            print(f"   {i}. {issue}")
        
        print("\n💡 Suggested fixes:")
        if any("Python" in issue for issue in issues):
            print("   - Install Python dependencies: pip install -r backend/requirements.txt")
        if any("Node.js" in issue for issue in issues):
            print("   - Install Node.js dependencies: cd backend && npm install")
            print("   - Install Frontend dependencies: cd frontend && npm install")
        if any("Missing file" in issue for issue in issues):
            print("   - Ensure you have the complete project files")
        
        print("\n📖 For detailed help, see TROUBLESHOOTING.md")
    
    print(f"\n{'='*60}")

if __name__ == "__main__":
    main()