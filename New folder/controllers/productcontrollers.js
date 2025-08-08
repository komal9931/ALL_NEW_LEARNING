const ProductSchema = require("../models/productSchema");

const AdmincreateProduct = async (req, res, next) => {
  try {
    console.log("Incoming product data:", req.body);

    const { productname, description, price, image, category, stock } =
      req.body;

    // Validate required fields (optional, Mongoose will also do this)
    if (!productname || !description || !price || !image || !category) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided",
      });
    }

    const product = await ProductSchema.create({
      productname,
      description,
      price,
      image,
      category,
      // stock,
      // user: req.user._id, // Automatically assign admin/seller ID
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("Error in AdmincreateProduct:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to create product",
      error: error.message,
    });
  }
};

const getAllProduct = async (req, res) => {
  const products = await ProductSchema.find({});
  res.json({
    success: true,
    message: "get all products",
    products,
  });
};

const updateproduct = async (req, res) => {
  // console.log(req.params);
  const updateproduct = await ProductSchema.findByIdAndUpdate(
    req.params.productid,
    req.body,
    {
      new: true,
    }
  );

  res.json(updateproduct);
};

const deleteproduct = async (req, res) => {
  const deleteproduct = await ProductSchema.findByIdAndDelete(
    req.params.productid
  );
  res.json({
    message: "delete product successfully",
    deleteproduct,
  });
};

module.exports = {
  AdmincreateProduct,
  getAllProduct,
  updateproduct,
  deleteproduct,
};
