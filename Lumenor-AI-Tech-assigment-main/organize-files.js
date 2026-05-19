#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const baseDir = 'C:\\Users\\govad\\Ecommercewebsite';

// Ensure we're in the right directory
process.chdir(baseDir);

console.log('\n🚀 Starting file organization...\n');

// Helper functions
function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✓ Created: ${dir}`);
  }
}

function moveFile(src, dest) {
  try {
    if (!fs.existsSync(src)) {
      console.log(`⚠️  Skip: ${src} not found`);
      return false;
    }
    
    const destDir = path.dirname(dest);
    ensureDir(destDir);
    
    fs.renameSync(src, dest);
    console.log(`✓ Moved: ${src} → ${dest}`);
    return true;
  } catch (err) {
    console.log(`✗ Error moving ${src}: ${err.message}`);
    return false;
  }
}

// Create directory structure
console.log('📁 Creating directory structure...\n');
ensureDir('server/config');
ensureDir('server/middleware');
ensureDir('server/controllers');
ensureDir('server/routes');
ensureDir('frontend/src/pages/admin');
ensureDir('frontend/src/pages/auth');
ensureDir('frontend/src/pages/products');
ensureDir('frontend/src/pages/cart');
ensureDir('frontend/src/pages/orders');
ensureDir('frontend/src/components/layout');
ensureDir('frontend/src/context');
ensureDir('frontend/src/hooks');
ensureDir('frontend/src/services');
ensureDir('frontend/public');

console.log('\n📂 Moving backend files...\n');
moveFile('server.js', 'server/server.js');
moveFile('server_config_database.js', 'server/config/database.js');
moveFile('server_controllers_authController.js', 'server/controllers/authController.js');
moveFile('server_controllers_cartController.js', 'server/controllers/cartController.js');
moveFile('server_controllers_orderController.js', 'server/controllers/orderController.js');
moveFile('server_controllers_productController.js', 'server/controllers/productController.js');
moveFile('server_controllers_userController.js', 'server/controllers/userController.js');
moveFile('server_middleware_adminMiddleware.js', 'server/middleware/adminMiddleware.js');
moveFile('server_middleware_authMiddleware.js', 'server/middleware/authMiddleware.js');
moveFile('server_routes_authRoutes.js', 'server/routes/authRoutes.js');
moveFile('server_routes_cartRoutes.js', 'server/routes/cartRoutes.js');
moveFile('server_routes_orderRoutes.js', 'server/routes/orderRoutes.js');
moveFile('server_routes_productRoutes.js', 'server/routes/productRoutes.js');
moveFile('server_routes_userRoutes.js', 'server/routes/userRoutes.js');
moveFile('package.json', 'server/package.json');

// Copy schema
try {
  if (fs.existsSync('schema.sql')) {
    fs.copyFileSync('schema.sql', 'server/schema.sql');
    console.log(`✓ Copied: schema.sql → server/schema.sql`);
  }
} catch (err) {
  console.log(`✗ Error copying schema.sql: ${err.message}`);
}

console.log('\n🎨 Moving frontend files...\n');
moveFile('frontend_package.json', 'frontend/package.json');
moveFile('frontend_.env', 'frontend/.env');
moveFile('frontend_src_App.jsx', 'frontend/src/App.jsx');
moveFile('frontend_src_main.jsx', 'frontend/src/main.jsx');
moveFile('frontend_index.css', 'frontend/src/index.css');
moveFile('frontend_components_ProtectedRoute.jsx', 'frontend/src/components/ProtectedRoute.jsx');
moveFile('frontend_components_layout_Navbar.jsx', 'frontend/src/components/layout/Navbar.jsx');
moveFile('frontend_pages_admin_Dashboard.jsx', 'frontend/src/pages/admin/Dashboard.jsx');
moveFile('frontend_pages_auth_Login.jsx', 'frontend/src/pages/auth/Login.jsx');
moveFile('frontend_pages_auth_Register.jsx', 'frontend/src/pages/auth/Register.jsx');
moveFile('frontend_pages_products_ProductDetails.jsx', 'frontend/src/pages/products/ProductDetails.jsx');
moveFile('frontend_pages_products_ProductList.jsx', 'frontend/src/pages/products/ProductList.jsx');
moveFile('frontend_pages_cart_Cart.jsx', 'frontend/src/pages/cart/Cart.jsx');
moveFile('frontend_pages_cart_Checkout.jsx', 'frontend/src/pages/cart/Checkout.jsx');
moveFile('frontend_pages_orders_MyOrders.jsx', 'frontend/src/pages/orders/MyOrders.jsx');
moveFile('frontend_pages_orders_OrderDetails.jsx', 'frontend/src/pages/orders/OrderDetails.jsx');
moveFile('frontend_pages_Home.jsx', 'frontend/src/pages/Home.jsx');
moveFile('frontend_pages_NotFound.jsx', 'frontend/src/pages/NotFound.jsx');
moveFile('frontend_context_AuthContext.jsx', 'frontend/src/context/AuthContext.jsx');
moveFile('frontend_context_CartContext.jsx', 'frontend/src/context/CartContext.jsx');
moveFile('frontend_hooks_useContext.js', 'frontend/src/hooks/useContext.js');
moveFile('frontend_services_api.js', 'frontend/src/services/api.js');
moveFile('frontend_public_index.html', 'frontend/public/index.html');
moveFile('frontend_postcss.config.js', 'frontend/postcss.config.js');
moveFile('frontend_tailwind.config.js', 'frontend/tailwind.config.js');
moveFile('frontend_vite.config.js', 'frontend/vite.config.js');

console.log('\n⚙️  Creating .env files...\n');

// Server .env
const serverEnvPath = 'server/.env';
if (!fs.existsSync(serverEnvPath)) {
  const serverEnvContent = `MYSQL_HOST=localhost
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
`;
  fs.writeFileSync(serverEnvPath, serverEnvContent);
  console.log('✓ server/.env created');
}

// Frontend .env
const frontendEnvPath = 'frontend/.env';
if (!fs.existsSync(frontendEnvPath)) {
  const frontendEnvContent = `VITE_API_URL=http://localhost:5000\n`;
  fs.writeFileSync(frontendEnvPath, frontendEnvContent);
  console.log('✓ frontend/.env created');
}

console.log('\n✅ File organization complete!\n');
process.exit(0);
