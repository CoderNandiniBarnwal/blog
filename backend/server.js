//Server.js

import express from "express";
import dotenv from "dotenv/config";
import { dbConnect } from "./config/dbConnect.js";
import userRoute from "./route/userRoute.js";
import cors from "cors";
import blogRoute from "./route/blogRoute.js";

const port = process.env.port;

const app = express();
dbConnect();

app.use(cors());

app.use("/upload", express.static("upload"));
app.use(express.json());
app.use("/user", userRoute);
app.use("/blog", blogRoute);

app.use("/upload", express.static("upload"));

app.listen(port, () => {
  console.log(`Server running at port ${port}`);
});
