@echo off
title FAST Food Delivery App - Stopping...
color 0C

echo.
echo  Stopping all FAST Food Delivery servers...
echo.

for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8080 :5173 :5174" 2^>nul') do (
    taskkill /PID %%a /F >nul 2>&1
)

taskkill /FI "WINDOWTITLE eq FAST-Backend" /F >nul 2>&1
taskkill /FI "WINDOWTITLE eq FAST-Frontend" /F >nul 2>&1
taskkill /FI "WINDOWTITLE eq FAST-Admin" /F >nul 2>&1

echo  All servers stopped!
echo.
timeout /t 2 /nobreak >nul
