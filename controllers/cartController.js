import Cart from "../models/cartModel.js";
import Product from "../models/productModel.js";

// @desc    Add product to cart
// @route   POST /api/cart
export const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity } = req.body;

    // Manual validation
    if (!productId) {
      res.status(400);
      throw new Error("Product ID is required");
    }
    if (!quantity || quantity < 1) {
      res.status(400);
      throw new Error("Quantity must be at least 1");
    }

    const product = await Product.findById(productId);
    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    const cartItem = await Cart.create({
      userId: req.user._id,
      productId,
      quantity,
    });

    res.status(201).json(cartItem);
  } catch (error) {
    next(error);
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:id
export const updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;

    // Manual validation
    if (!quantity || quantity < 1) {
      res.status(400);
      throw new Error("Quantity must be at least 1");
    }

    const cartItem = await Cart.findById(req.params.id);
    if (!cartItem) {
      res.status(404);
      throw new Error("Cart item not found");
    }

    cartItem.quantity = quantity;
    await cartItem.save();

    res.json(cartItem);
  } catch (error) {
    next(error);
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
export const removeCartItem = async (req, res, next) => {
  try {
    const cartItem = await Cart.findById(req.params.id);
    if (!cartItem) {
      res.status(404);
      throw new Error("Cart item not found");
    }

    await cartItem.deleteOne();
    res.json({ message: "Cart item removed" });
  } catch (error) {
    next(error);
  }
};
