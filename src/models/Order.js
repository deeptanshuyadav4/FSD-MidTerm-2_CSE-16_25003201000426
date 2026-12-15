
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// POST /api/orders - Place an order
router.post("/", async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({
                message: "User ID is required"
            });
        }

        // Find user's shopping cart
        const cart = await Cart.findOne({ userId: userId })
            .populate("items.product");

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: "Shopping cart is empty"
            });
        }

        let totalAmount = 0;
        const orderItems = [];

        // Check stock and calculate total
        for (const item of cart.items) {
            const product = await Product.findById(item.product._id);

            if (!product) {
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({
                    message: "Insufficient stock for " + product.productName
                });
            }

            totalAmount += product.price * item.quantity;

            orderItems.push({
                product: product._id,
                quantity: item.quantity,
                price: product.price
            });
        }

        // Deduct stock
        for (const item of cart.items) {
            await Product.findByIdAndUpdate(
                item.product._id,
                { $inc: { stock: -item.quantity } }
            );
        }

        // Create new order
        const order = await Order.create({
            userId: userId,
            items: orderItems,
            totalAmount: totalAmount
        });

        // Clear shopping cart
        cart.items = [];
        await cart.save();

        res.status(201).json({
            message: "Order placed successfully",
            order: order
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET /api/orders - View all orders
router.get("/", async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("items.product");

        res.status(200).json({
            message: "Orders retrieved successfully",
            orders: orders
        });

    } catch (error) {
        res.status(500).json({  
            message: error.message
        });
    }
});

module.exports = router;
