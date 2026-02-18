import Product from "../models/product.model.js";

async function updateProduct(req, res) {
  try {
    const { name, price, image } = req.body;
    const updateProduct = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name,
        price,
        image,
      },
      {
        returnDocument: "after",
      },
    );

    if (!updateProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: updateProduct });
  } catch (error) {
    console.error("Error in updateProduct controller", error);
    res.status(500).json({ success: false, message: "server error" });
  }
}

export default updateProduct;
