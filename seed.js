import connectDB from './config/db.js';
import User from './models/User.js';
import Product from './models/Product.js';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();
connectDB();

async function seed(){
  try{
    await User.deleteMany({});
    await Product.deleteMany({});
    const adminPass = await bcrypt.hash('Admin@123', 10);
    const admin = await User.create({ name: 'LooQue Admin', email: 'admin@looque.test', password: adminPass, role: 'admin' });
    console.log('Admin created', admin.email);

    const products = [
      { title: 'Classic Navy Shirt', slug: 'classic-navy-shirt', category: 'shirts', price: 1299, images: [], sizes: ['S','M','L'], stock: 20, description: 'Smart casual shirt.' },
      { title: 'Slim Fit Chinos', slug: 'slim-fit-chinos', category: 'pants', price: 1899, images: [], sizes: ['30','32','34'], stock: 15, description: 'Comfortable chinos.' },
      { title: 'Everyday White Tee', slug: 'everyday-white-tee', category: 'tshirts', price: 599, images: [], sizes: ['S','M','L','XL'], stock: 50, description: 'Soft cotton t-shirt.' }
    ];
    await Product.insertMany(products);
    console.log('Products seeded');
    process.exit(0);
  }catch(err){
    console.error(err);
    process.exit(1);
  }
}

seed();
