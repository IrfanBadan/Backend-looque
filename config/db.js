import mongoose from 'mongoose';

export default function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/looque';
  mongoose.connect(uri)
    .then(()=> console.log('MongoDB connected'))
    .catch(err => {
      console.error('MongoDB connection error', err);
      process.exit(1);
    });
}
