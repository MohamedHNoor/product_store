import express from "express";
import {
  GetProductById,
  getAllProducts,
  CreateProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id", GetProductById);
router.post("/", CreateProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
