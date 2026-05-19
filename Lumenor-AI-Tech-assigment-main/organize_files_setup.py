#!/usr/bin/env python3
import os
import shutil
from pathlib import Path

base_dir = r'c:\Users\govad\Ecommercewebsite'
os.chdir(base_dir)

print('\n🚀 Starting file organization...\n')

# Create directories
dirs_to_create = [
    'server/config',
    'server/middleware',
    'server/controllers',
    'server/routes',
    'frontend/src/pages/admin',
    'frontend/src/pages/auth',
    'frontend/src/pages/products',
    'frontend/src/pages/cart',
    'frontend/src/pages/orders',
    'frontend/src/components/layout',
    'frontend/src/context',
    'frontend/src/hooks',
    'frontend/src/services',
    'frontend/public',
]

print('📁 Creating directory structure...\n')
for dir_path in dirs_to_create:
    Path(dir_path).mkdir(parents=True, exist_ok=True)
    print(f'✓ Created: {dir_path}')

print('\n📂 Moving backend files...\n')

# Backend file movements
backend_moves = [
    ('server.js', 'server/server.js'),
    ('server_config_database.js', 'server/config/database.js'),
    ('server_controllers_authController.js', 'server/controllers/authController.js'),
    ('server_controllers_cartController.js', 'server/controllers/cartController.js'),
    ('server_controllers_orderController.js', 'server/controllers/orderController.js'),
    ('server_controllers_productController.js', 'server/controllers/productController.js'),
    ('server_controllers_userController.js', 'server/controllers/userController.js'),
    ('server_middleware_adminMiddleware.js', 'server/middleware/adminMiddleware.js'),
    ('server_middleware_authMiddleware.js', 'server/middleware/authMiddleware.js'),
    ('server_routes_authRoutes.js', 'server/routes/authRoutes.js'),
    ('server_routes_cartRoutes.js', 'server/routes/cartRoutes.js'),
    ('server_routes_orderRoutes.js', 'server/routes/orderRoutes.js'),
    ('server_routes_productRoutes.js', 'server/routes/productRoutes.js'),
    ('server_routes_userRoutes.js', 'server/routes/userRoutes.js'),
    ('package.json', 'server/package.json'),
]

for src, dest in backend_moves:
    if os.path.exists(src):
        shutil.move(src, dest)
        print(f'✓ Moved: {src} → {dest}')

# Copy schema
if os.path.exists('schema.sql'):
    shutil.copy('schema.sql', 'server/schema.sql')
    print('✓ Copied: schema.sql → server/schema.sql')

print('\n🎨 Moving frontend files...\n')

# Frontend file movements
frontend_moves = [
    ('frontend_package.json', 'frontend/package.json'),
    ('frontend_.env', 'frontend/.env'),
    ('frontend_src_App.jsx', 'frontend/src/App.jsx'),
    ('frontend_src_main.jsx', 'frontend/src/main.jsx'),
    ('frontend_index.css', 'frontend/src/index.css'),
    ('frontend_components_ProtectedRoute.jsx', 'frontend/src/components/ProtectedRoute.jsx'),
    ('frontend_components_layout_Navbar.jsx', 'frontend/src/components/layout/Navbar.jsx'),
    ('frontend_pages_admin_Dashboard.jsx', 'frontend/src/pages/admin/Dashboard.jsx'),
    ('frontend_pages_auth_Login.jsx', 'frontend/src/pages/auth/Login.jsx'),
    ('frontend_pages_auth_Register.jsx', 'frontend/src/pages/auth/Register.jsx'),
    ('frontend_pages_products_ProductDetails.jsx', 'frontend/src/pages/products/ProductDetails.jsx'),
    ('frontend_pages_products_ProductList.jsx', 'frontend/src/pages/products/ProductList.jsx'),
    ('frontend_pages_cart_Cart.jsx', 'frontend/src/pages/cart/Cart.jsx'),
    ('frontend_pages_cart_Checkout.jsx', 'frontend/src/pages/cart/Checkout.jsx'),
    ('frontend_pages_orders_MyOrders.jsx', 'frontend/src/pages/orders/MyOrders.jsx'),
    ('frontend_pages_orders_OrderDetails.jsx', 'frontend/src/pages/orders/OrderDetails.jsx'),
    ('frontend_pages_Home.jsx', 'frontend/src/pages/Home.jsx'),
    ('frontend_pages_NotFound.jsx', 'frontend/src/pages/NotFound.jsx'),
    ('frontend_context_AuthContext.jsx', 'frontend/src/context/AuthContext.jsx'),
    ('frontend_context_CartContext.jsx', 'frontend/src/context/CartContext.jsx'),
    ('frontend_hooks_useContext.js', 'frontend/src/hooks/useContext.js'),
    ('frontend_services_api.js', 'frontend/src/services/api.js'),
    ('frontend_public_index.html', 'frontend/public/index.html'),
    ('frontend_postcss.config.js', 'frontend/postcss.config.js'),
    ('frontend_tailwind.config.js', 'frontend/tailwind.config.js'),
    ('frontend_vite.config.js', 'frontend/vite.config.js'),
]

for src, dest in frontend_moves:
    if os.path.exists(src):
        shutil.move(src, dest)
        print(f'✓ Moved: {src} → {dest}')

print('\n⚙️  Creating .env files...\n')

# Create server .env
server_env_path = 'server/.env'
if not os.path.exists(server_env_path):
    with open(server_env_path, 'w') as f:
        f.write("""MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=root
MYSQL_DB=ecommerce_db
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root
DB_NAME=ecommerce_db
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_this_in_production
FRONTEND_URL=http://localhost:5173
""")
    print('✓ server/.env created')

# Create frontend .env
frontend_env_path = 'frontend/.env'
if not os.path.exists(frontend_env_path):
    with open(frontend_env_path, 'w') as f:
        f.write('VITE_API_URL=http://localhost:5000\n')
    print('✓ frontend/.env created')

print('\n✅ File organization complete!\n')
