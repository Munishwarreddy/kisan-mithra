@echo off
echo ========================================
echo   Testing Client Setup
echo ========================================
echo.

echo [1/5] Checking if node_modules exists...
if exist "client\node_modules" (
    echo ✓ Dependencies installed
) else (
    echo ✗ Dependencies NOT installed
    echo.
    echo Installing dependencies...
    cd client
    call npm install
    cd ..
)
echo.

echo [2/5] Checking package.json...
if exist "client\package.json" (
    echo ✓ package.json found
) else (
    echo ✗ package.json NOT found
)
echo.

echo [3/5] Checking main files...
if exist "client\src\main.jsx" (
    echo ✓ main.jsx found
) else (
    echo ✗ main.jsx NOT found
)

if exist "client\src\App.jsx" (
    echo ✓ App.jsx found
) else (
    echo ✗ App.jsx NOT found
)

if exist "client\index.html" (
    echo ✓ index.html found
) else (
    echo ✗ index.html NOT found
)
echo.

echo [4/5] Checking if API is running...
curl -s http://localhost:5000/api/health >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ API is running on port 5000
) else (
    echo ✗ API is NOT running
    echo   Please start API first: cd api && npm start
)
echo.

echo [5/5] Starting client...
echo.
echo Opening client in new window...
start "KisanMithra Client" cmd /k "cd client && npm run dev"
echo.
echo ✓ Client starting...
echo.
echo Wait 5 seconds, then open: http://localhost:5173
echo.
timeout /t 5
start http://localhost:5173
echo.
echo ✓ Browser opened!
echo.
pause
