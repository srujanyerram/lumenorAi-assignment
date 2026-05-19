@echo off
REM E-COMMERCE APPLICATION - ONE-CLICK SETUP

title E-Commerce App Setup
color 0A
cls

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║  E-COMMERCE FULL STACK APPLICATION - AUTOMATIC SETUP          ║
echo ║                                                                ║
echo ║  This script will:                                            ║
echo ║  1. Organize all 80+ project files                           ║
echo ║  2. Create proper directory structure                         ║
echo ║  3. Setup environment variables                               ║
echo ║  4. Install backend dependencies                              ║
echo ║                                                                ║
echo ║  Then YOU need to:                                            ║
echo ║  - Import database schema via MySQL                           ║
echo ║  - Start backend and frontend servers                         ║
echo ║                                                                ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

cd /d "C:\Users\govad\Ecommercewebsite"

echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ❌ ERROR: Node.js is not installed or not in PATH
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✓ Node.js found
echo.

echo Running setup script...
echo.

node start-app.js

if errorlevel 1 (
    echo.
    echo ❌ Setup failed!
    echo.
    pause
    exit /b 1
)

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                  SETUP COMPLETE - NOW WHAT?                   ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo 📚 NEXT STEPS:
echo.
echo 1. Open "START_APPLICATION.txt" for detailed instructions
echo.
echo 2. Or follow these commands:
echo.
echo    TERMINAL 1 - Setup Database:
echo    ────────────────────────────────
echo    cd C:\Users\govad\Ecommercewebsite\server
echo    mysql -u root -p ^< schema.sql
echo    (Password: root)
echo.
echo    TERMINAL 2 - Start Backend:
echo    ───────────────────────────
echo    cd C:\Users\govad\Ecommercewebsite\server
echo    npm run dev
echo.
echo    TERMINAL 3 - Start Frontend:
echo    ────────────────────────────
echo    cd C:\Users\govad\Ecommercewebsite\frontend
echo    npm install
echo    npm run dev
echo.
echo 3. Open browser: http://localhost:5173
echo.
echo Login with:
echo   - Admin: admin@ecommerce.com / admin123
echo   - User:  user@example.com / user123
echo.
echo ════════════════════════════════════════════════════════════════
echo.

pause
