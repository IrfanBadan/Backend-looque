import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// public list
router.get('/', async (req,res) => {
  const q = req.query.q || '';
  const category = req.query.category;
  const filter = { title: { $regex: q, $options: 'i' } };
  if(category) filter.category = category;
  const products = await Product.find(filter).limit(100);
  res.json(products);
});

router.get('/:slug', async (req,res) => {
  const p = await Product.findOne({ slug: req.params.slug });
  if(!p) return res.status(404).json({ message: 'Not found' });
  res.json(p);
});

export default router;
