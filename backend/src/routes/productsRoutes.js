import express from "express";

import getAllProducts from "../controllers/getAllProducts.js";
import GetProductById from "../controllers/GetProductById.js";
import CreateProduct from "../controllers/CreateProduct.js";
import updateProduct from "../controllers/updateProduct.js";
import deleteProduct from "../controllers/deleteProduct.js";

const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id", GetProductById);
router.post("/", CreateProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
