import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';

import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.resolve(__dirname, '..', 'db.json');

// Initialize database if it doesn't exist
function initDb() {
  if (fs.existsSync(dbPath)) {
    try {
      const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
      // Ensure all required tables exist
      if (data.users && data.admins && data.categories && data.products) {
        return data;
      }
    } catch (e) {
      console.error('Error reading db.json, recreating...', e);
    }
  }

  // Pre-seed database
  const salt = bcrypt.genSaltSync(10);
  const data = {
    users: [
      {
        id: 1,
        email: 'user@example.com',
        password: bcrypt.hashSync('user123', salt),
        name: 'Regular User',
        phone: '1234567890',
        address: '123 Main St',
        city: 'Metropolis',
        state: 'NY',
        pincode: '10001',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ],
    admins: [
      {
        id: 1,
        email: 'admin@ecommerce.com',
        password: bcrypt.hashSync('admin123', salt),
        name: 'Admin User',
        role: 'admin',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ],
    categories: [
      { id: 1, name: 'Electronics', description: 'Electronic devices and gadgets' },
      { id: 2, name: 'Fashion', description: 'Clothing and accessories' },
      { id: 3, name: 'Home & Garden', description: 'Home decor and garden supplies' },
      { id: 4, name: 'Sports', description: 'Sports and outdoor equipment' },
      { id: 5, name: 'Books', description: 'Books and educational materials' }
    ],
    products: [
      {
        id: 1,
        name: 'Ultra Wireless Headphones',
        description: 'Premium active noise cancelling over-ear headphones with 40-hour battery life.',
        price: 199.99,
        category_id: 1,
        image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
        rating: 4.8,
        stock: 50,
        featured: 1,
        created_at: new Date().toISOString()
      },
      {
        id: 2,
        name: 'Sleek Smartwatch V2',
        description: 'Track your health, receive notifications, and look stylish with our next-gen smartwatch.',
        price: 249.99,
        category_id: 1,
        image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60',
        rating: 4.5,
        stock: 35,
        featured: 1,
        created_at: new Date().toISOString()
      },
      {
        id: 3,
        name: 'Classic Leather Boots',
        description: 'Handcrafted durable full-grain leather boots designed for extreme comfort and style.',
        price: 149.50,
        category_id: 2,
        image_url: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500&auto=format&fit=crop&q=60',
        rating: 4.6,
        stock: 20,
        featured: 0,
        created_at: new Date().toISOString()
      },
      {
        id: 4,
        name: 'Ergonomic Office Chair',
        description: 'High-back desk chair with fully adjustable armrests, lumbar support, and breathable mesh.',
        price: 289.00,
        category_id: 3,
        image_url: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=500&auto=format&fit=crop&q=60',
        rating: 4.7,
        stock: 15,
        featured: 1,
        created_at: new Date().toISOString()
      },
      {
        id: 5,
        name: 'Elite Training Running Shoes',
        description: 'Lightweight responsive running sneakers built for peak physical performance.',
        price: 120.00,
        category_id: 4,
        image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60',
        rating: 4.9,
        stock: 40,
        featured: 0,
        created_at: new Date().toISOString()
      },
      {
        id: 6,
        name: 'Gourmet Drip Coffee Maker',
        description: 'Programmable 12-cup coffee brewer with temperature control and strength selector.',
        price: 89.99,
        category_id: 3,
        image_url: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0c6b?w=500&auto=format&fit=crop&q=60',
        rating: 4.4,
        stock: 25,
        featured: 0,
        created_at: new Date().toISOString()
      },
      {
        id: 7,
        name: 'Pro ANC Wireless Earbuds',
        description: 'Elite compact earbuds featuring Hybrid Active Noise Cancellation, waterproof rating, and 28 hours playtime.',
        price: 129.99,
        category_id: 1,
        image_url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=60',
        rating: 4.7,
        stock: 45,
        featured: 1,
        created_at: new Date().toISOString()
      },
      {
        id: 8,
        name: '4K Ultra Curved Gaming Monitor',
        description: 'Ultra-wide 34-inch curved immersive panel featuring 144Hz refresh rate, HDR400, and crystal-clear color fidelity.',
        price: 499.00,
        category_id: 1,
        image_url: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&auto=format&fit=crop&q=60',
        rating: 4.9,
        stock: 12,
        featured: 1,
        created_at: new Date().toISOString()
      },
      {
        id: 9,
        name: 'Italian Calfskin Leather Wallet',
        description: 'Slim bifold pocket companion handcrafted in Milan from hand-stained luxury full-grain calfskin leather.',
        price: 65.00,
        category_id: 2,
        image_url: 'https://images.unsplash.com/photo-1627123424538-76afeafb59b4?w=500&auto=format&fit=crop&q=60',
        rating: 4.8,
        stock: 30,
        featured: 0,
        created_at: new Date().toISOString()
      },
      {
        id: 10,
        name: 'Minimalist Walnut Standing Desk',
        description: 'Dual-motor heights workspace adjusting smoothly from sitting to standing, finished with natural solid black walnut top.',
        price: 399.00,
        category_id: 3,
        image_url: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=500&auto=format&fit=crop&q=60',
        rating: 4.6,
        stock: 8,
        featured: 1,
        created_at: new Date().toISOString()
      },
      {
        id: 11,
        name: 'Pro Carbon Fiber Trail Bicycle',
        description: 'Super-lightweight mountain trail bike engineered with responsive carbon composite structures and dual suspension control.',
        price: 1200.00,
        category_id: 4,
        image_url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=500&auto=format&fit=crop&q=60',
        rating: 4.9,
        stock: 5,
        featured: 1,
        created_at: new Date().toISOString()
      },
      {
        id: 12,
        name: 'Gilded Golden Tea Set',
        description: 'Elite bone china porcelain teapot matching 4 gold-rimmed cups, designed for premium sensory coffee and tea gatherings.',
        price: 180.00,
        category_id: 3,
        image_url: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=60',
        rating: 4.8,
        stock: 15,
        featured: 0,
        created_at: new Date().toISOString()
      }
    ],
    cart_items: [],
    orders: [],
    order_items: [],
    reviews: []
  };

  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
  return data;
}

const db = initDb();

function saveDb() {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

// Custom mock pool implementing mysql2 interfaces
const pool = {
  getConnection: async () => {
    return {
      query: async (sql, params = []) => {
        return pool.query(sql, params);
      },
      release: () => {},
      beginTransaction: async () => {},
      commit: async () => {},
      rollback: async () => {}
    };
  },
  query: async (sql, params = []) => {
    try {
      // 1. SELECT * FROM users WHERE email = ?
      if (sql.includes('SELECT * FROM users WHERE email =')) {
        const email = params[0];
        const matches = db.users.filter(u => u.email === email);
        return [matches, []];
      }

      // 2. INSERT INTO users (email, password, name, phone) VALUES (?, ?, ?, ?)
      if (sql.includes('INSERT INTO users')) {
        const [email, password, name, phone] = params;
        const id = db.users.length > 0 ? Math.max(...db.users.map(u => u.id)) + 1 : 1;
        const newUser = {
          id,
          email,
          password,
          name,
          phone,
          address: '',
          city: '',
          state: '',
          pincode: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        db.users.push(newUser);
        saveDb();
        return [{ insertId: id, affectedRows: 1 }, []];
      }

      // 3. SELECT * FROM admins WHERE email = ?
      if (sql.includes('SELECT * FROM admins WHERE email =')) {
        const email = params[0];
        const matches = db.admins.filter(a => a.email === email);
        return [matches, []];
      }

      // 4. COUNT products queries
      if (sql.includes('SELECT COUNT(*) as total FROM products') || sql.includes('SELECT COUNT(*) as count FROM products')) {
        return [[{ total: db.products.length, count: db.products.length }], []];
      }

      // 5. SELECT * FROM products WHERE 1=1
      if (sql.includes('SELECT * FROM products WHERE 1=1')) {
        let matches = [...db.products];
        let paramIdx = 0;
        
        if (sql.includes('category_id = ?')) {
          const categoryId = parseInt(params[paramIdx++]);
          matches = matches.filter(p => p.category_id === categoryId);
        }
        if (sql.includes('name LIKE ? OR description LIKE ?')) {
          const searchStr = params[paramIdx++].replace(/%/g, '').toLowerCase();
          paramIdx++; // skip duplicate search param
          matches = matches.filter(p => p.name.toLowerCase().includes(searchStr) || p.description.toLowerCase().includes(searchStr));
        }
        
        let limit = 12;
        let offset = 0;
        if (sql.includes('LIMIT ? OFFSET ?')) {
          limit = parseInt(params[paramIdx++]);
          offset = parseInt(params[paramIdx++]);
        }
        
        const paginatedMatches = matches.slice(offset, offset + limit);
        return [paginatedMatches, []];
      }

      // 6. SELECT * FROM products WHERE id = ?
      if (sql.includes('SELECT * FROM products WHERE id =')) {
        const id = parseInt(params[0]);
        const matches = db.products.filter(p => p.id === id);
        return [matches, []];
      }

      // 7. INSERT INTO products (name, description, price, category_id, image_url, stock) VALUES (?, ?, ?, ?, ?, ?)
      if (sql.includes('INSERT INTO products')) {
        const [name, description, price, category_id, image_url, stock] = params;
        const id = db.products.length > 0 ? Math.max(...db.products.map(p => p.id)) + 1 : 1;
        const newProduct = {
          id,
          name,
          description,
          price: parseFloat(price),
          category_id: parseInt(category_id),
          image_url: image_url || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
          rating: 0.0,
          stock: parseInt(stock || 0),
          featured: 0,
          created_at: new Date().toISOString()
        };
        db.products.push(newProduct);
        saveDb();
        return [{ insertId: id, affectedRows: 1 }, []];
      }

      // 8. UPDATE products SET ... WHERE id = ?
      if (sql.includes('UPDATE products SET')) {
        const id = parseInt(params[params.length - 1]);
        const pIdx = db.products.findIndex(p => p.id === id);
        if (pIdx !== -1) {
          const setPart = sql.split('SET')[1].split('WHERE')[0];
          const setFields = setPart.split(',').map(s => s.trim().split(' =')[0]);
          setFields.forEach((field, index) => {
            let val = params[index];
            if (field === 'price') val = parseFloat(val);
            if (field === 'stock' || field === 'category_id') val = parseInt(val);
            db.products[pIdx][field] = val;
          });
          saveDb();
          return [{ affectedRows: 1 }, []];
        }
        return [{ affectedRows: 0 }, []];
      }

      // 9. DELETE FROM products WHERE id = ?
      if (sql.includes('DELETE FROM products WHERE id =')) {
        const id = parseInt(params[0]);
        const initialLength = db.products.length;
        db.products = db.products.filter(p => p.id !== id);
        saveDb();
        return [{ affectedRows: initialLength - db.products.length }, []];
      }

      // 10. SELECT * FROM categories
      if (sql.includes('SELECT * FROM categories')) {
        return [db.categories, []];
      }

      // 11. SELECT COUNT users queries
      if (sql.includes('SELECT COUNT(*) as total FROM users') || sql.includes('SELECT COUNT(*) as count FROM users')) {
        return [[{ total: db.users.length, count: db.users.length }], []];
      }

      // 12. SELECT id, email, name, phone, address, city, state, created_at FROM users WHERE 1=1
      if (sql.includes('SELECT id, email, name, phone, address, city, state, created_at FROM users WHERE 1=1') || sql.includes('SELECT id, email, name, phone, address, city, state, created_at FROM users')) {
        let matches = db.users.map(({ password, ...u }) => u);
        if (sql.includes('name LIKE ? OR email LIKE ?')) {
          const searchStr = params[0].replace(/%/g, '').toLowerCase();
          matches = matches.filter(u => u.name.toLowerCase().includes(searchStr) || u.email.toLowerCase().includes(searchStr));
        }
        return [matches, []];
      }

      // 13. SELECT id, email, name, phone, address, city, state, created_at FROM users WHERE id = ? or SELECT * FROM users WHERE id = ?
      if (sql.includes('FROM users WHERE id =')) {
        const id = parseInt(params[0]);
        const matches = db.users.filter(u => u.id === id);
        return [matches, []];
      }

      // 14. UPDATE users SET ... WHERE id = ?
      if (sql.includes('UPDATE users SET')) {
        const id = parseInt(params[params.length - 1]);
        const uIdx = db.users.findIndex(u => u.id === id);
        if (uIdx !== -1) {
          const setPart = sql.split('SET')[1].split('WHERE')[0];
          const setFields = setPart.split(',').map(s => s.trim().split(' =')[0]);
          setFields.forEach((field, index) => {
            db.users[uIdx][field] = params[index];
          });
          saveDb();
          return [{ affectedRows: 1 }, []];
        }
        return [{ affectedRows: 0 }, []];
      }

      // 15. DELETE FROM users WHERE id = ?
      if (sql.includes('DELETE FROM users WHERE id =')) {
        const id = parseInt(params[0]);
        db.users = db.users.filter(u => u.id !== id);
        saveDb();
        return [{ affectedRows: 1 }, []];
      }

      // 16. JOIN cart_items ci JOIN products p
      if (sql.includes('FROM cart_items ci') && sql.includes('JOIN products p')) {
        const userId = parseInt(params[0]);
        const items = db.cart_items.filter(c => c.user_id === userId);
        const joined = items.map(ci => {
          const p = db.products.find(prod => prod.id === ci.product_id) || {};
          return {
            id: ci.id,
            user_id: ci.user_id,
            product_id: ci.product_id,
            quantity: ci.quantity,
            name: p.name || 'Unknown Product',
            price: p.price || 0.00,
            image_url: p.image_url || '',
            stock: p.stock || 0
          };
        });
        return [joined, []];
      }

      // 17. SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?
      if (sql.includes('SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?')) {
        const [userId, productId] = params.map(p => parseInt(p));
        const matches = db.cart_items.filter(c => c.user_id === userId && c.product_id === productId);
        return [matches, []];
      }

      // 18. UPDATE cart_items SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?
      if (sql.includes('UPDATE cart_items SET quantity = quantity +')) {
        const [quantity, userId, productId] = params.map(p => parseInt(p));
        const item = db.cart_items.find(c => c.user_id === userId && c.product_id === productId);
        if (item) {
          item.quantity += quantity;
          saveDb();
          return [{ affectedRows: 1 }, []];
        }
        return [{ affectedRows: 0 }, []];
      }

      // 19. INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)
      if (sql.includes('INSERT INTO cart_items')) {
        const [userId, productId, quantity] = params.map(p => parseInt(p));
        const id = db.cart_items.length > 0 ? Math.max(...db.cart_items.map(c => c.id)) + 1 : 1;
        const newItem = {
          id,
          user_id: userId,
          product_id: productId,
          quantity
        };
        db.cart_items.push(newItem);
        saveDb();
        return [{ insertId: id, affectedRows: 1 }, []];
      }

      // 20. SELECT * FROM cart_items WHERE id = ? AND user_id = ?
      if (sql.includes('SELECT * FROM cart_items WHERE id = ? AND user_id = ?')) {
        const [id, userId] = params.map(p => parseInt(p));
        const matches = db.cart_items.filter(c => c.id === id && c.user_id === userId);
        return [matches, []];
      }

      // 21. SELECT stock FROM products WHERE id = ?
      if (sql.includes('SELECT stock FROM products WHERE id =')) {
        const id = parseInt(params[0]);
        const p = db.products.find(prod => prod.id === id);
        return [[{ stock: p ? p.stock : 0 }], []];
      }

      // 22. UPDATE cart_items SET quantity = ? WHERE id = ?
      if (sql.includes('UPDATE cart_items SET quantity = ? WHERE id =')) {
        const [quantity, id] = params.map(p => parseInt(p));
        const item = db.cart_items.find(c => c.id === id);
        if (item) {
          item.quantity = quantity;
          saveDb();
          return [{ affectedRows: 1 }, []];
        }
        return [{ affectedRows: 0 }, []];
      }

      // 23. DELETE FROM cart_items WHERE id = ?
      if (sql.includes('DELETE FROM cart_items WHERE id =')) {
        const id = parseInt(params[0]);
        db.cart_items = db.cart_items.filter(c => c.id !== id);
        saveDb();
        return [{ affectedRows: 1 }, []];
      }

      // 24. DELETE FROM cart_items WHERE user_id = ?
      if (sql.includes('DELETE FROM cart_items WHERE user_id =')) {
        const userId = parseInt(params[0]);
        db.cart_items = db.cart_items.filter(c => c.user_id !== userId);
        saveDb();
        return [{ affectedRows: 1 }, []];
      }

      // 25. INSERT INTO orders (user_id, total_amount, shipping_address, payment_method, status) VALUES (?, ?, ?, ?, ?)
      if (sql.includes('INSERT INTO orders')) {
        const [userId, total_amount, shipping_address, payment_method, status] = params;
        const id = db.orders.length > 0 ? Math.max(...db.orders.map(o => o.id)) + 1 : 1;
        const newOrder = {
          id,
          user_id: parseInt(userId),
          total_amount: parseFloat(total_amount),
          shipping_address,
          payment_method: payment_method || 'cod',
          status: status || 'pending',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        db.orders.push(newOrder);
        saveDb();
        return [{ insertId: id, affectedRows: 1 }, []];
      }

      // 26. INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)
      if (sql.includes('INSERT INTO order_items')) {
        const [orderId, productId, quantity, price] = params;
        const id = db.order_items.length > 0 ? Math.max(...db.order_items.map(oi => oi.id)) + 1 : 1;
        const newItem = {
          id,
          order_id: parseInt(orderId),
          product_id: parseInt(productId),
          quantity: parseInt(quantity),
          price: parseFloat(price)
        };
        db.order_items.push(newItem);
        
        // Reduce product stock accordingly!
        const prod = db.products.find(p => p.id === parseInt(productId));
        if (prod) {
          prod.stock = Math.max(0, prod.stock - parseInt(quantity));
        }
        
        saveDb();
        return [{ insertId: id, affectedRows: 1 }, []];
      }

      // 27. SELECT FROM orders WHERE user_id = ? ORDER BY...
      if (sql.includes('SELECT * FROM orders WHERE user_id =')) {
        const userId = parseInt(params[0]);
        let limit = 10;
        let offset = 0;
        if (params.length > 1) limit = parseInt(params[1]);
        if (params.length > 2) offset = parseInt(params[2]);
        
        const userOrders = db.orders
          .filter(o => o.user_id === userId)
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        const paginated = userOrders.slice(offset, offset + limit);
        return [paginated, []];
      }

      // 28. FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 5
      if (sql.includes('FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 5')) {
        const userId = parseInt(params[0]);
        const userOrders = db.orders
          .filter(o => o.user_id === userId)
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
          .slice(0, 5)
          .map(({ id, total_amount, status, created_at }) => ({ id, total_amount, status, created_at }));
        return [userOrders, []];
      }

      // 29. JOIN order_items oi JOIN products p
      if (sql.includes('FROM order_items oi') && sql.includes('JOIN products p')) {
        const orderId = parseInt(params[0]);
        const items = db.order_items.filter(oi => oi.order_id === orderId);
        const joined = items.map(oi => {
          const p = db.products.find(prod => prod.id === oi.product_id) || {};
          return {
            id: oi.id,
            order_id: oi.order_id,
            product_id: oi.product_id,
            quantity: oi.quantity,
            price: oi.price,
            name: p.name || 'Unknown Product',
            image_url: p.image_url || ''
          };
        });
        return [joined, []];
      }

      // 30. SELECT * FROM orders WHERE id = ? AND user_id = ?
      if (sql.includes('SELECT * FROM orders WHERE id = ? AND user_id = ?')) {
        const [orderId, userId] = params.map(p => parseInt(p));
        const matches = db.orders.filter(o => o.id === orderId && o.user_id === userId);
        return [matches, []];
      }

      // 31. JOIN orders o JOIN users u
      if (sql.includes('FROM orders o JOIN users u')) {
        let matches = db.orders.map(o => {
          const u = db.users.find(usr => usr.id === o.user_id) || {};
          return {
            ...o,
            name: u.name || 'Unknown User',
            email: u.email || ''
          };
        });
        
        let paramIdx = 0;
        if (sql.includes('WHERE o.status = ?')) {
          const status = params[paramIdx++];
          matches = matches.filter(o => o.status === status);
        }
        
        let limit = 20;
        let offset = 0;
        if (sql.includes('LIMIT ? OFFSET ?')) {
          limit = parseInt(params[paramIdx++]);
          offset = parseInt(params[paramIdx++]);
        }
        
        const paginated = matches.slice(offset, offset + limit);
        return [paginated, []];
      }

      // 32. SELECT * FROM orders WHERE id = ?
      if (sql.includes('SELECT * FROM orders WHERE id =')) {
        const id = parseInt(params[0]);
        const matches = db.orders.filter(o => o.id === id);
        return [matches, []];
      }

      // 33. UPDATE orders SET status = ? WHERE id = ?
      if (sql.includes('UPDATE orders SET status = ? WHERE id =')) {
        const [status, id] = params;
        const order = db.orders.find(o => o.id === parseInt(id));
        if (order) {
          order.status = status;
          order.updated_at = new Date().toISOString();
          saveDb();
          return [{ affectedRows: 1 }, []];
        }
        return [{ affectedRows: 0 }, []];
      }

      // 34. DELETE FROM orders WHERE id = ?
      if (sql.includes('DELETE FROM orders WHERE id =')) {
        const id = parseInt(params[0]);
        db.orders = db.orders.filter(o => o.id !== id);
        db.order_items = db.order_items.filter(oi => oi.order_id !== id);
        saveDb();
        return [{ affectedRows: 1 }, []];
      }

      // 35. COUNT orders
      if (sql.includes('SELECT COUNT(*) as count FROM orders')) {
        return [[{ count: db.orders.length }], []];
      }

      // 36. REVENUE
      if (sql.includes('SELECT SUM(total_amount) as revenue')) {
        const activeOrders = db.orders.filter(o => o.status !== 'cancelled');
        const totalRevenue = activeOrders.reduce((sum, o) => sum + parseFloat(o.total_amount), 0);
        return [[{ revenue: totalRevenue }], []];
      }

      console.warn('⚠️ MOCK DB UNHANDLED SQL QUERY:', sql, params);
      return [[], []];
    } catch (err) {
      console.error('Mock DB Query Execution Error:', err);
      throw err;
    }
  }
};

export default pool;
