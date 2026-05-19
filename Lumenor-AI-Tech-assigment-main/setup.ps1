# PowerShell Setup Script for E-Commerce Application
# Run with: powershell -ExecutionPolicy Bypass -File setup.ps1

$projectPath = "c:\Users\govad\Ecommercewebsite"
$serverPath = "$projectPath\server"
$frontendPath = "$projectPath\frontend"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  E-Commerce Application Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "[1/5] Checking Node.js..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($nodeVersion) {
    Write-Host "✓ Node.js $nodeVersion found" -ForegroundColor Green
} else {
    Write-Host "✗ Node.js not found. Please install from https://nodejs.org/" -ForegroundColor Red
    exit
}

# Create directories
Write-Host "[2/5] Creating directory structure..." -ForegroundColor Yellow
$directories = @(
    "$serverPath\config",
    "$serverPath\controllers",
    "$serverPath\middleware",
    "$serverPath\routes",
    "$frontendPath\src\components\layout",
    "$frontendPath\src\pages\auth",
    "$frontendPath\src\pages\products",
    "$frontendPath\src\pages\cart",
    "$frontendPath\src\pages\orders",
    "$frontendPath\src\pages\admin",
    "$frontendPath\src\context",
    "$frontendPath\src\hooks",
    "$frontendPath\src\services",
    "$frontendPath\public"
)

foreach ($dir in $directories) {
    if (!(Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
}
Write-Host "✓ Directories created" -ForegroundColor Green

# Move backend files
Write-Host "[3/5] Organizing backend files..." -ForegroundColor Yellow

$backendMoves = @{
    "server_config_database.js" = "$serverPath\config\database.js"
    "server_middleware_authMiddleware.js" = "$serverPath\middleware\authMiddleware.js"
    "server_middleware_adminMiddleware.js" = "$serverPath\middleware\adminMiddleware.js"
    "server_controllers_authController.js" = "$serverPath\controllers\authController.js"
    "server_controllers_productController.js" = "$serverPath\controllers\productController.js"
    "server_controllers_cartController.js" = "$serverPath\controllers\cartController.js"
    "server_controllers_orderController.js" = "$serverPath\controllers\orderController.js"
    "server_controllers_userController.js" = "$serverPath\controllers\userController.js"
    "server_routes_authRoutes.js" = "$serverPath\routes\authRoutes.js"
    "server_routes_productRoutes.js" = "$serverPath\routes\productRoutes.js"
    "server_routes_cartRoutes.js" = "$serverPath\routes\cartRoutes.js"
    "server_routes_orderRoutes.js" = "$serverPath\routes\orderRoutes.js"
    "server_routes_userRoutes.js" = "$serverPath\routes\userRoutes.js"
    "server.js" = "$serverPath\server.js"
    "package.json" = "$serverPath\package.json"
}

foreach ($source in $backendMoves.Keys) {
    $sourcePath = "$projectPath\$source"
    $destPath = $backendMoves[$source]
    if (Test-Path $sourcePath) {
        Move-Item $sourcePath $destPath -Force -ErrorAction SilentlyContinue | Out-Null
    }
}
Write-Host "✓ Backend files organized" -ForegroundColor Green

# Move frontend files
Write-Host "[4/5] Organizing frontend files..." -ForegroundColor Yellow

$frontendMoves = @{
    "frontend_package.json" = "$frontendPath\package.json"
    "frontend_vite.config.js" = "$frontendPath\vite.config.js"
    "frontend_tailwind.config.js" = "$frontendPath\tailwind.config.js"
    "frontend_postcss.config.js" = "$frontendPath\postcss.config.js"
    "frontend_.env" = "$frontendPath\.env"
    "frontend_src_App.jsx" = "$frontendPath\src\App.jsx"
    "frontend_src_main.jsx" = "$frontendPath\src\main.jsx"
    "frontend_index.css" = "$frontendPath\src\index.css"
    "frontend_context_AuthContext.jsx" = "$frontendPath\src\context\AuthContext.jsx"
    "frontend_context_CartContext.jsx" = "$frontendPath\src\context\CartContext.jsx"
    "frontend_hooks_useContext.js" = "$frontendPath\src\hooks\useContext.js"
    "frontend_services_api.js" = "$frontendPath\src\services\api.js"
    "frontend_components_ProtectedRoute.jsx" = "$frontendPath\src\components\ProtectedRoute.jsx"
    "frontend_components_layout_Navbar.jsx" = "$frontendPath\src\components\layout\Navbar.jsx"
    "frontend_pages_Home.jsx" = "$frontendPath\src\pages\Home.jsx"
    "frontend_pages_NotFound.jsx" = "$frontendPath\src\pages\NotFound.jsx"
    "frontend_pages_auth_Login.jsx" = "$frontendPath\src\pages\auth\Login.jsx"
    "frontend_pages_auth_Register.jsx" = "$frontendPath\src\pages\auth\Register.jsx"
    "frontend_pages_products_ProductList.jsx" = "$frontendPath\src\pages\products\ProductList.jsx"
    "frontend_pages_products_ProductDetails.jsx" = "$frontendPath\src\pages\products\ProductDetails.jsx"
    "frontend_pages_cart_Cart.jsx" = "$frontendPath\src\pages\cart\Cart.jsx"
    "frontend_pages_cart_Checkout.jsx" = "$frontendPath\src\pages\cart\Checkout.jsx"
    "frontend_pages_orders_MyOrders.jsx" = "$frontendPath\src\pages\orders\MyOrders.jsx"
    "frontend_pages_orders_OrderDetails.jsx" = "$frontendPath\src\pages\orders\OrderDetails.jsx"
    "frontend_pages_admin_Dashboard.jsx" = "$frontendPath\src\pages\admin\Dashboard.jsx"
    "frontend_public_index.html" = "$frontendPath\public\index.html"
}

foreach ($source in $frontendMoves.Keys) {
    $sourcePath = "$projectPath\$source"
    $destPath = $frontendMoves[$source]
    if (Test-Path $sourcePath) {
        Move-Item $sourcePath $destPath -Force -ErrorAction SilentlyContinue | Out-Null
    }
}
Write-Host "✓ Frontend files organized" -ForegroundColor Green

# Create .env files if they don't exist
Write-Host "[5/5] Creating environment files..." -ForegroundColor Yellow

$serverEnv = @"
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root
DB_NAME=ecommerce_db
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
"@

$frontendEnv = @"
VITE_API_URL=http://localhost:5000/api
"@

if (!(Test-Path "$serverPath\.env")) {
    Set-Content -Path "$serverPath\.env" -Value $serverEnv
    Write-Host "✓ Created server\.env" -ForegroundColor Green
} else {
    Write-Host "• server\.env already exists" -ForegroundColor Gray
}

if (!(Test-Path "$frontendPath\.env")) {
    Set-Content -Path "$frontendPath\.env" -Value $frontendEnv
    Write-Host "✓ Created frontend\.env" -ForegroundColor Green
} else {
    Write-Host "• frontend\.env already exists" -ForegroundColor Gray
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setup Complete!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Import database schema (schema.sql)" -ForegroundColor White
Write-Host "   mysql -u root -p ecommerce_db < schema.sql" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Install backend dependencies:" -ForegroundColor White
Write-Host "   cd server" -ForegroundColor Gray
Write-Host "   npm install" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Install frontend dependencies:" -ForegroundColor White
Write-Host "   cd frontend" -ForegroundColor Gray
Write-Host "   npm install" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Start backend server:" -ForegroundColor White
Write-Host "   cd server && npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "5. Start frontend server (new terminal):" -ForegroundColor White
Write-Host "   cd frontend && npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "Access the application at:" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Green
Write-Host "Backend API: http://localhost:5000/api" -ForegroundColor Green
Write-Host ""
