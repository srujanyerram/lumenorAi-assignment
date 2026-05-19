@echo off
REM Quick Fix and Setup Script for E-Commerce Application

cd /d "C:\Users\govad\Ecommercewebsite"

echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: Node.js is not installed or not in PATH
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo.
echo Running automatic setup and file organization...
echo.

node fix-and-setup.js

if errorlevel 1 (
    echo.
    echo Setup encountered an error.
    echo.
    pause
    exit /b 1
)

pause
