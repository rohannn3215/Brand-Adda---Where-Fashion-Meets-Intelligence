@echo off
title Brand Adda - Launch System
echo ========================================================
echo   BRAND ADDA - Where Fashion Meets Intelligence (2026)
echo   Starting AI FastAPI Service, Backend, and Frontend...
echo ========================================================

REM 1. Start Python FastAPI AI Service (Port 8000)
echo Starting Python FastAPI AI Service on http://localhost:8000...
start "Brand Adda - AI Service (FastAPI)" cmd /k "cd /d "%~dp0Brand Adda - AI Service" && python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload"

REM 2. Start Express Node Backend (Port 5000)
echo Starting Node Express Backend on http://localhost:5000...
start "Brand Adda - Backend Server" cmd /k "cd /d "%~dp0Brand Adda - Backend" && npm start"

REM 3. Start React Vite Frontend (Port 3000)
echo Starting React Vite Frontend on http://localhost:3000...
start "Brand Adda - Frontend" cmd /k "cd /d "%~dp0Brand Adda - Frontend" && npm run dev"

echo ========================================================
echo   All 3 services are launching!
echo   - AI Service:   http://localhost:8000
echo   - Node Backend: http://localhost:5000
echo   - Storefront:   http://localhost:3000
echo ========================================================
pause
