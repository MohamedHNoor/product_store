import express from "express";
import dotenv from "dotenv";

import { ConnectDB } from "./config/db.js";
import productsRoutes from "./routes/productsRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());

const port = process.env.PORT || 5001;

app.use("/api/products", productsRoutes);

ConnectDB().then(() => {
  app.listen(port, () => {
    console.log(`Server is started at port: ${port}`);
  });
});
