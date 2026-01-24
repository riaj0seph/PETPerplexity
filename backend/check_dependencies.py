#!/usr/bin/env python3
"""
Dependency checker for PET Perplexity AI system
Run this script to verify all required packages are installed correctly
Usage: python3 check_dependencies.py
"""

import sys
import importlib

# Core dependencies with their import names
REQUIRED_PACKAGES = {
    'fastapi': 'fastapi',
    'uvicorn': 'uvicorn', 
    'python-multipart': 'multipart',
    'torch': 'torch',
    'torchvision': 'torchvision',
    'ultralytics': 'ultralytics',
    'opencv-python': 'cv2',
    'pillow': 'PIL',
    'easyocr': 'easyocr',
    'transformers': 'transformers',
    'scikit-image': 'skimage',
    'numpy': 'numpy',
    'scipy': 'scipy',
    'requests': 'requests',
    'urllib3': 'urllib3',
    'certifi': 'certifi',
    'matplotlib': 'matplotlib',
    'tqdm': 'tqdm',
    'psutil': 'psutil'
}

def check_package(package_name, import_name):
    """Check if a package is installed and can be imported"""
    try:
        importlib.import_module(import_name)
        return True, "✅ OK"
    except ImportError:
        return False, "❌ Missing"
    except Exception as e:
        return False, f"⚠️  Error: {str(e)[:50]}"

def get_package_version(import_name):
    """Get the version of an installed package"""
    try:
        module = importlib.import_module(import_name)
        if hasattr(module, '__version__'):
            return module.__version__
        elif hasattr(module, 'VERSION'):
            return str(module.VERSION)
        else:
            return "unknown"
    except:
        return "unknown"

def main():
    print("🔍 PET Perplexity - Dependency Check")
    print("=" * 50)
    
    all_good = True
    missing_packages = []
    
    for package_name, import_name in REQUIRED_PACKAGES.items():
        success, message = check_package(package_name, import_name)
        version = get_package_version(import_name) if success else ""
        
        if success:
            print(f"{message} {package_name:<20} (v{version})")
        else:
            print(f"{message} {package_name}")
            all_good = False
            missing_packages.append(package_name)
    
    print("\n" + "=" * 50)
    
    if all_good:
        print("🎉 All dependencies are installed and working!")
        print("\n🚀 You can now run:")
        print("   python3 ai_server.py")
    else:
        print(f"❌ {len(missing_packages)} missing dependencies found:")
        for pkg in missing_packages:
            print(f"   - {pkg}")
        
        print(f"\n💡 To install missing packages:")
        print(f"   pip3 install -r requirements.txt")
    
    # System information
    print(f"\n🖥️  System Information:")
    print(f"   Python version: {sys.version.split()[0]}")
    
    try:
        import torch
        print(f"   PyTorch version: {torch.__version__}")
        print(f"   CUDA available: {torch.cuda.is_available()}")
        if torch.cuda.is_available():
            print(f"   GPU count: {torch.cuda.device_count()}")
    except ImportError:
        print(f"   PyTorch: Not installed")
    
    return all_good

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)