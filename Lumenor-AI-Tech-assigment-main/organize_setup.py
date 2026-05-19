#!/usr/bin/env python3
import os
import shutil
from pathlib import Path

base_dir = r'C:\Users\govad\Ecommercewebsite'
os.chdir(base_dir)

print('\n🚀 Starting file organization...\n')

def ensure_dir(directory):
    Path(directory).mkdir(parents=True, exist_ok=True)
    print(f'✓ Ensured directory: {directory}')

def move_file(src, dest):
    try:
        if not os.path.exists(src):
            print(f'⚠️  Skip: {src} not found')
            return False
        
        dest_dir = os.path.dirname(dest)
        ensure_dir(dest_dir)
        
        if os.path.exists(dest):
            os.remove(dest)
        shutil.move(src, dest)
        print(f'✓ Moved: {src} → {dest}')
        return True
    except Exception as e:
        print(f'✗ Error moving {src}: {str(e)}')
        return False

def copy_file(src, dest):
    try:
        if not os.path.exists(src):
            print(f'⚠️  Skip: {src} not found')
            return False
        
        dest_dir = os.path.dirname(dest)
        ensure_dir(dest_dir)
        
        shutil.copy2(src, dest)
        print(f'✓ Copied: {src} → {dest}')
        return True
    except Exception as e:
        print(f'✗ Error copying {src}: {str(e)}')
        return False

# Create directory structure
print('📁 Creating directory structure...\n')
ensure_dir('server/config')
ensure_dir('server/middleware')
ensure_dir('server/controllers')
ensure_dir('server/routes')
ensure_dir('frontend/src/pages/admin')
ensure_dir('frontend/src/pages/auth')
ensure_dir('frontend/src/pages/products')
ensure_dir('frontend/src/pages/cart')
ensure_dir('frontend/src/pages/orders')
ensure_dir('frontend/src/components/layout')
ensure_dir('frontend/src/context')
ensure_dir('frontend/src/hooks')
ensure_dir('frontend/src/services')
ensure_dir('frontend/public')

print('\n📂 Moving backend files...\n')
move_file('server.js', 'server/server.js')
move_file('server_config_database.js', 'server/config/database.js')
move_file('server_controllers_authController.js', 'server/controllers/authController.js')
move_file('server_controllers_cartController.js', 'server/controllers/cartController.js')
move_file('server_controllers_orderController.js', 'server/controllers/orderController.js')
move_file('server_controllers_productController.js', 'server/controllers/productController.js')
move_file('server_controllers_userController.js', 'server/controllers/userController.js')
move_file('server_middleware_adminMiddleware.js', 'server/middleware/adminMiddleware.js')
move_file('server_middleware_authMiddleware.js', 'server/middleware/authMiddleware.js')
move_file('server_routes_authRoutes.js', 'server/routes/authRoutes.js')
move_file('server_routes_cartRoutes.js', 'server/routes/cartRoutes.js')
move_file('server_routes_orderRoutes.js', 'server/routes/orderRoutes.js')
move_file('server_routes_productRoutes.js', 'server/routes/productRoutes.js')
move_file('server_routes_userRoutes.js', 'server/routes/userRoutes.js')
move_file('package.json', 'server/package.json')
copy_file('schema.sql', 'server/schema.sql')

print('\n🎨 Moving frontend files...\n')
move_file('frontend_package.json', 'frontend/package.json')
move_file('frontend_.env', 'frontend/.env')
move_file('frontend_src_App.jsx', 'frontend/src/App.jsx')
move_file('frontend_src_main.jsx', 'frontend/src/main.jsx')
move_file('frontend_index.css', 'frontend/src/index.css')
move_file('frontend_components_ProtectedRoute.jsx', 'frontend/src/components/ProtectedRoute.jsx')
move_file('frontend_components_layout_Navbar.jsx', 'frontend/src/components/layout/Navbar.jsx')
move_file('frontend_pages_admin_Dashboard.jsx', 'frontend/src/pages/admin/Dashboard.jsx')
move_file('frontend_pages_auth_Login.jsx', 'frontend/src/pages/auth/Login.jsx')
move_file('frontend_pages_auth_Register.jsx', 'frontend/src/pages/auth/Register.jsx')
move_file('frontend_pages_products_ProductDetails.jsx', 'frontend/src/pages/products/ProductDetails.jsx')
move_file('frontend_pages_products_ProductList.jsx', 'frontend/src/pages/products/ProductList.jsx')
move_file('frontend_pages_cart_Cart.jsx', 'frontend/src/pages/cart/Cart.jsx')
move_file('frontend_pages_cart_Checkout.jsx', 'frontend/src/pages/cart/Checkout.jsx')
move_file('frontend_pages_orders_MyOrders.jsx', 'frontend/src/pages/orders/MyOrders.jsx')
move_file('frontend_pages_orders_OrderDetails.jsx', 'frontend/src/pages/orders/OrderDetails.jsx')
move_file('frontend_pages_Home.jsx', 'frontend/src/pages/Home.jsx')
move_file('frontend_pages_NotFound.jsx', 'frontend/src/pages/NotFound.jsx')
move_file('frontend_context_AuthContext.jsx', 'frontend/src/context/AuthContext.jsx')
move_file('frontend_context_CartContext.jsx', 'frontend/src/context/CartContext.jsx')
move_file('frontend_hooks_useContext.js', 'frontend/src/hooks/useContext.js')
move_file('frontend_services_api.js', 'frontend/src/services/api.js')
move_file('frontend_public_index.html', 'frontend/public/index.html')
move_file('frontend_postcss.config.js', 'frontend/postcss.config.js')
move_file('frontend_tailwind.config.js', 'frontend/tailwind.config.js')
move_file('frontend_vite.config.js', 'frontend/vite.config.js')

print('\n⚙️  Creating .env files...\n')

# Server .env
server_env_path = 'server/.env'
if not os.path.exists(server_env_path):
    server_env_content = """MYSQL_HOST=localhost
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
"""
    with open(server_env_path, 'w') as f:
        f.write(server_env_content)
    print('✓ server/.env created')

# Frontend .env
frontend_env_path = 'frontend/.env'
if not os.path.exists(frontend_env_path):
    frontend_env_content = 'VITE_API_URL=http://localhost:5000\n'
    with open(frontend_env_path, 'w') as f:
        f.write(frontend_env_content)
    print('✓ frontend/.env created')

print('\n✅ File organization complete!\n')
