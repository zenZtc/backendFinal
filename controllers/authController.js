import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
import settings from "../config/settings.js";

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, settings.JWT_SECRET, {
    expiresIn: settings.JWT_EXPIRES_IN,
  });
};

// @desc    Register user
// @route   POST /api/auth/register
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Manual validation
    if (!name || !email || !password) {
      res.status(400);
      throw new Error("All fields are required");
    }
    if (!email.includes("@")) {
      res.status(400);
      throw new Error("Invalid email format");
    }
    if (password.length < 6) {
      res.status(400);
      throw new Error("Password must be at least 6 characters");
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      res.status(400);
      throw new Error("User already exists");
    }

    const user = await User.create({ name, email, password });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Manual validation
    if (!email || !password) {
      res.status(400);
      throw new Error("Email and password are required");
    }

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(401);
      throw new Error("Invalid email or password");
    }
  } catch (error) {
    next(error);
  }
};
