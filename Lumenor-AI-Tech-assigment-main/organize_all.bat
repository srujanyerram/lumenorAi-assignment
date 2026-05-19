@echo off
cd /d "c:\Users\govad\Ecommercewebsite"

echo === STEP 1: Creating Directory Structure ===
echo.

REM Create backend directories
mkdir "server\config" 2>nul
mkdir "server\middleware" 2>nul
mkdir "server\controllers" 2>nul
mkdir "server\routes" 2>nul

REM Create frontend directories
mkdir "frontend\src\pages\admin" 2>nul
mkdir "frontend\src\pages\auth" 2>nul
mkdir "frontend\src\pages\products" 2>nul
mkdir "frontend\src\pages\cart" 2>nul
mkdir "frontend\src\pages\orders" 2>nul
mkdir "frontend\src\components\layout" 2>nul
mkdir "frontend\src\context" 2>nul
mkdir "frontend\src\hooks" 2>nul
mkdir "frontend\src\services" 2>nul
mkdir "frontend\public" 2>nul

echo. ✓ Directory structure created successfully
echo.

echo === STEP 2: Moving Backend Files ===
echo.

REM Move backend files
if exist "server.js" (move "server.js" "server\server.js" & echo ✓ Moved: server.js) else (echo ✗ File not found: server.js)
if exist "server_config_database.js" (move "server_config_database.js" "server\config\database.js" & echo ✓ Moved: server_config_database.js) else (echo ✗ File not found: server_config_database.js)

REM Move controllers
if exist "server_controllers_authController.js" (move "server_controllers_authController.js" "server\controllers\authController.js" & echo ✓ Moved: authController.js) else (echo ✗ File not found: authController.js)
if exist "server_controllers_cartController.js" (move "server_controllers_cartController.js" "server\controllers\cartController.js" & echo ✓ Moved: cartController.js) else (echo ✗ File not found: cartController.js)
if exist "server_controllers_orderController.js" (move "server_controllers_orderController.js" "server\controllers\orderController.js" & echo ✓ Moved: orderController.js) else (echo ✗ File not found: orderController.js)
if exist "server_controllers_productController.js" (move "server_controllers_productController.js" "server\controllers\productController.js" & echo ✓ Moved: productController.js) else (echo ✗ File not found: productController.js)
if exist "server_controllers_userController.js" (move "server_controllers_userController.js" "server\controllers\userController.js" & echo ✓ Moved: userController.js) else (echo ✗ File not found: userController.js)

REM Move middleware
if exist "server_middleware_adminMiddleware.js" (move "server_middleware_adminMiddleware.js" "server\middleware\adminMiddleware.js" & echo ✓ Moved: adminMiddleware.js) else (echo ✗ File not found: adminMiddleware.js)
if exist "server_middleware_authMiddleware.js" (move "server_middleware_authMiddleware.js" "server\middleware\authMiddleware.js" & echo ✓ Moved: authMiddleware.js) else (echo ✗ File not found: authMiddleware.js)

REM Move routes
if exist "server_routes_authRoutes.js" (move "server_routes_authRoutes.js" "server\routes\authRoutes.js" & echo ✓ Moved: authRoutes.js) else (echo ✗ File not found: authRoutes.js)
if exist "server_routes_cartRoutes.js" (move "server_routes_cartRoutes.js" "server\routes\cartRoutes.js" & echo ✓ Moved: cartRoutes.js) else (echo ✗ File not found: cartRoutes.js)
if exist "server_routes_orderRoutes.js" (move "server_routes_orderRoutes.js" "server\routes\orderRoutes.js" & echo ✓ Moved: orderRoutes.js) else (echo ✗ File not found: orderRoutes.js)
if exist "server_routes_productRoutes.js" (move "server_routes_productRoutes.js" "server\routes\productRoutes.js" & echo ✓ Moved: productRoutes.js) else (echo ✗ File not found: productRoutes.js)
if exist "server_routes_userRoutes.js" (move "server_routes_userRoutes.js" "server\routes\userRoutes.js" & echo ✓ Moved: userRoutes.js) else (echo ✗ File not found: userRoutes.js)

REM Move package.json
if exist "package.json" (move "package.json" "server\package.json" & echo ✓ Moved: package.json) else (echo ✗ File not found: package.json)

REM Copy schema.sql
if exist "schema.sql" (copy "schema.sql" "server\schema.sql" >nul & echo ✓ Copied: schema.sql) else (echo ✗ File not found: schema.sql)

echo.

echo === STEP 3: Moving Frontend Files ===
echo.

REM Move frontend config files
if exist "frontend_package.json" (move "frontend_package.json" "frontend\package.json" & echo ✓ Moved: frontend_package.json) else (echo ✗ File not found: frontend_package.json)
if exist "frontend_.env" (move "frontend_.env" "frontend\.env" & echo ✓ Moved: frontend_.env) else (echo ✗ File not found: frontend_.env)

REM Move source files
if exist "frontend_src_App.jsx" (move "frontend_src_App.jsx" "frontend\src\App.jsx" & echo ✓ Moved: App.jsx) else (echo ✗ File not found: App.jsx)
if exist "frontend_src_main.jsx" (move "frontend_src_main.jsx" "frontend\src\main.jsx" & echo ✓ Moved: main.jsx) else (echo ✗ File not found: main.jsx)
if exist "frontend_index.css" (move "frontend_index.css" "frontend\src\index.css" & echo ✓ Moved: index.css) else (echo ✗ File not found: index.css)

REM Move components
if exist "frontend_components_ProtectedRoute.jsx" (move "frontend_components_ProtectedRoute.jsx" "frontend\src\components\ProtectedRoute.jsx" & echo ✓ Moved: ProtectedRoute.jsx) else (echo ✗ File not found: ProtectedRoute.jsx)
if exist "frontend_components_layout_Navbar.jsx" (move "frontend_components_layout_Navbar.jsx" "frontend\src\components\layout\Navbar.jsx" & echo ✓ Moved: Navbar.jsx) else (echo ✗ File not found: Navbar.jsx)

REM Move pages
if exist "frontend_pages_Home.jsx" (move "frontend_pages_Home.jsx" "frontend\src\pages\Home.jsx" & echo ✓ Moved: Home.jsx) else (echo ✗ File not found: Home.jsx)
if exist "frontend_pages_NotFound.jsx" (move "frontend_pages_NotFound.jsx" "frontend\src\pages\NotFound.jsx" & echo ✓ Moved: NotFound.jsx) else (echo ✗ File not found: NotFound.jsx)
if exist "frontend_pages_admin_Dashboard.jsx" (move "frontend_pages_admin_Dashboard.jsx" "frontend\src\pages\admin\Dashboard.jsx" & echo ✓ Moved: admin/Dashboard.jsx) else (echo ✗ File not found: admin/Dashboard.jsx)
if exist "frontend_pages_auth_Login.jsx" (move "frontend_pages_auth_Login.jsx" "frontend\src\pages\auth\Login.jsx" & echo ✓ Moved: auth/Login.jsx) else (echo ✗ File not found: auth/Login.jsx)
if exist "frontend_pages_auth_Register.jsx" (move "frontend_pages_auth_Register.jsx" "frontend\src\pages\auth\Register.jsx" & echo ✓ Moved: auth/Register.jsx) else (echo ✗ File not found: auth/Register.jsx)
if exist "frontend_pages_products_ProductDetails.jsx" (move "frontend_pages_products_ProductDetails.jsx" "frontend\src\pages\products\ProductDetails.jsx" & echo ✓ Moved: products/ProductDetails.jsx) else (echo ✗ File not found: products/ProductDetails.jsx)
if exist "frontend_pages_products_ProductList.jsx" (move "frontend_pages_products_ProductList.jsx" "frontend\src\pages\products\ProductList.jsx" & echo ✓ Moved: products/ProductList.jsx) else (echo ✗ File not found: products/ProductList.jsx)
if exist "frontend_pages_cart_Cart.jsx" (move "frontend_pages_cart_Cart.jsx" "frontend\src\pages\cart\Cart.jsx" & echo ✓ Moved: cart/Cart.jsx) else (echo ✗ File not found: cart/Cart.jsx)
if exist "frontend_pages_cart_Checkout.jsx" (move "frontend_pages_cart_Checkout.jsx" "frontend\src\pages\cart\Checkout.jsx" & echo ✓ Moved: cart/Checkout.jsx) else (echo ✗ File not found: cart/Checkout.jsx)
if exist "frontend_pages_orders_MyOrders.jsx" (move "frontend_pages_orders_MyOrders.jsx" "frontend\src\pages\orders\MyOrders.jsx" & echo ✓ Moved: orders/MyOrders.jsx) else (echo ✗ File not found: orders/MyOrders.jsx)
if exist "frontend_pages_orders_OrderDetails.jsx" (move "frontend_pages_orders_OrderDetails.jsx" "frontend\src\pages\orders\OrderDetails.jsx" & echo ✓ Moved: orders/OrderDetails.jsx) else (echo ✗ File not found: orders/OrderDetails.jsx)

REM Move context files
if exist "frontend_context_AuthContext.jsx" (move "frontend_context_AuthContext.jsx" "frontend\src\context\AuthContext.jsx" & echo ✓ Moved: AuthContext.jsx) else (echo ✗ File not found: AuthContext.jsx)
if exist "frontend_context_CartContext.jsx" (move "frontend_context_CartContext.jsx" "frontend\src\context\CartContext.jsx" & echo ✓ Moved: CartContext.jsx) else (echo ✗ File not found: CartContext.jsx)

REM Move hooks
if exist "frontend_hooks_useContext.js" (move "frontend_hooks_useContext.js" "frontend\src\hooks\useContext.js" & echo ✓ Moved: useContext.js) else (echo ✗ File not found: useContext.js)

REM Move services
if exist "frontend_services_api.js" (move "frontend_services_api.js" "frontend\src\services\api.js" & echo ✓ Moved: api.js) else (echo ✗ File not found: api.js)

REM Move public files
if exist "frontend_public_index.html" (move "frontend_public_index.html" "frontend\public\index.html" & echo ✓ Moved: index.html) else (echo ✗ File not found: index.html)

REM Move config files
if exist "frontend_postcss.config.js" (move "frontend_postcss.config.js" "frontend\postcss.config.js" & echo ✓ Moved: postcss.config.js) else (echo ✗ File not found: postcss.config.js)
if exist "frontend_tailwind.config.js" (move "frontend_tailwind.config.js" "frontend\tailwind.config.js" & echo ✓ Moved: tailwind.config.js) else (echo ✗ File not found: tailwind.config.js)
if exist "frontend_vite.config.js" (move "frontend_vite.config.js" "frontend\vite.config.js" & echo ✓ Moved: vite.config.js) else (echo ✗ File not found: vite.config.js)

echo.

echo === STEP 4: Creating .env Files ===
echo.

REM Create server .env if it doesn't exist
if not exist "server\.env" (
  (
    echo MYSQL_HOST=localhost
    echo MYSQL_USER=root
    echo MYSQL_PASSWORD=root
    echo MYSQL_DB=ecommerce
    echo PORT=5000
    echo JWT_SECRET=your_jwt_secret_key_here
  ) > "server\.env"
  echo ✓ Created: server\.env
) else (
  echo ✓ Already exists: server\.env
)

REM Create frontend .env if it doesn't exist
if not exist "frontend\.env" (
  (
    echo VITE_API_URL=http://localhost:5000
  ) > "frontend\.env"
  echo ✓ Created: frontend\.env
) else (
  echo ✓ Already exists: frontend\.env
)

echo.

echo === STEP 5: Organization Complete ===
echo.

echo ✓ All files have been organized into their proper directories!
echo.
echo Directory structure created:
echo.
echo server/
echo   ├── server.js
echo   ├── package.json
echo   ├── schema.sql
echo   ├── .env
echo   ├── config/
echo   │   └── database.js
echo   ├── middleware/
echo   │   ├── authMiddleware.js
echo   │   └── adminMiddleware.js
echo   ├── controllers/
echo   │   ├── authController.js
echo   │   ├── userController.js
echo   │   ├── productController.js
echo   │   ├── cartController.js
echo   │   └── orderController.js
echo   └── routes/
echo       ├── authRoutes.js
echo       ├── userRoutes.js
echo       ├── productRoutes.js
echo       ├── cartRoutes.js
echo       └── orderRoutes.js
echo.
echo frontend/
echo   ├── package.json
echo   ├── .env
echo   ├── vite.config.js
echo   ├── tailwind.config.js
echo   ├── postcss.config.js
echo   ├── src/
echo   │   ├── App.jsx
echo   │   ├── main.jsx
echo   │   ├── index.css
echo   │   ├── components/
echo   │   │   ├── ProtectedRoute.jsx
echo   │   │   └── layout/
echo   │   │       └── Navbar.jsx
echo   │   ├── pages/
echo   │   │   ├── Home.jsx
echo   │   │   ├── NotFound.jsx
echo   │   │   ├── admin/
echo   │   │   │   └── Dashboard.jsx
echo   │   │   ├── auth/
echo   │   │   │   ├── Login.jsx
echo   │   │   │   └── Register.jsx
echo   │   │   ├── products/
echo   │   │   │   ├── ProductList.jsx
echo   │   │   │   └── ProductDetails.jsx
echo   │   │   ├── cart/
echo   │   │   │   ├── Cart.jsx
echo   │   │   │   └── Checkout.jsx
echo   │   │   └── orders/
echo   │   │       ├── MyOrders.jsx
echo   │   │       └── OrderDetails.jsx
echo   │   ├── context/
echo   │   │   ├── AuthContext.jsx
echo   │   │   └── CartContext.jsx
echo   │   ├── hooks/
echo   │   │   └── useContext.js
echo   │   └── services/
echo   │       └── api.js
echo   └── public/
echo       └── index.html
echo.
pause
