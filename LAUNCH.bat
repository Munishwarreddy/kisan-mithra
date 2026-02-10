@echo off
color 0A
title KisanMithra Platform Launcher

:MENU
cls
echo.
echo  ========================================
echo    KISANMITHRA PLATFORM LAUNCHER
echo  ========================================
echo.
echo  Choose an option:
echo.
echo  [1] First Time Setup (Install Everything)
echo  [2] Verify Setup
echo  [3] Start Platform
echo  [4] Start MongoDB Only
echo  [5] Open Documentation
echo  [6] Exit
echo.
echo  ========================================
echo.
set /p choice="Enter your choice (1-6): "

if "%choice%"=="1" goto INSTALL
if "%choice%"=="2" goto VERIFY
if "%choice%"=="3" goto START
if "%choice%"=="4" goto MONGODB
if "%choice%"=="5" goto DOCS
if "%choice%"=="6" goto EXIT
goto MENU

:INSTALL
cls
echo.
echo  ========================================
echo    INSTALLING DEPENDENCIES
echo  ========================================
echo.
call install-all.bat
echo.
echo  Installation complete!
echo.
pause
goto MENU

:VERIFY
cls
echo.
echo  ========================================
echo    VERIFYING SETUP
echo  ========================================
echo.
call verify-setup.bat
goto MENU

:START
cls
echo.
echo  ========================================
echo    STARTING PLATFORM
echo  ========================================
echo.
echo  Starting MongoDB...
net start MongoDB >nul 2>&1
echo.
echo  Launching servers...
call start-dev.bat
goto MENU

:MONGODB
cls
echo.
echo  ========================================
echo    STARTING MONGODB
echo  ========================================
echo.
net start MongoDB
if %errorlevel% equ 0 (
    echo  MongoDB started successfully!
) else (
    echo  MongoDB is already running or not installed as service
    echo  Try opening MongoDB Compass instead
)
echo.
pause
goto MENU

:DOCS
cls
echo.
echo  ========================================
echo    OPENING DOCUMENTATION
echo  ========================================
echo.
echo  Opening README in browser...
start README_START_HERE.md
echo.
echo  Available documentation:
echo  - README_START_HERE.md (Main guide)
echo  - QUICK_START_GUIDE.md (Detailed setup)
echo  - FEATURES_SHOWCASE.md (All features)
echo.
pause
goto MENU

:EXIT
cls
echo.
echo  ========================================
echo    Thank you for using KisanMithra!
echo  ========================================
echo.
echo  To start the platform later, run:
echo  - LAUNCH.bat (this menu)
echo  - start-dev.bat (direct start)
echo.
timeout /t 3
exit

