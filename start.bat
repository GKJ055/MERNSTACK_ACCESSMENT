@echo off
echo ===============================================
echo Book Inventory Management System
echo ===============================================
echo.

echo [1/3] Checking if backend is configured...
if not exist "backend\.env" (
    echo ERROR: backend\.env file not found!
    echo Please configure your MongoDB connection string in backend\.env
    echo See SETUP_GUIDE.md for instructions
    pause
    exit /b 1
)

echo [2/3] Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak > nul

echo [3/3] Starting Frontend...
start "Frontend" cmd /k "npm run dev"

echo.
echo ===============================================
echo Both servers are starting...
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5173 or 5174
echo.
echo Check the new windows for server status
echo ===============================================
pause
