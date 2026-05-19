# Full Stack E-Commerce Website

A production-ready full-stack e-commerce application built with React, Node.js, Express, and MySQL.

## 📋 Project Structure

```
ecommerce-website/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── context/         # Context API
│   │   ├── services/        # API calls
│   │   ├── utils/           # Utility functions
│   │   ├── constants/       # Constants
│   │   └── App.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                   # Express backend
│   ├── config/              # Configuration files
│   ├── controllers/         # Business logic
│   ├── middleware/          # Custom middleware
│   ├── models/              # Database models
│   ├── routes/              # API routes
│   ├── services/            # Service layer
│   ├── validators/          # Input validation
│   ├── utils/               # Utility functions
│   ├── package.json
│   └── server.js            # Entry point
│
├── database/                # Database schema
│   └── schema.sql           # MySQL schema
│
├── .env.example             # Environment variables template
├── .gitignore
└── README.md
```

## 🛠 Tech Stack

### Frontend
- React 18.2
- Vite 4.4
- Tailwind CSS 3.3
- React Router DOM 6
- Axios
- React Toastify
- Context API

### Backend
- Node.js
- Express 4.18
- MySQL2
- JWT (jsonwebtoken)
- bcryptjs
- Supabase
- CORS

### Database
- MySQL (Primary)
- Supabase (Backup + Storage)

## ⚙️ Prerequisites

- Node.js (v16+)
- npm or yarn
- MySQL (v5.7+)
- Supabase account
- Git

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone <repository-url>
cd ecommerce-website
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create `.env` file in `server/`:
```env
PORT=5000
NODE_ENV=development

# MySQL Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ecommerce_db

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d

# Supabase Configuration
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
SUPABASE_BUCKET=your_bucket_name
```

Create MySQL database:
```bash
mysql -u root -p
CREATE DATABASE ecommerce_db;
USE ecommerce_db;
```

Import schema:
```bash
mysql -u root -p ecommerce_db < ../database/schema.sql
```

Start backend:
```bash
npm run dev
```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

Create `.env` file in `frontend/`:
```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm run dev
```

Access at: `http://localhost:5173`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `GET /api/categories` - Get all categories

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add to cart
- `PUT /api/cart/:itemId` - Update cart item
- `DELETE /api/cart/:itemId` - Remove from cart
- `DELETE /api/cart` - Clear cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `GET /api/orders/admin/all-orders` - Get all orders (Admin)
- `PUT /api/orders/:id/status` - Update order status (Admin)

### Admin Users
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get user details

## 🔐 Authentication

### User Authentication
- JWT-based authentication
- bcrypt password hashing
- Secure token storage in localStorage
- Protected routes for authenticated users

### Admin Authentication
- Separate admin login
- Role-based access control
- Admin middleware for protected admin routes

## 📦 Features

### User Features
✅ User registration and login
✅ Profile management
✅ Product browsing with search and filters
✅ Add to cart (protected route)
✅ Cart management
✅ Checkout process
✅ Order placement
✅ View order history
✅ Wishlist (optional)
✅ Product reviews (optional)

### Admin Features
✅ Admin dashboard
✅ Product management (CRUD)
✅ Category management
✅ Order management
✅ User management
✅ Order status updates
✅ Analytics (optional)

### UI Features
✅ Responsive design (mobile, tablet, desktop)
✅ Modern and clean UI
✅ Loading states and skeletons
✅ Toast notifications
✅ Error handling
✅ Empty states
✅ Dark mode (optional)

## 🔒 Protected Routes

### User Protected Routes
- `/cart` - Shopping cart
- `/checkout` - Checkout page
- `/my-orders` - User orders
- `/profile` - User profile

### Admin Protected Routes
- `/admin/dashboard` - Admin dashboard
- `/admin/products` - Product management
- `/admin/orders` - Order management
- `/admin/users` - User management

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(100),
  pincode VARCHAR(10),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Products Table
```sql
CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  category_id INT NOT NULL,
  image_url VARCHAR(500),
  rating DECIMAL(3, 2) DEFAULT 0,
  stock INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
```

### Orders Table
```sql
CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  total_amount DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  shipping_address TEXT NOT NULL,
  payment_method VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

See `database/schema.sql` for complete schema.

## 🚢 Deployment

### Frontend Deployment (Vercel)
```bash
cd frontend
npm run build
```
Deploy the `dist` folder to Vercel.

### Backend Deployment (Heroku/Railway)
```bash
cd server
npm run build
```
Deploy using your hosting platform's CLI.

### Database
Use managed MySQL hosting or Supabase.

## 📝 Environment Variables

Create `.env` files in both `server/` and `frontend/` directories.

**Backend (.env)**:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=ecommerce_db
JWT_SECRET=your_secret
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_KEY=xxxxx
```

**Frontend (.env)**:
```
VITE_API_URL=http://localhost:5000/api
```

## 🧪 Testing

```bash
# Backend tests
cd server
npm test

# Frontend tests
cd ../frontend
npm test
```

## 📄 License

ISC

## 👨‍💻 Author

Full Stack E-Commerce Development Team

## 🤝 Contributing

Contributions are welcome! Please create a pull request with your changes.

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

**Happy Coding! 🎉**
