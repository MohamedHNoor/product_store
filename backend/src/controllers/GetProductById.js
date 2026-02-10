import Product from "../models/product.model.js";

async function GetProductById(req, res) {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404).json({ success: false, message: "Product not found" });
    }
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.log("Error in GetProductById controller", error);
    res.status(500).json({ success: false, message: "server error" });
  }
}

export default GetProductById;
