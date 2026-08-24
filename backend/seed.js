// Seeds the database with an admin user and sample products.
// Run with: npm run seed
require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');

const products = [
  { name: 'Wireless Headphones', description: 'Over-ear noise-cancelling headphones with 30h battery life.', price: 89.99, category: 'Electronics', stock: 50, imageUrl: '', rating: 4.5 },
  { name: 'Running Shoes', description: 'Lightweight breathable running shoes for all terrains.', price: 64.5, category: 'Footwear', stock: 80, imageUrl: '', rating: 4.2 },
  { name: 'Stainless Steel Water Bottle', description: 'Insulated bottle that keeps drinks cold for 24h.', price: 19.99, category: 'Home', stock: 120, imageUrl: '', rating: 4.7 },
  { name: 'Mechanical Keyboard', description: 'RGB backlit mechanical keyboard with hot-swappable switches.', price: 74.99, category: 'Electronics', stock: 40, imageUrl: '', rating: 4.6 },
  { name: 'Yoga Mat', description: 'Non-slip eco-friendly yoga mat, 6mm thick.', price: 24.0, category: 'Fitness', stock: 60, imageUrl: '', rating: 4.3 },
  { name: 'Backpack', description: 'Durable 25L backpack with laptop sleeve.', price: 45.0, category: 'Accessories', stock: 70, imageUrl: '', rating: 4.4 },
];

const run = async () => {
  await connectDB();

  const adminEmail = 'admin@example.com';
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      name: 'Admin',
      email: adminEmail,
      password: 'Admin@123',
      role: 'admin',
    });
    console.log('Created admin user: admin@example.com / Admin@123');
  }

  await Product.deleteMany({});
  await Product.insertMany(products.map((p) => ({ ...p, createdBy: admin._id })));
  console.log(`Seeded ${products.length} products`);

  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
