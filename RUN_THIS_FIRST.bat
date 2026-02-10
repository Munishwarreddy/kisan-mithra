@echo off
color 0A
title KisanMithra - Complete Setup & Launch

cls
echo.
echo  ╔════════════════════════════════════════════════╗
echo  ║                                                ║
echo  ║          KISANMITHRA PLATFORM                  ║
echo  ║          Complete Setup & Launch               ║
echo  ║                                                ║
echo  ╚════════════════════════════════════════════════╝
echo.
echo  This script will:
echo  1. Check your system
echo  2. Install all dependencies
echo  3. Start MongoDB
echo  4. Launch both servers
echo  5. Open your browser
echo.
echo  Press any key to begin...
pause >nul

cls
echo.
echo ========================================
echo   STEP 1: SYSTEM CHECK
echo ========================================
echo.

REM Check Node.js
echo Checking Node.js...
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ Node.js found
    node --version
) else (
    echo ✗ Node.js NOT found!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Then run this script again.
    pause
    exit /b 1
)
echo.

REM Check npm
echo Checking npm...
npm --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ npm found
    npm --version
) else (
    echo ✗ npm NOT found!
    pause
    exit /b 1
)
echo.

echo ✓ System check passed!
timeout /t 2 >nul

cls
echo.
echo ========================================
echo   STEP 2: INSTALLING DEPENDENCIES
echo ========================================
echo.

REM Check if already installed
if exist "api\node_modules" if exist "client\node_modules" (
    echo Dependencies already installed!
    echo.
    choice /C YN /M "Do you want to reinstall"
    if errorlevel 2 goto :skip_install
)

echo Installing API dependencies...
cd api
call npm install
if %errorlevel% neq 0 (
    echo.
    echo ✗ API installation failed!
    pause
    exit /b 1
)
cd ..
echo ✓ API dependencies installed!
echo.

echo Installing Client dependencies...
cd client
call npm install
if %errorlevel% neq 0 (
    echo.
    echo ✗ Client installation failed!
    pause
    exit /b 1
)
cd ..
echo ✓ Client dependencies installed!
echo.

:skip_install
echo ✓ Dependencies ready!
timeout /t 2 >nul

cls
echo.
echo ========================================
echo   STEP 3: STARTING MONGODB
echo ========================================
echo.

echo Attempting to start MongoDB...
net start MongoDB >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ MongoDB started successfully!
) else (
    echo ⚠ MongoDB already running or not installed as service
    echo.
    echo If MongoDB is not running:
    echo 1. Open MongoDB Compass
    echo 2. Or install MongoDB as a service
    echo.
    echo Press any key to continue anyway...
    pause >nul
)
echo.
timeout /t 2 >nul

cls
echo.
echo ========================================
echo   STEP 4: LAUNCHING SERVERS
echo ========================================
echo.

echo Starting API Server...
start "KisanMithra API Server" cmd /k "echo Starting API Server... && cd api && npm start"
echo ✓ API Server window opened
timeout /t 3 >nul
echo.

echo Starting Client Server...
start "KisanMithra Client" cmd /k "echo Starting Client... && cd client && npm run dev"
echo ✓ Client window opened
timeout /t 3 >nul
echo.

cls
echo.
echo ========================================
echo   STEP 5: OPENING BROWSER
echo ========================================
echo.

echo Waiting for servers to start...
echo.
echo ⏳ 10 seconds...
timeout /t 3 >nul
echo ⏳ 7 seconds...
timeout /t 3 >nul
echo ⏳ 4 seconds...
timeout /t 3 >nul
echo ⏳ 1 second...
timeout /t 1 >nul
echo.

echo Opening browser...
start http://localhost:5173
echo ✓ Browser opened!
echo.

cls
echo.
echo  ╔════════════════════════════════════════════════╗
echo  ║                                                ║
echo  ║          🎉 SETUP COMPLETE! 🎉                 ║
echo  ║                                                ║
echo  ╚════════════════════════════════════════════════╝
echo.
echo  Your KisanMithra platform is now running!
echo.
echo  ┌────────────────────────────────────────────────┐
echo  │  URLs:                                         │
echo  │  • Client: http://localhost:5173               │
echo  │  • API:    http://localhost:5000               │
echo  └────────────────────────────────────────────────┘
echo.
echo  ┌────────────────────────────────────────────────┐
echo  │  What you should see:                          │
echo  │  1. 3D animated loading screen (2-3 seconds)   │
echo  │  2. Beautiful homepage with:                   │
echo  │     • Navigation bar                           │
echo  │     • Hero section                             │
echo  │     • Featured products                        │
echo  │     • Farmer profiles                          │
echo  │     • And more!                                │
echo  └────────────────────────────────────────────────┘
echo.
echo  ┌────────────────────────────────────────────────┐
echo  │  If you see a blank screen:                    │
echo  │  1. Check the API Server window for errors     │
echo  │  2. Check the Client window for errors         │
echo  │  3. Press F12 in browser to see console        │
echo  │  4. Read: FIX_BLANK_SCREEN.md                  │
echo  └────────────────────────────────────────────────┘
echo.
echo  ┌────────────────────────────────────────────────┐
echo  │  To stop the servers:                          │
echo  │  • Close the API Server window                 │
echo  │  • Close the Client window                     │
echo  └────────────────────────────────────────────────┘
echo.
echo  ┌────────────────────────────────────────────────┐
echo  │  Test Accounts (Register these):               │
echo  │  • Consumer: consumer@test.com / Test123!      │
echo  │  • Farmer:   farmer@test.com / Test123!        │
echo  │  • Admin:    admin@test.com / Test123!         │
echo  └────────────────────────────────────────────────┘
echo.
echo  ┌────────────────────────────────────────────────┐
echo  │  Features to explore:                          │
echo  │  ✓ Browse products                             │
echo  │  ✓ Search & filter                             │
echo  │  ✓ Add to wishlist                             │
echo  │  ✓ Shopping cart                               │
echo  │  ✓ Real-time messaging                         │
echo  │  ✓ Notifications                               │
echo  │  ✓ Order management                            │
echo  │  ✓ Reviews & ratings                           │
echo  │  ✓ And 20+ more features!                      │
echo  └────────────────────────────────────────────────┘
echo.
echo  Press any key to close this window...
pause >nul
