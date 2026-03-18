//blogRoute.js

import express from "express";
import {
  addBlog,
  getAllBlog,
  getBlogById,
} from "../controller/bolgController.js";
import { hasToken } from "../middleware/hasToken.js";
import { upload } from "../middleware/upload.js";

const blogRoute = express.Router();
blogRoute.post("/addBlog", hasToken, upload.single("picture"), addBlog);
blogRoute.get("/getBlogById/:id", hasToken, getBlogById);
blogRoute.get("/getAllBlog", hasToken, getAllBlog);

export default blogRoute;
