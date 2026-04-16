@echo off
echo ==========================================
echo   UnifiedHealthApp Setup & Run Script
echo ==========================================

echo [1/4] Installing Backend Dependencies...
cd backend
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo Failed to install backend dependencies.
    pause
    exit /b %errorlevel%
)
cd ..

echo [2/4] Installing Frontend Dependencies...
cd frontend
call npm install
if %errorlevel% neq 0 (
    echo Failed to install frontend dependencies.
    pause
    exit /b %errorlevel%
)

echo [3/4] Building Frontend...
call npm run build
if %errorlevel% neq 0 (
    echo Failed to build frontend.
    pause
    exit /b %errorlevel%
)
cd ..

echo [4/4] Starting Unified Server...
echo Access the app at http://localhost:8000
echo Symptom Checker at http://localhost:8000/symptoms/step1_start/index.html
cd backend
python -m uvicorn main:app --host 127.0.0.1 --port 8000
pause
