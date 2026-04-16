@echo off
echo Starting Combined Health App...
echo ===================================
echo This script was created for Eng. Ahmed Bdeir
echo ===================================

:: Start Backend
echo Starting Backend Server on Port 8001...
start "Backend Server" cmd /k "cd backend && uvicorn main:app --reload --host 127.0.0.1 --port 8000"

:: Start Frontend
echo Starting Frontend Application...
start "Frontend Application" cmd /k "cd frontend && npm run dev"

echo ===================================
echo Applications are starting...
echo Backend: http://localhost:8000
echo Frontend: http://localhost:5173 (or similiar)
echo ===================================
pause
