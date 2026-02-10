import Product from "../models/product.model.js";

async function getAllProducts(req, res) {
  try {
    const products = await Product.find();
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.error("Error in getAllProducts controller", error);
    res.status(500).json({ success: true, message: "Server error" });
  }
}

export default getAllProducts;
