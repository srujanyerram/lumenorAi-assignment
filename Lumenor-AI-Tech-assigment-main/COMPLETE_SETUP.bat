@echo off
setlocal enabledelayedexpansion

echo.
echo ======================================================
echo  E-COMMERCE APPLICATION - COMPLETE SETUP
echo ======================================================
echo.

REM Change to project directory
cd /d "C:\Users\govad\Ecommercewebsite"

echo [STEP 1] Organizing project files...
node organize.js

if errorlevel 1 (
    echo Error during file organization. Exiting.
    pause
    exit /b 1
)

echo.
echo [STEP 2] Verifying directory structure...
if not exist "server" (
    echo Creating server directory manually...
    md server
)
if not exist "frontend" (
    echo Creating frontend directory manually...
    md frontend
)

echo Directory structure verified!

echo.
echo [STEP 3] Checking for .env files...
if not exist "server\.env" (
    echo Creating server/.env file...
    (
        echo MYSQL_HOST=localhost
        echo MYSQL_USER=root
        echo MYSQL_PASSWORD=root
        echo MYSQL_DB=ecommerce_db
        echo DB_HOST=localhost
        echo DB_PORT=3306
        echo DB_USER=root
        echo DB_PASSWORD=root
        echo DB_NAME=ecommerce_db
        echo PORT=5000
        echo JWT_SECRET=your_jwt_secret_key_change_this_in_production
        echo FRONTEND_URL=http://localhost:5173
    ) > server\.env
    echo ✓ server/.env created
) else (
    echo ✓ server/.env already exists
)

if not exist "frontend\.env" (
    echo Creating frontend/.env file...
    (
        echo VITE_API_URL=http://localhost:5000
    ) > frontend\.env
    echo ✓ frontend/.env created
) else (
    echo ✓ frontend/.env already exists
)

echo.
echo ======================================================
echo  SETUP COMPLETE!
echo ======================================================
echo.
echo NEXT STEPS:
echo.
echo 1. START BACKEND SERVER
echo    Open a NEW Command Prompt and run:
echo    cd "C:\Users\govad\Ecommercewebsite\server"
echo    npm install
echo    npm run dev
echo.
echo 2. START FRONTEND SERVER (in ANOTHER new Command Prompt)
echo    cd "C:\Users\govad\Ecommercewebsite\frontend"
echo    npm install
echo    npm run dev
echo.
echo 3. IMPORT DATABASE SCHEMA
echo    Make sure MySQL is running, then in Command Prompt run:
echo    mysql -u root -p < "C:\Users\govad\Ecommercewebsite\server\schema.sql"
echo    (Enter password: root)
echo.
echo 4. OPEN APPLICATION
echo    Go to: http://localhost:5173
echo.
echo TEST CREDENTIALS:
echo    Admin: admin@ecommerce.com / admin123
echo    User: user@example.com / user123
echo.
echo ======================================================
echo.

pause
