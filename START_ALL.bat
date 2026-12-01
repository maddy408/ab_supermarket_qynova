@echo off
title AB SUPER MARKET - Full Application Launcher
echo ========================================================
echo Launching AB Super Market Public Landing Website...
echo 1. PHP REST API Backend (http://127.0.0.1:8000)
echo 2. React + Vite Frontend (http://localhost:5173)
echo ========================================================

start "AB Super Market - Backend API" cmd /k "cd /d %~dp0backend\public && php -S 127.0.0.1:8000"
timeout /t 2 /nobreak >nul
start "AB Super Market - React Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

timeout /t 3 /nobreak >nul
start http://localhost:5173/

echo ========================================================
echo Both services launched successfully!
echo Public Landing Page: http://localhost:5173
echo ========================================================
pause
