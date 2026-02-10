@echo off
echo ========================================
echo   KisanMithra Platform - Development
echo ========================================
echo.

echo [1/3] Checking MongoDB...
net start MongoDB >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ MongoDB is running
) else (
    echo ✓ MongoDB already running or not installed as service
)
echo.

echo [2/3] Starting API Server...
echo Opening new window for API...
start "KisanMithra API" cmd /k "cd api && npm start"
timeout /t 3 >nul
echo ✓ API server starting...
echo.

echo [3/3] Starting Client...
echo Opening new window for Client...
start "KisanMithra Client" cmd /k "cd client && npm run dev"
timeout /t 2 >nul
echo ✓ Client server starting...
echo.

echo ========================================
echo   Platform Starting!
echo ========================================
echo.
echo API will run on: http://localhost:5000
echo Client will run on: http://localhost:5173
echo.
echo Wait 10 seconds, then open: http://localhost:5173
echo.
echo Press any key to open browser...
pause >nul
start http://localhost:5173
echo.
echo ✓ Browser opened!
echo.
echo To stop servers: Close the API and Client windows
echo ========================================
