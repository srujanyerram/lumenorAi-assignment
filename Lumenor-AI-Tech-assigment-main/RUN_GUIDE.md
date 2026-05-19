# 🚀 How to Run the E-Commerce Application

This guide provides step-by-step instructions to run the complete e-commerce application.

---

## 📋 Prerequisites

Before starting, ensure you have:

- ✅ **Node.js v16+** - Download from https://nodejs.org/
- ✅ **MySQL Server** - Download from https://dev.mysql.com/downloads/mysql/
- ✅ **npm** - Comes with Node.js
- ✅ Command Line (cmd.exe or PowerShell on Windows)

---

## 🎯 Setup Instructions

### Method 1: Automatic Setup (Recommended)

#### For Windows Command Prompt:

1. **Open Command Prompt**
   - Press `Win + R`
   - Type `cmd`
   - Press Enter

2. **Navigate to project**
   ```batch
   cd c:\Users\govad\Ecommercewebsite
   ```

3. **Run the batch script**
   ```batch
   organize_files.bat
   ```

4. **Follow on-screen instructions**

---

#### For Windows PowerShell:

1. **Open PowerShell as Administrator**
   - Press `Win + R`
   - Type `powershell`
   - Press Enter

2. **Navigate to project**
   ```powershell
   cd c:\Users\govad\Ecommercewebsite
   ```

3. **Run setup script**
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
   .\setup.ps1
   ```

---

### Method 2: Manual Setup

#### Step 1: Create Folder Structure

```batch
mkdir server\config
mkdir server\controllers  
mkdir server\middleware
mkdir server\routes

mkdir frontend\src\components\layout
mkdir frontend\src\pages\auth
mkdir frontend\src\pages\products
mkdir frontend\src\pages\cart
mkdir frontend\src\pages\orders
mkdir frontend\src\pages\admin
mkdir frontend\src\context
mkdir frontend\src\hooks
mkdir frontend\src\services
mkdir frontend\public
```

#### Step 2: Move Files

Run the `organize_files.bat` script to move all files to correct locations.

#### Step 3: Create Environment Files

**For server** - Create `server\.env`:
```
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
```

**For frontend** - Create `frontend\.env`:
```
VITE_API_URL=http://localhost:5000/api
```

#### Step 4: Setup Database

**Option A - MySQL Command Line:**
```batch
mysql -u root -p < schema.sql
```

**Option B - MySQL Workbench:**
1. Open MySQL Workbench
2. File → Open SQL Script
3. Select `schema.sql`
4. Click Execute

#### Step 5: Install Dependencies

**Backend:**
```batch
cd server
npm install
```

**Frontend:**
```batch
cd frontend
npm install
```

---

## ▶️ Running the Application

### Step 1: Start Backend Server

Open a new Command Prompt window:

```batch
cd c:\Users\govad\Ecommercewebsite\server
npm run dev
```

**Expected output:**
```
✓ Server running on http://localhost:5000
✓ API available at http://localhost:5000/api
✓ Environment: development
```

### Step 2: Start Frontend Server

Open another Command Prompt window:

```batch
cd c:\Users\govad\Ecommercewebsite\frontend
npm run dev
```

**Expected output:**
```
VITE v4.4.x ready in xxx ms

➜  Local:   http://localhost:5173/
```

### Step 3: Access the Application

Open your web browser and go to:

**Frontend:** http://localhost:5173

---

## 🧪 Testing the Application

### 1. Test Home Page
- Navigate to http://localhost:5173
- You should see the homepage with hero section

### 2. Test User Registration
- Click on "Register"
- Fill in: Name, Email, Phone, Password
- Click "Register"
- Should see success message

### 3. Test User Login
- Go to http://localhost:5173/login
- Use your registered credentials
- Click "Login"
- Should be redirected to home page

### 4. Test Product Browsing
- Click "Products" in navbar
- Should see product list
- Can search and filter by category

### 5. Test Shopping Cart
- Click on any product to view details
- Enter quantity and click "Add to Cart"
- Should see toast notification
- Go to /cart to view cart items

### 6. Test Checkout
- Go to /cart
- Click "Proceed to Checkout"
- Enter shipping address
- Click "Place Order"
- Should be redirected to order details

### 7. Test My Orders
- Click "Orders" in navbar
- Should see your order history

### 8. Test Admin Dashboard
- Go to http://localhost:5173/login
- Check "Login as Admin"
- Email: admin@ecommerce.com
- Password: admin123
- Click "Login"
- Should be redirected to /admin/dashboard

---

## 🔧 Common Issues & Solutions

### Issue: "npm not found"
**Solution:**
- Ensure Node.js is installed
- Check PATH environment variable includes Node.js bin directory
- Restart command prompt after installing Node.js

### Issue: "MySQL connection failed"
**Solution:**
- Ensure MySQL server is running
- Check MySQL credentials in server/.env
- Verify database exists: `SHOW DATABASES;`
- Check DB_NAME is `ecommerce_db`

### Issue: "Port 5000 already in use"
**Solution:**
- Change PORT in server/.env
- Or find and stop the process using port 5000

### Issue: "Frontend can't connect to backend"
**Solution:**
- Ensure backend is running on port 5000
- Check VITE_API_URL in frontend/.env
- Verify backend responses: http://localhost:5000/api/health

### Issue: "Cannot find module..."
**Solution:**
- Run `npm install` again in the affected directory
- Delete node_modules folder and package-lock.json
- Run `npm install` fresh

### Issue: "EACCES: permission denied"
**Solution:**
- On Windows, this is rare
- Try running Command Prompt as Administrator
- Or change file permissions

---

## 📁 Final Directory Structure

After setup, your structure should look like:

```
ecommerce-website/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── node_modules/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env
│
├── server/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── node_modules/
│   ├── package.json
│   ├── server.js
│   └── .env
│
├── schema.sql
├── README.md
└── [documentation files]
```

---

## 🌐 API Endpoints

Test these endpoints using Postman or curl:

### Health Check
```
GET http://localhost:5000/api/health
```

### User Registration
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210"
}
```

### User Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Products
```
GET http://localhost:5000/api/products?limit=10
```

### Get Categories
```
GET http://localhost:5000/api/products/categories
```

---

## 📚 Features to Test

- [ ] User Registration
- [ ] User Login
- [ ] User Logout
- [ ] Admin Login
- [ ] Browse Products
- [ ] Search Products
- [ ] Filter by Category
- [ ] View Product Details
- [ ] Add to Cart
- [ ] View Cart
- [ ] Update Cart Quantity
- [ ] Remove from Cart
- [ ] Checkout
- [ ] Place Order
- [ ] View Order History
- [ ] View Order Details
- [ ] Admin Dashboard
- [ ] View All Orders
- [ ] Update Order Status
- [ ] View All Users
- [ ] Responsive Design
- [ ] Toast Notifications
- [ ] Protected Routes

---

## 💾 Useful Commands

### Backend
```batch
cd server
npm run dev              # Start development
npm start               # Start production
npm install             # Install dependencies
```

### Frontend
```batch
cd frontend
npm run dev             # Start development
npm run build           # Create production build
npm run preview         # Preview production
npm install             # Install dependencies
```

### Database
```batch
# Access MySQL
mysql -u root -p

# Inside MySQL:
SHOW DATABASES;
USE ecommerce_db;
SHOW TABLES;
SELECT * FROM users LIMIT 5;
```

---

## 🚀 Deployment

### Build Frontend
```batch
cd frontend
npm run build
```
This creates a `dist` folder ready to deploy to Vercel, Netlify, or any static host.

### Deploy Backend
You can deploy the `server` folder to:
- Heroku
- Railway
- Replit
- Digital Ocean
- AWS
- Any Node.js hosting

---

## 📞 Support

If you encounter issues:

1. Check the error message carefully
2. Verify all prerequisites are installed
3. Check if ports 5000 and 5173 are available
4. Check if MySQL is running
5. Check .env files have correct values
6. Clear node_modules and reinstall
7. Check browser console for frontend errors (F12)

---

## ✅ Checklist Before Deployment

- [ ] All files organized properly
- [ ] .env files created with correct values
- [ ] Database imported successfully
- [ ] npm install successful in both directories
- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can navigate to http://localhost:5173
- [ ] Can create user account
- [ ] Can login
- [ ] Can browse products
- [ ] Can add to cart
- [ ] Can place order
- [ ] Can view orders
- [ ] Admin login works
- [ ] Admin dashboard loads

---

**🎉 You're ready to go! Happy coding!**
