@echo off
setlocal enabledelayedexpansion

echo.
echo ============================================
echo  E-Commerce Setup & Run Script
echo ============================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if MySQL is available
mysql --version >nul 2>&1
if errorlevel 1 (
    echo WARNING: MySQL command not found
    echo Please ensure MySQL is installed and added to PATH
    echo Or use MySQL Workbench to import schema.sql manually
)

cd /d c:\Users\govad\Ecommercewebsite

echo [1/5] Organizing files...
call organize_files.bat >nul 2>&1

echo [2/5] Installing backend dependencies...
cd server
if not exist node_modules (
    call npm install
) else (
    echo Backend dependencies already installed
)
cd ..

echo [3/5] Installing frontend dependencies...
cd frontend
if not exist node_modules (
    call npm install
) else (
    echo Frontend dependencies already installed
)
cd ..

echo [4/5] Creating .env file...
if not exist server\.env (
    (
        echo PORT=5000
        echo NODE_ENV=development
        echo DB_HOST=localhost
        echo DB_PORT=3306
        echo DB_USER=root
        echo DB_PASSWORD=root
        echo DB_NAME=ecommerce_db
        echo JWT_SECRET=your_jwt_secret_key_change_this
        echo JWT_EXPIRE=7d
        echo FRONTEND_URL=http://localhost:5173
    ) > server\.env
    echo Created server\.env
)

if not exist frontend\.env (
    (
        echo VITE_API_URL=http://localhost:5000/api
    ) > frontend\.env
    echo Created frontend\.env
)

echo [5/5] Database setup...
echo.
echo Please follow these steps to setup the database:
echo.
echo 1. Open MySQL and run:
echo    mysql -u root -p
echo.
echo 2. Then execute:
echo    SOURCE c:\Users\govad\Ecommercewebsite\schema.sql;
echo.
echo OR copy-paste the contents of schema.sql into MySQL Workbench
echo.

echo.
echo ============================================
echo  Setup Complete!
echo ============================================
echo.
echo Starting development servers...
echo.
echo Backend will run on: http://localhost:5000
echo Frontend will run on: http://localhost:5173
echo.
echo Press any key to continue...
pause

echo.
echo Starting backend server...
echo.
start cmd /k "cd /d c:\Users\govad\Ecommercewebsite\server && npm run dev"

timeout /t 3

echo.
echo Starting frontend server...
echo.
start cmd /k "cd /d c:\Users\govad\Ecommercewebsite\frontend && npm run dev"

echo.
echo Both servers are starting...
echo Frontend URL: http://localhost:5173
echo Backend API: http://localhost:5000/api
echo.
pause
