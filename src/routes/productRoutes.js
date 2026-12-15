const express = require("express");
const Product = require("../models/Product");
const router = express.Router();

// POST /api/products - add a product
router.post("/", async (req, res) => {
  try {
    const { productName, category, price, stock, description } = req.body;
    if (!productName || !category || price === undefined) {
      return res.status(400).json({ message: "productName, category and price are required" });
    }
    if (Number(price) <= 0 || !Number.isFinite(Number(price))) {
      return res.status(400).json({ message: "Price must be greater than zero" });
    }
    if (stock !== undefined && (!Number.isFinite(Number(stock)) || Number(stock) < 0)) {
      return res.status(400).json({ message: "Stock cannot be negative" });
    }
    const product = await Product.create({ productName, category, price, stock, description });
    return res.status(201).json({ message: "Product added successfully", product });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// GET /api/products - retrieve all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return res.status(200).json(products);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// GET /api/products/:id - retrieve one product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    return res.status(200).json(product);
  } catch (error) {
    return res.status(400).json({ message: "Invalid product ID" });
  }
});

// PUT /api/products/:id - update product details
router.put("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!product) return res.status(404).json({ message: "Product not found" });
    return res.status(200).json({ message: "Product updated successfully", product });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// DELETE /api/products/:id - delete a product
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    return res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    return res.status(400).json({ message: "Invalid product ID" });
  }
});

module.exports = router;