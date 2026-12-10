import Product from "../models/Product.js";

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, image, category, brand, sku, stock } = req.body;
    const product = new Product({
      name,
      description,
      price,
      image,
      category,
      brand,
      sku,
      stock
    });
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};