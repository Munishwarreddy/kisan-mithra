@echo off
echo ========================================
echo   KisanMithra - Automated Installation
echo ========================================
echo.
echo This will install all dependencies...
echo.
pause

echo.
echo [1/2] Installing API dependencies...
echo ========================================
cd api
if exist "node_modules" (
    echo Cleaning old dependencies...
    rmdir /s /q node_modules 2>nul
)
echo Installing...
call npm install
if %errorlevel% equ 0 (
    echo ✓ API dependencies installed successfully!
) else (
    echo ✗ API installation failed!
    pause
    exit /b 1
)
cd ..

echo.
echo [2/2] Installing Client dependencies...
echo ========================================
cd client
if exist "node_modules" (
    echo Cleaning old dependencies...
    rmdir /s /q node_modules 2>nul
)
echo Installing...
call npm install
if %errorlevel% equ 0 (
    echo ✓ Client dependencies installed successfully!
) else (
    echo ✗ Client installation failed!
    pause
    exit /b 1
)
cd ..

echo.
echo ========================================
echo   Installation Complete! ✓
echo ========================================
echo.
echo Next steps:
echo 1. Ensure MongoDB is running
echo 2. Run: start-dev.bat
echo 3. Open: http://localhost:5173
echo.
echo Press any key to exit...
pause >nul
