@echo off
title AB SUPER MARKET - PHP REST API (Port 8000)
echo ========================================================
echo Starting AB Super Market PHP REST API on http://127.0.0.1:8000
echo DocRoot: %~dp0backend\public
echo ========================================================
cd /d "%~dp0backend\public"
php -S 127.0.0.1:8000
pause
