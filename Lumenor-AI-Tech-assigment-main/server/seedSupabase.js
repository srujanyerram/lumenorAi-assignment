import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { supabase } from './config/supabaseClient.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.resolve(__dirname, 'db.json');

async function seedSupabase() {
  if (!fs.existsSync(dbPath)) {
    console.error("db.json not found!");
    return;
  }

  const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  console.log("Seeding Supabase from db.json...");

  // Seed Categories
  if (data.categories && data.categories.length > 0) {
    const { error } = await supabase.from('categories').upsert(data.categories);
    if (error) console.error("Error seeding categories:", error.message);
    else console.log("Categories seeded successfully.");
  }

  // Seed Products
  if (data.products && data.products.length > 0) {
    const safeProducts = data.products.map(p => {
      const { featured, sales_count, rating, ...rest } = p;
      return rest;
    });
    const { error } = await supabase.from('products').upsert(safeProducts);
    if (error) console.error("Error seeding products:", error.message);
    else console.log("Products seeded successfully.");
  }

  // Seed Users
  if (data.users && data.users.length > 0) {
    const { error } = await supabase.from('users').upsert(data.users);
    if (error) console.error("Error seeding users:", error.message);
    else console.log("Users seeded successfully.");
  }

  // Seed Orders
  if (data.orders && data.orders.length > 0) {
    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    const safeOrders = data.orders.map(o => ({
      ...o,
      status: validStatuses.includes(o.status) ? o.status : 'pending',
      payment_method: o.payment_method || 'cod',
      payment_status: o.payment_status || 'pending',
    }));
    const { error } = await supabase.from('orders').upsert(safeOrders);
    if (error) console.error("Error seeding orders:", error.message);
    else console.log("Orders seeded successfully.");
  }

  // Seed Order Items
  if (data.order_items && data.order_items.length > 0) {
    const safeOrderItems = data.order_items.map(oi => {
      const { price, ...rest } = oi;
      return { ...rest, price };
    });
    const { error } = await supabase.from('order_items').upsert(safeOrderItems);
    if (error) console.error("Error seeding order_items:", error.message);
    else console.log("Order items seeded successfully.");
  }

  console.log("Seeding complete!");
}

seedSupabase();
