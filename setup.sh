#!/bin/bash

echo "🚀 Setting up PET Perplexity - AI Bottle Analysis System"
echo "=================================================="

# Detect OS for cross-platform compatibility
OS="$(uname -s)"
case "${OS}" in
    Linux*)     MACHINE=Linux;;
    Darwin*)    MACHINE=Mac;;
    CYGWIN*)    MACHINE=Cygwin;;
    MINGW*)     MACHINE=MinGw;;
    MSYS*)      MACHINE=Git;;
    *)          MACHINE="UNKNOWN:${OS}"
esac

echo "Detected OS: $MACHINE"

# Check Python (try python3 first, then python)
PYTHON_CMD=""
if command -v python3 &> /dev/null; then
    PYTHON_CMD="python3"
elif command -v python &> /dev/null; then
    # Check if it's Python 3
    python_version=$(python -c 'import sys; print(sys.version_info.major)' 2>/dev/null)
    if [ "$python_version" = "3" ]; then
        PYTHON_CMD="python"
    fi
fi

if [ -z "$PYTHON_CMD" ]; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ first."
    echo "   Download from: https://www.python.org/downloads/"
    exit 1
fi

# Check Python version
python_version=$($PYTHON_CMD -c 'import sys; print(".".join(map(str, sys.version_info[:2])))')
required_version="3.8"
if [ "$(printf '%s\n' "$required_version" "$python_version" | sort -V | head -n1)" != "$required_version" ]; then
    echo "❌ Python $python_version detected. Python 3.8+ required."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Python $python_version and Node.js are installed"

# Setup Backend
echo ""
echo "📦 Setting up Backend..."
cd backend

echo "Upgrading pip..."
$PYTHON_CMD -m pip install --upgrade pip

echo "Installing Python dependencies (this may take several minutes)..."
echo "⚠️  First run will download AI models (~2GB), ensure stable internet connection"
$PYTHON_CMD -m pip install -r requirements.txt

if [ $? -ne 0 ]; then
    echo "❌ Failed to install Python dependencies"
    echo "💡 Try using virtual environment:"
    echo "   $PYTHON_CMD -m venv venv"
    if [ "$MACHINE" = "MinGw" ] || [ "$MACHINE" = "Git" ] || [ "$MACHINE" = "Cygwin" ]; then
        echo "   venv/Scripts/activate"
    else
        echo "   source venv/bin/activate"
    fi
    echo "   pip install -r requirements.txt"
    exit 1
fi

echo "Checking Python dependencies..."
$PYTHON_CMD check_dependencies.py
if [ $? -ne 0 ]; then
    echo "❌ Dependency check failed"
    exit 1
fi

echo "Installing Node.js dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install Node.js dependencies"
    exit 1
fi

cd ..

# Setup Frontend
echo ""
echo "🎨 Setting up Frontend..."
cd frontend

npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install Frontend dependencies"
    exit 1
fi

cd ..

echo ""
echo "✅ Setup completed successfully!"
echo ""
echo "🚀 To start the application:"
echo "   Terminal 1: cd backend && $PYTHON_CMD ai_server.py"
echo "   Terminal 2: cd backend && node server.js"
echo "   Terminal 3: cd frontend && npm run dev"
echo ""
echo "📊 Access the application at: http://localhost:5173"
echo ""
echo "⚠️  Note: First run will download AI models (~2GB), ensure stable internet"