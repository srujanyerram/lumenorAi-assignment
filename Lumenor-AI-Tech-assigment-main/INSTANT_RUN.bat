@echo off
setlocal enabledelayedexpansion

title E-Commerce Quick Setup & Run

cd /d C:\Users\govad\Ecommercewebsite

echo.
echo ========================================
echo  ORGANIZING FILES...
echo ========================================
node organize.js

if errorlevel 1 (
    echo Error during organization
    pause
    exit /b 1
)

echo.
echo ========================================
echo  INSTALLING DEPENDENCIES...
echo ========================================

cd server
call npm install --legacy-peer-deps
cd ..\frontend
call npm install --legacy-peer-deps
cd ..

echo.
echo ========================================
echo  STARTING APPLICATION...
echo ========================================
echo.
echo Backend starting on http://localhost:5000
timeout /t 2
cd server
start "Backend" cmd /k npm run dev

timeout /t 3

echo.
echo Frontend starting on http://localhost:5173
cd ..\frontend
start "Frontend" cmd /k npm run dev

timeout /t 3

echo.
echo ========================================
echo  ✅ APPLICATION RUNNING!
echo ========================================
echo.
echo Frontend:  http://localhost:5173
echo Backend:   http://localhost:5000
echo.
echo Login with:
echo   Admin: admin@ecommerce.com / admin123
echo   User:  user@example.com / user123
echo.
pause
