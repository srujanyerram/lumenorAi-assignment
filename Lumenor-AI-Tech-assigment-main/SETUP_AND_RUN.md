# E-Commerce Application - Quick Setup & Run Guide

## STEP 1: Run File Organization

Open Command Prompt (CMD) in `C:\Users\govad\Ecommercewebsite` and run:

```bash
node organize.js
```

This will:
- Create proper directory structure
- Move all files to correct locations
- Create .env files with configuration

## STEP 2: Install Backend Dependencies

```bash
cd server
npm install
```

## STEP 3: Set Up MySQL Database

Make sure MySQL is running, then import the schema:

```bash
mysql -u root -p < schema.sql
```

When prompted, enter your MySQL password (default: `root`)

## STEP 4: Start Backend Server

In the `server` folder, run:

```bash
npm run dev
```

You should see: ✅ Server running on http://localhost:5000

## STEP 5: Start Frontend Server (NEW TERMINAL/CMD)

```bash
cd frontend
npm install
npm run dev
```

You should see: ✅ Local: http://localhost:5173

## STEP 6: Access Application

Open browser and go to:
→ **http://localhost:5173**

## Test Credentials

**Admin Login:**
- Email: `admin@ecommerce.com`
- Password: `admin123`

**Regular User:**
- Email: `user@example.com`
- Password: `user123`

Or register a new account!

---

## Troubleshooting

**MySQL Connection Error:**
- Make sure MySQL is running
- Check DB credentials in `server/.env`
- Default: host=localhost, user=root, password=root

**Port Already in Use:**
- Backend: Change PORT in `server/.env`
- Frontend: Change dev port in `frontend/vite.config.js`

**npm install fails:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

**Node modules not found:**
- Make sure you ran `npm install` in both `server/` and `frontend/` directories

---

✅ Application is now ready to use!
