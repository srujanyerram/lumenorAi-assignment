const fs = require('fs');
const path = require('path');

const baseDir = 'c:\\Users\\govad\\Ecommercewebsite';

// Helper function to create directories
function mkdirRecursive(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✓ Created: ${dir}`);
  }
}

// Helper function to move files
function moveFile(src, dest) {
  try {
    if (fs.existsSync(src)) {
      // Create destination directory if needed
      const destDir = path.dirname(dest);
      mkdirRecursive(destDir);
      fs.renameSync(src, dest);
      console.log(`✓ Moved: ${src} → ${dest}`);
    } else {
      console.log(`✗ File not found: ${src}`);
    }
  } catch (err) {
    console.log(`✗ Error moving ${src}: ${err.message}`);
  }
}

// Helper function to copy files
function copyFile(src, dest) {
  try {
    if (fs.existsSync(src)) {
      const destDir = path.dirname(dest);
      mkdirRecursive(destDir);
      fs.copyFileSync(src, dest);
      console.log(`✓ Copied: ${src} → ${dest}`);
    } else {
      console.log(`✗ File not found: ${src}`);
    }
  } catch (err) {
    console.log(`✗ Error copying ${src}: ${err.message}`);
  }
}

// Change to base directory
process.chdir(baseDir);

console.log('=== STEP 1: Creating Directory Structure ===\n');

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

console.log('\n=== STEP 2: Moving Backend Files ===\n');

// Move backend files
moveFile('server.js', 'server/server.js');
moveFile('server_config_database.js', 'server/config/database.js');

// Move controllers
moveFile('server_controllers_authController.js', 'server/controllers/authController.js');
moveFile('server_controllers_cartController.js', 'server/controllers/cartController.js');
moveFile('server_controllers_orderController.js', 'server/controllers/orderController.js');
moveFile('server_controllers_productController.js', 'server/controllers/productController.js');
moveFile('server_controllers_userController.js', 'server/controllers/userController.js');

// Move middleware
moveFile('server_middleware_adminMiddleware.js', 'server/middleware/adminMiddleware.js');
moveFile('server_middleware_authMiddleware.js', 'server/middleware/authMiddleware.js');

// Move routes
moveFile('server_routes_authRoutes.js', 'server/routes/authRoutes.js');
moveFile('server_routes_cartRoutes.js', 'server/routes/cartRoutes.js');
moveFile('server_routes_orderRoutes.js', 'server/routes/orderRoutes.js');
moveFile('server_routes_productRoutes.js', 'server/routes/productRoutes.js');
moveFile('server_routes_userRoutes.js', 'server/routes/userRoutes.js');

// Move package.json
moveFile('package.json', 'server/package.json');

// Copy schema.sql
copyFile('schema.sql', 'server/schema.sql');

console.log('\n=== STEP 3: Moving Frontend Files ===\n');

// Move frontend config files
moveFile('frontend_package.json', 'frontend/package.json');
moveFile('frontend_.env', 'frontend/.env');

// Move source files
moveFile('frontend_src_App.jsx', 'frontend/src/App.jsx');
moveFile('frontend_src_main.jsx', 'frontend/src/main.jsx');
moveFile('frontend_index.css', 'frontend/src/index.css');

// Move components
moveFile('frontend_components_ProtectedRoute.jsx', 'frontend/src/components/ProtectedRoute.jsx');
moveFile('frontend_components_layout_Navbar.jsx', 'frontend/src/components/layout/Navbar.jsx');

// Move pages - admin
moveFile('frontend_pages_admin_Dashboard.jsx', 'frontend/src/pages/admin/Dashboard.jsx');

// Move pages - auth
moveFile('frontend_pages_auth_Login.jsx', 'frontend/src/pages/auth/Login.jsx');
moveFile('frontend_pages_auth_Register.jsx', 'frontend/src/pages/auth/Register.jsx');

// Move pages - products
moveFile('frontend_pages_products_ProductDetails.jsx', 'frontend/src/pages/products/ProductDetails.jsx');
moveFile('frontend_pages_products_ProductList.jsx', 'frontend/src/pages/products/ProductList.jsx');

// Move pages - cart
moveFile('frontend_pages_cart_Cart.jsx', 'frontend/src/pages/cart/Cart.jsx');
moveFile('frontend_pages_cart_Checkout.jsx', 'frontend/src/pages/cart/Checkout.jsx');

// Move pages - orders
moveFile('frontend_pages_orders_MyOrders.jsx', 'frontend/src/pages/orders/MyOrders.jsx');
moveFile('frontend_pages_orders_OrderDetails.jsx', 'frontend/src/pages/orders/OrderDetails.jsx');

// Move pages - root
moveFile('frontend_pages_Home.jsx', 'frontend/src/pages/Home.jsx');
moveFile('frontend_pages_NotFound.jsx', 'frontend/src/pages/NotFound.jsx');

// Move context files
moveFile('frontend_context_AuthContext.jsx', 'frontend/src/context/AuthContext.jsx');
moveFile('frontend_context_CartContext.jsx', 'frontend/src/context/CartContext.jsx');

// Move hooks
moveFile('frontend_hooks_useContext.js', 'frontend/src/hooks/useContext.js');

// Move services
moveFile('frontend_services_api.js', 'frontend/src/services/api.js');

// Move public files
moveFile('frontend_public_index.html', 'frontend/public/index.html');

// Move config files to root of frontend
moveFile('frontend_postcss.config.js', 'frontend/postcss.config.js');
moveFile('frontend_tailwind.config.js', 'frontend/tailwind.config.js');
moveFile('frontend_vite.config.js', 'frontend/vite.config.js');

console.log('\n=== STEP 4: Creating .env Files ===\n');

// Create server .env
const serverEnvPath = 'server/.env';
const serverEnvContent = `MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=root
MYSQL_DB=ecommerce
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
`;

if (!fs.existsSync(serverEnvPath)) {
  fs.writeFileSync(serverEnvPath, serverEnvContent);
  console.log(`✓ Created: server/.env`);
} else {
  console.log(`✓ Already exists: server/.env`);
}

// Create frontend .env
const frontendEnvPath = 'frontend/.env';
const frontendEnvContent = `VITE_API_URL=http://localhost:5000
`;

if (!fs.existsSync(frontendEnvPath)) {
  fs.writeFileSync(frontendEnvPath, frontendEnvContent);
  console.log(`✓ Created: frontend/.env`);
} else {
  console.log(`✓ Already exists: frontend/.env`);
}

console.log('\n=== STEP 5: Organization Complete ===\n');
console.log('✓ All files have been organized into their proper directories!');
console.log('\nDirectory Structure:');
console.log('server/');
console.log('  ├── server.js');
console.log('  ├── package.json');
console.log('  ├── schema.sql');
console.log('  ├── .env');
console.log('  ├── config/');
console.log('  │   └── database.js');
console.log('  ├── middleware/');
console.log('  │   ├── authMiddleware.js');
console.log('  │   └── adminMiddleware.js');
console.log('  ├── controllers/');
console.log('  │   ├── authController.js');
console.log('  │   ├── userController.js');
console.log('  │   ├── productController.js');
console.log('  │   ├── cartController.js');
console.log('  │   └── orderController.js');
console.log('  └── routes/');
console.log('      ├── authRoutes.js');
console.log('      ├── userRoutes.js');
console.log('      ├── productRoutes.js');
console.log('      ├── cartRoutes.js');
console.log('      └── orderRoutes.js');
console.log('\nfrontend/');
console.log('  ├── package.json');
console.log('  ├── .env');
console.log('  ├── vite.config.js');
console.log('  ├── tailwind.config.js');
console.log('  ├── postcss.config.js');
console.log('  ├── src/');
console.log('  │   ├── App.jsx');
console.log('  │   ├── main.jsx');
console.log('  │   ├── index.css');
console.log('  │   ├── components/');
console.log('  │   │   ├── ProtectedRoute.jsx');
console.log('  │   │   └── layout/');
console.log('  │   │       └── Navbar.jsx');
console.log('  │   ├── pages/');
console.log('  │   │   ├── Home.jsx');
console.log('  │   │   ├── NotFound.jsx');
console.log('  │   │   ├── admin/');
console.log('  │   │   │   └── Dashboard.jsx');
console.log('  │   │   ├── auth/');
console.log('  │   │   │   ├── Login.jsx');
console.log('  │   │   │   └── Register.jsx');
console.log('  │   │   ├── products/');
console.log('  │   │   │   ├── ProductList.jsx');
console.log('  │   │   │   └── ProductDetails.jsx');
console.log('  │   │   ├── cart/');
console.log('  │   │   │   ├── Cart.jsx');
console.log('  │   │   │   └── Checkout.jsx');
console.log('  │   │   └── orders/');
console.log('  │   │       ├── MyOrders.jsx');
console.log('  │   │       └── OrderDetails.jsx');
console.log('  │   ├── context/');
console.log('  │   │   ├── AuthContext.jsx');
console.log('  │   │   └── CartContext.jsx');
console.log('  │   ├── hooks/');
console.log('  │   │   └── useContext.js');
console.log('  │   └── services/');
console.log('  │       └── api.js');
console.log('  └── public/');
console.log('      └── index.html');
