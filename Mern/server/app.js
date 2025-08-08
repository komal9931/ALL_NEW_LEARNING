const express = require("express");
const dbconnect = require("./config/connectdb");
const Product = require("./models/productSchem"); // Assuming this is the product schema model
const cors = require("cors");
const app = express();

const port = 7000;
const hostname = "127.1.0.1";

// Middleware to parse JSON request body
app.use(express.json());

// Enable CORS for all routes
app.use(
  cors({
    // origin: "http://localhost:5173/", // Replace with the URL of your frontend
  })
);
// GET route to fetch all products
app.get("/", async (req, res) => {
  try {
    const products = await Product.find(); // Fetch all products from the database
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST route to save product data
app.post("/", async (req, res) => {
  try {
    const { productName, productImage, productDescription, productPrice } =
      req.body;

    // Create a new product instance
    const newProduct = new Product({
      productName,
      productImage,
      productDescription,
      productPrice,
    });

    // Save to MongoDB
    const savedProduct = await newProduct.save();
    res
      .status(201)
      .json({ message: "Product added successfully", product: savedProduct });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PATCH route to update product data
app.patch("/", async (req, res) => {
  try {
    const { id, ...updates } = req.body;

    if (!id) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, updates, {
      new: true,
    });

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE route to remove a product
app.delete("/", async (req, res) => {
  const { id } = req.body;

  if (!id) {
    return res.status(400).send("Product ID is required");
  }

  try {
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) return res.status(404).send("Product not found");

    res.send("Product deleted successfully");
  } catch (error) {
    res.status(500).send(error.message);
  }
});

// Connect to MongoDB and start the server
dbconnect().then(() => {
  console.log("MongoDB connected!");
  app.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
  });
});
