require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db");

const productRoutes = require("./src/routes/productRoutes");
const cartRoutes = require("./src/routes/cartRoutes");
const orderRoutes = require("./src/routes/orderRoutes");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "E-Commerce REST API is running" });
});

app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

app.use((req, res) => res.status(404).json({ message: "Route not found" }));

const PORT = process.env.PORT || 3005;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch((error) => {
  console.error("Unable to start server:", error.message);
  process.exit(1);
});