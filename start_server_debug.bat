@echo off
echo Starting Backend in Debug Mode...
echo =================================
cd backend
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
if %errorlevel% neq 0 (
    echo.
    echo !!!!!!!!!!!!!!! ERROR !!!!!!!!!!!!!!!
    echo The backend failed to start.
    echo Please take a screenshot of this error.
    echo !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
    pause
    exit /b %errorlevel%
)
pause
