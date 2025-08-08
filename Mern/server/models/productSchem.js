const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: true,
    minlength: 3,
  },
  productImage: {
    type: String,
    required: true, // Assuming image is stored as a URL or file path
  },
  productDescription: {
    type: String,
    required: true,
    minlength: 5,
  },
  productPrice: {
    type: Number,
    required: true,
    min: 0, // Ensures the price is positive
  },
});

// Create and export the model
const Product = mongoose.model("Product", productSchema);

module.exports = Product;
