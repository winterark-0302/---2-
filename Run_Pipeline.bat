@echo off
chcp 65001 >nul
title SafeK Data Pipeline Launcher
echo ===================================================
echo Starting SafeK Data Ingestion Pipeline
echo ===================================================

echo [1/3] Checking Backend Virtual Environment...
cd /d "%~dp0"
cd safek-backend
if not exist "venv\Scripts\activate.bat" (
    echo Error: Virtual environment not found in safek-backend.
    echo Please make sure the backend venv exists before running the pipeline.
    pause
    exit /b
)

echo [2/3] Installing dependencies...
call "venv\Scripts\activate.bat"
pip install httpx asyncio

echo [3/3] Running Pipeline...
cd /d "%~dp0"
cd 파이프라인

echo.
echo ===================================================
echo [!] NOTE: If you haven't set an actual API key in the script,
echo it will run with a dummy key ("YOUR_DECODED_API_KEY") 
echo and may return errors from the public API.
echo (You can set PUBLIC_DATA_API_KEY as an environment variable)
echo ===================================================
echo.

python data_ingestion.py

echo.
echo Pipeline execution finished.
pause
