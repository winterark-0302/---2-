@echo off
title SafeK Launcher
echo ===================================================
echo Starting SafeK (Network Mode)
echo ===================================================

echo [1/2] Starting SafeK Backend on 0.0.0.0...
cd /d "%~dp0safek-backend"
start "SafeK Backend" cmd /k "venv\Scripts\activate && uvicorn app.main:app --host 0.0.0.0 --port 8000"

echo [2/2] Starting SafeK Frontend on network...
cd /d "%~dp0safek-frontend"
start "SafeK Frontend" cmd /k "npm run dev -- --host"

echo.
echo ===================================================
echo SafeK is starting!
echo The frontend will open and list the Network IP address.
echo You can use your phone or other devices on the same Wi-Fi
echo to access SafeK via the "Network" URL shown in the 
echo "SafeK Frontend" window.
echo ===================================================
echo Keep the new windows open while using SafeK.
pause
