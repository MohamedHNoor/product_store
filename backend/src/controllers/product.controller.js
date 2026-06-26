import mongoose from "mongoose";
import Product from "../models/product.model.js";

// get all products
export async function getAllProducts(req, res) {
  try {
    const products = await Product.find();
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.error("Error in getAllProducts controller", error);
    res.status(500).json({ success: true, message: "Server error" });
  }
}

// create a product
export async function CreateProduct(req, res) {
  const product = req.body;

  if (!product.name || !product.price || !product.image) {
    return res
      .status(400)
      .json({ success: false, message: "Please provide all fields" });
  }

  const newProduct = new Product(product);

  try {
    await newProduct.save();
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    console.error("Error in create product", error.message);
    res.status(500).json({ success: false, message: "server error" });
  }
}

// get a product by ID
export async function GetProductById(req, res) {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ status: false, message: "Invalid product Id" });
  }

  try {
    const product = await Product.findById(id);

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.log("Error in GetProductById controller", error);
    res.status(500).json({ success: false, message: "server error" });
  }
}

// update a product
export async function updateProduct(req, res) {
  const { id } = req.params;
  const { name, price, image } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ status: false, message: "Invalid product Id" });
  }

  try {
    const updateProduct = await Product.findByIdAndUpdate(
      id,
      {
        name,
        price,
        image,
      },
      {
        returnDocument: "after",
      },
    );

    res.status(200).json({ success: true, data: updateProduct });
  } catch (error) {
    console.error("Error in updateProduct controller", error);
    res.status(500).json({ success: false, message: "server error" });
  }
}

// delete a product
export async function deleteProduct(req, res) {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res
      .status(404)
      .json({ status: false, message: "Invalid product Id" });
  }

  try {
    await Product.findByIdAndDelete(id);

    res
      .status(200)
      .json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error in deleteProduct controller", error);
    res.status(500).json({ success: false, message: "server error" });
  }
}
