import express from "express";
import dotenv from "dotenv";

import { ConnectDB } from "./config/db.js";

dotenv.config();
const app = express();

const port = process.env.PORT || 5000;

ConnectDB().then(() => {
  app.listen(port, () => {
    console.log(`Server is started at port: ${port}`);
  });
});
