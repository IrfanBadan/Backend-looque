import express from 'express';
import adminAuth from '../middleware/adminAuth.js';
import Product from '../models/Product.js';

const router = express.Router();

// protected - admin only
router.use(adminAuth);

router.get('/products', async (req,res) => {
  const products = await Product.find().limit(500);
  res.json(products);
});

router.post('/products', async (req,res) => {
  const p = await Product.create(req.body);
  res.json(p);
});

router.put('/products/:id', async (req,res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(p);
});

router.delete('/products/:id', async (req,res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
});

export default router;
