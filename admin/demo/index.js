const express = require("express");
const app = express();
const cors = require("cors");
const db = require("./connectdb/conn");
const productSchema = require("./models/productSchme");
const port = 8888;

app.use(cors());
// Middleware to parse JSON body
app.use(express.json());

// Default GET route
// GET route to fetch all products
app.get("/", async (req, res) => {
  try {
    const products = await productSchema.find({});
    res.status(200).json({ message: "Products fetched", data: products });
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error });
  }
});

app.post("/product", async (req, res) => {
  try {
    const { title, price, image, description } = req.body;

    // Calculate offerPrice (e.g., 20% off)
    const offerPrice = price - price * 0.2;

    const newProduct = new productSchema({
      title,
      price,
      offerPrice,
      image,
      description,
    });

    await newProduct.save();

    res.status(201).json({ message: "Product saved", data: newProduct });
  } catch (error) {
    res.status(500).json({ message: "Error saving product", error });
  }
});

db().then(() => {
  console.log("Connected to the database");
  app.listen(port, () => {
    console.log(`Server is running at http://127.0.0.1:${port}`);
  });
});
