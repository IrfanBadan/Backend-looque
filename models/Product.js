import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  title: String,
  slug: { type: String, unique: true, required: true },
  category: String,
  price: Number,
  images: [String],
  sizes: [String],
  colors: [String],
  description: String,
  stock: Number,
  featured: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
