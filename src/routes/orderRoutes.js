const express = require("express");
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const Product = require("../models/Product");
const router = express.Router();

// POST /api/orders/:userId - place an order using the user's cart
router.post("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId }).populate("items.product");
    if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart is empty" });

    let totalAmount = 0;
    const orderItems = [];
    for (const item of cart.items) {
      const product = await Product.findById(item.product._id);
      if (!product || product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${item.product.productName}` });
      }
      product.stock -= item.quantity;
      await product.save();
      totalAmount += product.price * item.quantity;
      orderItems.push({ product: product._id, quantity: item.quantity, price: product.price });
    }

    const order = await Order.create({ userId: req.params.userId, items: orderItems, totalAmount });
    cart.items = [];
    await cart.save();
    return res.status(201).json({ message: "Order placed successfully", order });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// GET /api/orders/:userId - list a user's orders
router.get("/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).populate("items.product");
    return res.status(200).json(orders);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;