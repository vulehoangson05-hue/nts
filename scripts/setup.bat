@echo off
echo 🚀 Notification Flow Visualizer - Setup Script
echo ==============================================

REM Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js >= 18
    exit /b 1
)

echo ✅ Node.js version: 
node -v

REM Install root dependencies
echo.
echo 📦 Installing root dependencies...
call npm install

REM Install backend dependencies
echo.
echo 📦 Installing backend dependencies...
cd backend
call npm install

REM Create .env if not exists
if not exist .env (
    echo 📝 Creating .env from .env.example...
    copy .env.example .env
    echo ✅ .env created. Please configure your SMTP settings.
)

REM Create data directory
if not exist data mkdir data

cd ..

REM Install frontend dependencies
echo.
echo 📦 Installing frontend dependencies...
cd frontend
call npm install
cd ..

echo.
echo ==============================================
echo ✅ Setup completed successfully!
echo.
echo To start the application:
echo  1. Make sure Redis is running
echo  2. Run: npm run dev
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5000
echo ==============================================
pause
