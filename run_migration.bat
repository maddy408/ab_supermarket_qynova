@echo off
title AB SUPER MARKET - MySQL Migration Runner
echo ========================================================
echo Running Database Migrations for AB Super Market...
echo ========================================================
php "%~dp0backend\scripts\migrate.php"
pause
