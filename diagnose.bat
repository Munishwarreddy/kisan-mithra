@echo off
color 0E
title KisanMithra Diagnostic Tool

echo.
echo ========================================
echo   KISANMITHRA DIAGNOSTIC TOOL
echo ========================================
echo.
echo Running comprehensive checks...
echo.

set ISSUES=0

REM Check Node.js
echo [CHECK 1/10] Node.js Installation
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ PASS - Node.js is installed
    node --version
) else (
    echo ✗ FAIL - Node.js is NOT installed
    echo   Download from: https://nodejs.org/
    set /a ISSUES+=1
)
echo.

REM Check npm
echo [CHECK 2/10] npm Installation
npm --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ PASS - npm is installed
    npm --version
) else (
    echo ✗ FAIL - npm is NOT installed
    set /a ISSUES+=1
)
echo.

REM Check MongoDB
echo [CHECK 3/10] MongoDB Installation
mongod --version >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ PASS - MongoDB is installed
) else (
    echo ✗ FAIL - MongoDB is NOT installed or not in PATH
    echo   Download from: https://www.mongodb.com/try/download/community
    set /a ISSUES+=1
)
echo.

REM Check API dependencies
echo [CHECK 4/10] API Dependencies
if exist "api\node_modules" (
    echo ✓ PASS - API dependencies installed
) else (
    echo ✗ FAIL - API dependencies NOT installed
    echo   Run: cd api && npm install
    set /a ISSUES+=1
)
echo.

REM Check Client dependencies
echo [CHECK 5/10] Client Dependencies
if exist "client\node_modules" (
    echo ✓ PASS - Client dependencies installed
) else (
    echo ✗ FAIL - Client dependencies NOT installed
    echo   Run: cd client && npm install
    set /a ISSUES+=1
)
echo.

REM Check API files
echo [CHECK 6/10] API Files
if exist "api\server.js" (
    echo ✓ PASS - API server.js found
) else (
    echo ✗ FAIL - API server.js NOT found
    set /a ISSUES+=1
)
echo.

REM Check Client files
echo [CHECK 7/10] Client Files
if exist "client\src\main.jsx" (
    echo ✓ PASS - Client main.jsx found
) else (
    echo ✗ FAIL - Client main.jsx NOT found
    set /a ISSUES+=1
)

if exist "client\index.html" (
    echo ✓ PASS - Client index.html found
) else (
    echo ✗ FAIL - Client index.html NOT found
    set /a ISSUES+=1
)
echo.

REM Check MongoDB running
echo [CHECK 8/10] MongoDB Service
net start | findstr /i "MongoDB" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ PASS - MongoDB service is running
) else (
    echo ⚠ WARNING - MongoDB service may not be running
    echo   Start with: net start MongoDB
)
echo.

REM Check API port
echo [CHECK 9/10] API Server (Port 5000)
netstat -ano | findstr :5000 >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ PASS - Something is running on port 5000
) else (
    echo ⚠ WARNING - Nothing running on port 5000
    echo   Start API: cd api && npm start
)
echo.

REM Check Client port
echo [CHECK 10/10] Client Server (Port 5173)
netstat -ano | findstr :5173 >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ PASS - Something is running on port 5173
) else (
    echo ⚠ WARNING - Nothing running on port 5173
    echo   Start Client: cd client && npm run dev
)
echo.

echo ========================================
echo   DIAGNOSTIC SUMMARY
echo ========================================
echo.

if %ISSUES% equ 0 (
    echo ✓ ALL CHECKS PASSED!
    echo.
    echo Your system is ready to run KisanMithra.
    echo.
    echo Next steps:
    echo 1. Start MongoDB: net start MongoDB
    echo 2. Run: start-dev.bat
    echo 3. Open: http://localhost:5173
) else (
    echo ✗ FOUND %ISSUES% ISSUE(S)
    echo.
    echo Please fix the issues above before running.
    echo.
    echo Quick fix:
    echo 1. Install missing software
    echo 2. Run: install-all.bat
    echo 3. Run: start-dev.bat
)

echo.
echo ========================================
echo.
echo For detailed help, see: FIX_BLANK_SCREEN.md
echo.
pause
