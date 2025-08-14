
import mongoose from 'mongoose';
import settings from './settings.js';

let mongoURI = settings.MONGODB_URI;
console.log(mongoURI);
export default async function connect (mongoURI) {
  try {
    const conn = await mongoose.connect(mongoURI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

