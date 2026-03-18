import { login, register } from "../controller/userController.js";
import express from "express";
import { upload } from "../middleware/upload.js";
import { verifyToken } from "../middleware/verifyToken.js";

const userRoute = express.Router();
userRoute.post("/register", upload.single("picture"), register);
userRoute.get("/verify", verifyToken);
userRoute.post("/login", login);

export default userRoute;
