import express from "express";
import productRoutes from "./productRoutes.js";
import cartRoutes from "./cartRoutes.js";
import authRoutes from "./authRoutes.js";

const router = express.Router();

// Mount route files
router.use("/products", productRoutes);
router.use("/cart", cartRoutes);
router.use("/auth", authRoutes);

export default router;
