import Product from "../models/product.model.js";
import mongoose from "mongoose";

async function GetProductById(req, res) {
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

export default GetProductById;
