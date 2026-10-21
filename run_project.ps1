# Brand Adda Multi-Service Launcher
Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "  BRAND ADDA - Where Fashion Meets Intelligence (2026)" -ForegroundColor Magenta
Write-Host "  Launching AI Service, Node Backend, and Vite Frontend" -ForegroundColor Yellow
Write-Host "========================================================" -ForegroundColor Cyan

$root = $PSScriptRoot

# 1. Start Python FastAPI AI Service (Port 8000)
Write-Host "Starting Python FastAPI AI Service on http://localhost:8000..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root\Brand Adda - AI Service'; python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload"

# 2. Start Node Express Backend (Port 5000)
Write-Host "Starting Node Express Backend on http://localhost:5000..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root\Brand Adda - Backend'; npm start"

# 3. Start React Vite Frontend (Port 3000)
Write-Host "Starting React Vite Frontend on http://localhost:3000..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$root\Brand Adda - Frontend'; npm run dev"

Write-Host "========================================================" -ForegroundColor Cyan
Write-Host "  All services launched in separate windows!" -ForegroundColor White
Write-Host "  Open your browser at: http://localhost:3000" -ForegroundColor Yellow
Write-Host "========================================================" -ForegroundColor Cyan
