const express = require("express");
const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const router = express.Router();

// POST /api/cart/:userId/items - add an item to a user's cart
router.post("/:userId/items", async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId || !mongoose.isValidObjectId(productId) || !Number.isInteger(Number(quantity)) || Number(quantity) < 1) {
      return res.status(400).json({ message: "Valid productId and positive quantity are required" });
    }
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });
    if (product.stock < Number(quantity)) return res.status(400).json({ message: "Insufficient stock" });

    let cart = await Cart.findOne({ userId: req.params.userId });
    if (!cart) cart = new Cart({ userId: req.params.userId, items: [] });
    const item = cart.items.find((entry) => entry.product.toString() === productId);
    if (item) item.quantity += Number(quantity);
    else cart.items.push({ product: productId, quantity: Number(quantity) });
    await cart.save();
    await cart.populate("items.product");
    return res.status(200).json({ message: "Item added to cart", cart });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// GET /api/cart/:userId - view cart
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId }).populate("items.product");
    if (!cart) return res.status(404).json({ message: "Cart not found" });
    return res.status(200).json(cart);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// DELETE /api/cart/:userId/items/:productId - remove an item
router.delete("/:userId/items/:productId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });
    cart.items = cart.items.filter((item) => item.product.toString() !== req.params.productId);
    await cart.save();
    return res.status(200).json({ message: "Item removed from cart", cart });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

module.exports = router;