@echo off
REM Organize E-Commerce Files Script
REM This script moves all files into their proper directories

setlocal enabledelayedexpansion

cd /d c:\Users\govad\Ecommercewebsite

echo Creating directory structure...

REM Create backend directories
if not exist "server" mkdir server
if not exist "server\config" mkdir server\config
if not exist "server\middleware" mkdir server\middleware
if not exist "server\controllers" mkdir server\controllers
if not exist "server\routes" mkdir server\routes

REM Create frontend directories
if not exist "frontend" mkdir frontend
if not exist "frontend\src" mkdir frontend\src
if not exist "frontend\src\components" mkdir frontend\src\components
if not exist "frontend\src\components\layout" mkdir frontend\src\components\layout
if not exist "frontend\src\pages" mkdir frontend\src\pages
if not exist "frontend\src\pages\auth" mkdir frontend\src\pages\auth
if not exist "frontend\src\pages\products" mkdir frontend\src\pages\products
if not exist "frontend\src\pages\cart" mkdir frontend\src\pages\cart
if not exist "frontend\src\pages\orders" mkdir frontend\src\pages\orders
if not exist "frontend\src\pages\admin" mkdir frontend\src\pages\admin
if not exist "frontend\src\context" mkdir frontend\src\context
if not exist "frontend\src\hooks" mkdir frontend\src\hooks
if not exist "frontend\src\services" mkdir frontend\src\services
if not exist "frontend\src\constants" mkdir frontend\src\constants
if not exist "frontend\src\utils" mkdir frontend\src\utils
if not exist "frontend\public" mkdir frontend\public

echo Moving backend files...

REM Move backend config
move "server_config_database.js" "server\config\database.js" >nul 2>&1

REM Move backend middleware
move "server_middleware_authMiddleware.js" "server\middleware\authMiddleware.js" >nul 2>&1
move "server_middleware_adminMiddleware.js" "server\middleware\adminMiddleware.js" >nul 2>&1

REM Move backend controllers
move "server_controllers_authController.js" "server\controllers\authController.js" >nul 2>&1
move "server_controllers_productController.js" "server\controllers\productController.js" >nul 2>&1
move "server_controllers_cartController.js" "server\controllers\cartController.js" >nul 2>&1
move "server_controllers_orderController.js" "server\controllers\orderController.js" >nul 2>&1
move "server_controllers_userController.js" "server\controllers\userController.js" >nul 2>&1

REM Move backend routes
move "server_routes_authRoutes.js" "server\routes\authRoutes.js" >nul 2>&1
move "server_routes_productRoutes.js" "server\routes\productRoutes.js" >nul 2>&1
move "server_routes_cartRoutes.js" "server\routes\cartRoutes.js" >nul 2>&1
move "server_routes_orderRoutes.js" "server\routes\orderRoutes.js" >nul 2>&1
move "server_routes_userRoutes.js" "server\routes\userRoutes.js" >nul 2>&1

REM Move server.js
move "server.js" "server\server.js" >nul 2>&1

echo Moving frontend files...

REM Move frontend package.json
move "frontend_package.json" "frontend\package.json" >nul 2>&1

REM Move frontend config files
move "frontend_vite.config.js" "frontend\vite.config.js" >nul 2>&1
move "frontend_tailwind.config.js" "frontend\tailwind.config.js" >nul 2>&1
move "frontend_postcss.config.js" "frontend\postcss.config.js" >nul 2>&1
move "frontend_.env" "frontend\.env" >nul 2>&1

REM Move frontend main src files
move "frontend_src_App.jsx" "frontend\src\App.jsx" >nul 2>&1
move "frontend_src_main.jsx" "frontend\src\main.jsx" >nul 2>&1
move "frontend_index.css" "frontend\src\index.css" >nul 2>&1

REM Move frontend context
move "frontend_context_AuthContext.jsx" "frontend\src\context\AuthContext.jsx" >nul 2>&1
move "frontend_context_CartContext.jsx" "frontend\src\context\CartContext.jsx" >nul 2>&1

REM Move frontend hooks
move "frontend_hooks_useContext.js" "frontend\src\hooks\useContext.js" >nul 2>&1

REM Move frontend services
move "frontend_services_api.js" "frontend\src\services\api.js" >nul 2>&1

REM Move frontend components
move "frontend_components_ProtectedRoute.jsx" "frontend\src\components\ProtectedRoute.jsx" >nul 2>&1
move "frontend_components_layout_Navbar.jsx" "frontend\src\components\layout\Navbar.jsx" >nul 2>&1

REM Move frontend pages
move "frontend_pages_Home.jsx" "frontend\src\pages\Home.jsx" >nul 2>&1
move "frontend_pages_NotFound.jsx" "frontend\src\pages\NotFound.jsx" >nul 2>&1

move "frontend_pages_auth_Login.jsx" "frontend\src\pages\auth\Login.jsx" >nul 2>&1
move "frontend_pages_auth_Register.jsx" "frontend\src\pages\auth\Register.jsx" >nul 2>&1

move "frontend_pages_products_ProductList.jsx" "frontend\src\pages\products\ProductList.jsx" >nul 2>&1
move "frontend_pages_products_ProductDetails.jsx" "frontend\src\pages\products\ProductDetails.jsx" >nul 2>&1

move "frontend_pages_cart_Cart.jsx" "frontend\src\pages\cart\Cart.jsx" >nul 2>&1
move "frontend_pages_cart_Checkout.jsx" "frontend\src\pages\cart\Checkout.jsx" >nul 2>&1

move "frontend_pages_orders_MyOrders.jsx" "frontend\src\pages\orders\MyOrders.jsx" >nul 2>&1
move "frontend_pages_orders_OrderDetails.jsx" "frontend\src\pages\orders\OrderDetails.jsx" >nul 2>&1

move "frontend_pages_admin_Dashboard.jsx" "frontend\src\pages\admin\Dashboard.jsx" >nul 2>&1

REM Move frontend public
move "frontend_public_index.html" "frontend\public\index.html" >nul 2>&1

REM Create backend package.json
move "package.json" "server\package.json" >nul 2>&1

echo.
echo ✓ Directory structure created
echo ✓ Files organized successfully
echo.
echo Next steps:
echo 1. Create server/.env file with database configuration
echo 2. Run: cd server && npm install
echo 3. Run: cd frontend && npm install
echo 4. Import schema.sql into MySQL database
echo 5. Run servers: npm run dev in both directories
echo.
pause
