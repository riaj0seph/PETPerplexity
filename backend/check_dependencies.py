#!/usr/bin/env python3
"""
Dependency checker for PET Perplexity
Verifies all required dependencies are installed and working
"""

import sys
import importlib
import subprocess
import platform

def check_python_version():
    """Check if Python version is compatible"""
    version = sys.version_info
    if version.major < 3 or (version.major == 3 and version.minor < 8):
        print(f"❌ Python {version.major}.{version.minor} detected. Python 3.8+ required.")
        return False
    print(f"✅ Python {version.major}.{version.minor}.{version.micro} - Compatible")
    return True

def check_package(package_name, import_name=None):
    """Check if a package is installed and importable"""
    if import_name is None:
        import_name = package_name
    
    try:
        importlib.import_module(import_name)
        print(f"✅ {package_name} - Installed")
        return True
    except ImportError:
        print(f"❌ {package_name} - Missing")
        return False

def check_system_info():
    """Display system information"""
    print(f"\n🖥️  System Information:")
    print(f"   Platform: {platform.system()} {platform.release()}")
    print(f"   Architecture: {platform.machine()}")
    print(f"   Python: {sys.version}")

def main():
    print("🔍 PET Perplexity Dependency Checker")
    print("=" * 50)
    
    check_system_info()
    print(f"\n📦 Checking Dependencies:")
    
    # Check Python version first
    if not check_python_version():
        sys.exit(1)
    
    # Core dependencies
    dependencies = [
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
    
    missing_packages = []
    
    for package_name, import_name in dependencies:
        if not check_package(package_name, import_name):
            missing_packages.append(package_name)
    
    print(f"\n📊 Summary:")
    if missing_packages:
        print(f"❌ {len(missing_packages)} packages missing:")
        for package in missing_packages:
            print(f"   - {package}")
        print(f"\n💡 To install missing packages:")
        print(f"   pip install -r requirements.txt")
        sys.exit(1)
    else:
        print(f"✅ All dependencies installed successfully!")
        print(f"\n🚀 Ready to run PET Perplexity!")
        print(f"   Start AI server: python ai_server.py")

if __name__ == "__main__":
    main()