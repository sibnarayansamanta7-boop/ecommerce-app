const Product = require("../models/Product");

// Get all products
async function getProducts(req, res) {
  try {
    const products = await Product.find();

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: "Unable to get products",
      error: error.message,
    });
  }
}

// Create a new product
async function createProduct(req, res) {
  try {
    const { name, price, image, category, description } = req.body;

    const product = await Product.create({
      name,
      price,
      image,
      category,
      description,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({
      message: "Unable to create product",
      error: error.message,
    });
  }
}

module.exports = {
  getProducts,
  createProduct,
};