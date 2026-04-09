@echo off
title FAST Food Delivery App - Launcher
color 0A

echo.
echo  ========================================
echo   FAST Food Delivery App - Starting...
echo  ========================================
echo.

:: Kill any existing processes on ports 8080, 5173, 5174
echo [1/3] Cleaning up old processes...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":8080 :5173 :5174" 2^>nul') do (
    taskkill /PID %%a /F >nul 2>&1
)
timeout /t 2 /nobreak >nul

:: Start Backend
echo [2/3] Starting Backend on port 8080...
start "FAST-Backend" cmd /k "title FAST-Backend && cd /d C:\Users\srini\Downloads\FAST-Food-Delivery-App\backend && C:\Users\srini\Tools\maven\apache-maven-3.9.6\bin\mvn.cmd spring-boot:run"

:: Wait for backend to start
echo      Waiting for backend to start (15 seconds)...
timeout /t 15 /nobreak >nul

:: Start Frontend
echo [3/3] Starting Frontend on port 5173...
start "FAST-Frontend" cmd /k "title FAST-Frontend && cd /d C:\Users\srini\Downloads\FAST-Food-Delivery-App\frontend && npm run dev"

:: Start Admin
echo [3/3] Starting Admin Panel on port 5174...
start "FAST-Admin" cmd /k "title FAST-Admin && cd /d C:\Users\srini\Downloads\FAST-Food-Delivery-App\admin && npm run dev"

timeout /t 5 /nobreak >nul

echo.
echo  ========================================
echo   All servers started successfully!
echo  ========================================
echo.
echo   Customer App  : http://localhost:5173
echo   Admin Panel   : http://localhost:5174
echo   Backend API   : http://localhost:8080
echo.
echo   Admin Login   : admin@fastfood.com
echo   Password      : admin123
echo.
echo   OTP for register: Check FAST-Backend window
echo  ========================================
echo.

:: Open browser automatically
timeout /t 3 /nobreak >nul
start http://localhost:5173
start http://localhost:5174

pause
