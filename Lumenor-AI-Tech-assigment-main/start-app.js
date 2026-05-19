#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { spawn, exec } = require('child_process');
const os = require('os');

const baseDir = 'c:\\Users\\govad\\Ecommercewebsite';

console.log('\n╔════════════════════════════════════════════════════════════════╗');
console.log('║   E-COMMERCE APPLICATION - AUTOMATIC SETUP & START            ║');
console.log('╚════════════════════════════════════════════════════════════════╝\n');

// Helper function to create directories
function mkdirRecursive(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// Helper function to move files
function moveFile(src, dest) {
  try {
    if (fs.existsSync(src)) {
      const destDir = path.dirname(dest);
      mkdirRecursive(destDir);
      fs.renameSync(src, dest);
      return true;
    }
  } catch (err) {
    return false;
  }
  return false;
}

// Helper function to copy files
function copyFile(src, dest) {
  try {
    if (fs.existsSync(src)) {
      const destDir = path.dirname(dest);
      mkdirRecursive(destDir);
      fs.copyFileSync(src, dest);
      return true;
    }
  } catch (err) {
    return false;
  }
  return false;
}

// Main setup function
function setupProject() {
  console.log('📁 [STEP 1] Creating directory structure...\n');
  
  process.chdir(baseDir);
  
  // Create backend directory structure
  mkdirRecursive('server/config');
  mkdirRecursive('server/middleware');
  mkdirRecursive('server/controllers');
  mkdirRecursive('server/routes');
  
  // Create frontend directory structure
  mkdirRecursive('frontend/src/pages/admin');
  mkdirRecursive('frontend/src/pages/auth');
  mkdirRecursive('frontend/src/pages/products');
  mkdirRecursive('frontend/src/pages/cart');
  mkdirRecursive('frontend/src/pages/orders');
  mkdirRecursive('frontend/src/components/layout');
  mkdirRecursive('frontend/src/context');
  mkdirRecursive('frontend/src/hooks');
  mkdirRecursive('frontend/src/services');
  mkdirRecursive('frontend/public');
  
  console.log('✓ Directory structure created\n');
  
  console.log('📂 [STEP 2] Moving backend files...\n');
  
  // Move backend files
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
  copyFile('schema.sql', 'server/schema.sql');
  
  console.log('✓ Backend files moved\n');
  
  console.log('🎨 [STEP 3] Moving frontend files...\n');
  
  // Move frontend files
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
  
  console.log('✓ Frontend files moved\n');
  
  console.log('⚙️  [STEP 4] Creating .env files...\n');
  
  // Create server .env
  const serverEnvPath = path.join(baseDir, 'server', '.env');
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
  
  // Create frontend .env
  const frontendEnvPath = path.join(baseDir, 'frontend', '.env');
  if (!fs.existsSync(frontendEnvPath)) {
    const frontendEnvContent = `VITE_API_URL=http://localhost:5000\n`;
    fs.writeFileSync(frontendEnvPath, frontendEnvContent);
    console.log('✓ frontend/.env created');
  }
  
  console.log('\n✓ All files organized successfully!\n');
}

// Function to run npm install
function installDependencies() {
  return new Promise((resolve) => {
    console.log('📦 [STEP 5] Installing backend dependencies...\n');
    
    const backendPath = path.join(baseDir, 'server');
    
    if (!fs.existsSync(path.join(backendPath, 'node_modules'))) {
      exec('npm install', { cwd: backendPath }, (error) => {
        if (error) {
          console.log('⚠️  Backend npm install had issues (but continuing...)\n');
        } else {
          console.log('✓ Backend dependencies installed\n');
        }
        resolve();
      });
    } else {
      console.log('✓ Backend dependencies already installed\n');
      resolve();
    }
  });
}

// Function to display startup info
function displayStartupInfo() {
  console.log('\n╔════════════════════════════════════════════════════════════════╗');
  console.log('║           ✅ SETUP COMPLETE - READY TO START!                  ║');
  console.log('╚════════════════════════════════════════════════════════════════╝\n');
  
  console.log('🚀 NEXT STEPS:\n');
  
  console.log('1️⃣  SETUP DATABASE (in Command Prompt)');
  console.log('   ────────────────────────────────────');
  console.log('   cd C:\\Users\\govad\\Ecommercewebsite\\server');
  console.log('   mysql -u root -p < schema.sql');
  console.log('   (Enter password: root)\n');
  
  console.log('2️⃣  START BACKEND (in NEW Command Prompt)');
  console.log('   ─────────────────────────────────────');
  console.log('   cd C:\\Users\\govad\\Ecommercewebsite\\server');
  console.log('   npm run dev\n');
  
  console.log('3️⃣  START FRONTEND (in ANOTHER NEW Command Prompt)');
  console.log('   ───────────────────────────────────────────────');
  console.log('   cd C:\\Users\\govad\\Ecommercewebsite\\frontend');
  console.log('   npm install');
  console.log('   npm run dev\n');
  
  console.log('4️⃣  OPEN IN BROWSER');
  console.log('   ─────────────────');
  console.log('   http://localhost:5173\n');
  
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  console.log('🔐 TEST ACCOUNTS:\n');
  console.log('   Admin:');
  console.log('   ├─ Email:    admin@ecommerce.com');
  console.log('   └─ Password: admin123\n');
  console.log('   User:');
  console.log('   ├─ Email:    user@example.com');
  console.log('   └─ Password: user123\n');
  
  console.log('═══════════════════════════════════════════════════════════════════\n');
  
  console.log('✨ Project is ready! Open 3 command prompts and follow steps 1-3 above.\n');
}

// Run setup
async function main() {
  try {
    setupProject();
    await installDependencies();
    displayStartupInfo();
  } catch (error) {
    console.error('❌ Error during setup:', error.message);
    process.exit(1);
  }
}

main();
