import mongoose from "mongoose";
import settings from "./settings.js";
import Product from "../models/productModel.js";

const seedProducts = [
  { name: "Laptop", price: 1000, description: "Powerful laptop", stock: 10 },
  { name: "Phone", price: 500, description: "Latest smartphone", stock: 25 },
  { name: "Headphones", price: 150, description: "Noise-cancelling", stock: 50 }
];

const seedDB = async () => {
  try {
    await mongoose.connect(settings.MONGODB_URI);
    await Product.deleteMany();
    await Product.insertMany(seedProducts);
    console.log("✅ Data seeded!");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();
