import Product from "../models/product.model.js";
import mongoose from "mongoose";

async function updateProduct(req, res) {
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

export default updateProduct;
