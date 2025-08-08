const express = require("express");
const app = express();
const cors = require("cors");
const db = require("./connectdb/conn");
const productSchema = require("./models/productSchme");
const port = 6000;

app.use(cors());
// Middleware to parse JSON body
app.use(express.json());

// Default GET route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// POST route to receive product data
app.post("/product", async (req, res) => {
  try {
    const newProduct = new productSchema(req.body);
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
