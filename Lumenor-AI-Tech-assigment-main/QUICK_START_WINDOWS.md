# Quick Start Guide for Windows

## Prerequisites
- Node.js installed (v16 or higher)
- MySQL installed and running
- Git (optional)

## Step 1: Open Command Prompt

Press `Win + R` and type `cmd`, then press Enter.

## Step 2: Navigate to Project Directory

```batch
cd c:\Users\govad\Ecommercewebsite
```

## Step 3: Organize Files

Run the file organization script:

```batch
organize_files.bat
```

This will automatically create all necessary folders and move files to their proper locations.

## Step 4: Create Environment Files

### For Backend (server/.env):

Create a file `server\.env` with this content:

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

### For Frontend (frontend/.env):

Create a file `frontend\.env` with this content:

```
VITE_API_URL=http://localhost:5000/api
```

## Step 5: Setup Database

### Option A: Using MySQL Command Line

```batch
mysql -u root -p < schema.sql
```

When prompted for password, enter your MySQL password (default is usually 'root').

### Option B: Using MySQL Workbench

1. Open MySQL Workbench
2. Create a new connection (or use existing)
3. Open File → Open SQL Script
4. Select `c:\Users\govad\Ecommercewebsite\schema.sql`
5. Click Execute

## Step 6: Install Dependencies

### Backend:
```batch
cd server
npm install
```

### Frontend:
```batch
cd ..\frontend
npm install
cd ..
```

## Step 7: Start Development Servers

### Terminal 1 - Backend:
```batch
cd server
npm run dev
```

You should see: `✓ Server running on http://localhost:5000`

### Terminal 2 - Frontend:
```batch
cd frontend
npm run dev
```

You should see: `VITE v4.4.x ready in XXX ms`

## Step 8: Access the Application

Open your browser and go to:

**Frontend**: http://localhost:5173
**Backend API**: http://localhost:5000/api
**API Health Check**: http://localhost:5000/api/health

## Test Accounts

### Admin Account:
- Email: admin@ecommerce.com
- Password: admin123

### Test User:
Create a new account via the registration page at `/register`

---

## Troubleshooting

### Issue: "npm: command not found"
**Solution**: Install Node.js from https://nodejs.org/

### Issue: "MySQL connection failed"
**Solution**: 
- Ensure MySQL is running
- Check your MySQL credentials in server/.env
- Verify database name is `ecommerce_db`

### Issue: Frontend not connecting to backend
**Solution**:
- Check if backend is running on port 5000
- Verify `VITE_API_URL` in frontend/.env is `http://localhost:5000/api`
- Check browser console for errors (F12)

### Issue: "Port 5000 already in use"
**Solution**: 
- Change PORT in server/.env to 5001 or another available port
- Or stop the process using port 5000

### Issue: "Port 5173 already in use"
**Solution**:
- Vite will automatically try the next port (5174)
- Or stop other Vite processes

---

## Features to Test

1. **User Registration**: Go to /register and create account
2. **User Login**: Use /login with your credentials
3. **Browse Products**: View /products
4. **Add to Cart**: Go to product details and click "Add to Cart"
5. **Checkout**: Go to /cart and proceed to /checkout
6. **View Orders**: Go to /my-orders
7. **Admin Panel**: Login as admin and visit /admin/dashboard

---

## File Structure

After running `organize_files.bat`, your structure should be:

```
ecommerce-website/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── .env
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── package.json
│   ├── server.js
│   └── .env
├── schema.sql
├── README.md
└── [documentation files]
```

---

## Next Steps

1. ✅ Organize files
2. ✅ Create .env files
3. ✅ Install dependencies
4. ✅ Setup database
5. ✅ Start servers
6. → Test all features
7. → Deploy (optional)

---

## Useful Commands

### Backend
```batch
cd server
npm run dev              # Start development server
npm start               # Start production server
```

### Frontend
```batch
cd frontend
npm run dev             # Start development server
npm run build           # Create production build
npm run preview         # Preview production build
```

### Database
```batch
# Connect to MySQL
mysql -u root -p

# Show databases
SHOW DATABASES;

# Use ecommerce database
USE ecommerce_db;

# Show tables
SHOW TABLES;
```

---

**Ready to code! Happy developing! 🚀**
