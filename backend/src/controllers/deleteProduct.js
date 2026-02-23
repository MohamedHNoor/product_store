import mongoose from "mongoose";
import Product from "../models/product.model.js";

async function deleteProduct(req, res) {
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

export default deleteProduct;
