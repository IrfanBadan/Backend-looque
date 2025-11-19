import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

export default async function adminAuth(req,res,next){
  const auth = req.headers.authorization?.split(' ')[1];
  if(!auth) return res.status(401).json({ message: 'No token' });
  try{
    const payload = jwt.verify(auth, JWT_SECRET);
    const user = await User.findById(payload.id);
    if(!user || user.role !== 'admin') return res.status(403).json({ message: 'Not admin' });
    req.user = user;
    next();
  }catch(err){
    return res.status(401).json({ message: 'Invalid token' });
  }
}
