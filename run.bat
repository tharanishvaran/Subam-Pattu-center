@echo off
setlocal
cd /d "%~dp0"
title Subam Pattu Center - Showroom Launcher

echo ==================================================
echo   SUBAM PATTU CENTER - Showroom Website Launcher
echo ==================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js was not found in PATH.
    echo Please install Node.js LTS from https://nodejs.org/ and try again.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Installing project dependencies...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
    echo.
)

echo Starting enquiry API server at http://localhost:3001 ...
start "Subam Pattu Center - API Server" /min cmd /c "npm run server"

echo Starting Vite showroom frontend at http://127.0.0.1:5173 ...
echo Close this window or press Ctrl+C to stop the frontend server.
echo.
call npm run dev -- --host 127.0.0.1 --port 5173 --open

if errorlevel 1 (
    echo.
    echo [ERROR] Failed to start the website.
    pause
    exit /b 1
)

endlocal
