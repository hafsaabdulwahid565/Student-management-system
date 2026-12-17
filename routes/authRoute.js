
import { Router } from "express";
import {
    getMe,
    login,
    register
} from "../controllers/authController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
const authRouter = Router();

authRouter.get("/me", authMiddleware, getMe);
authRouter.post("/login", login);
authRouter.post("/register", register);

export default authRouter;
