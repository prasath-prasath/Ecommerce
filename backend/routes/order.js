const express = require("express");
const Order = require("../models/Order");
const { authMiddleware } = require("../middleware/authMiddleware");

const router = express.Router();

// Create order (authenticated users)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { products, total } = req.body;
    if (!products || !products.length || total == null) {
      return res.status(400).json({ msg: "Invalid order payload" });
    }
    const order = await Order.create({ userId: req.user.id, products, total });
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

// Get user's orders (admin can view all)
router.get("/", authMiddleware, async (req, res) => {
  try {
    if (req.user.role === "admin") {
      const orders = await Order.find().sort({ createdAt: -1 });
      return res.json(orders);
    }

    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;