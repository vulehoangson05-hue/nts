#!/bin/bash

echo "🚀 Notification Flow Visualizer - Setup Script"
echo "=============================================="

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js >= 18"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version must be >= 18. Current: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Check Redis
if ! command -v redis-cli &> /dev/null; then
    echo "⚠️ Redis is not installed. Please install Redis or use Docker."
    echo "   Docker: docker run -d -p 6379:6379 redis"
else
    if redis-cli ping &> /dev/null; then
        echo "✅ Redis is running"
    else
        echo "⚠️ Redis is not running. Starting Redis..."
        redis-server --daemonize yes
        sleep 2
        if redis-cli ping &> /dev/null; then
            echo "✅ Redis started successfully"
        else
            echo "❌ Failed to start Redis. Please start it manually."
        fi
    fi
fi

# Install root dependencies
echo ""
echo "📦 Installing root dependencies..."
npm install

# Install backend dependencies
echo ""
echo "📦 Installing backend dependencies..."
cd backend
npm install

# Create .env if not exists
if [ ! -f .env ]; then
    echo "📝 Creating .env from .env.example..."
    cp .env.example .env
    echo "✅ .env created. Please configure your SMTP settings."
fi

# Create data directory
mkdir -p data

cd ..

# Install frontend dependencies
echo ""
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

echo ""
echo "=============================================="
echo "✅ Setup completed successfully!"
echo ""
echo "To start the application:"
echo "  1. Make sure Redis is running"
echo "  2. Run: npm run dev"
echo ""
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:5000"
echo "=============================================="
