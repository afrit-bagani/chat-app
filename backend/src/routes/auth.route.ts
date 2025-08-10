import { Router } from "express";
import {
  logInUserController,
  registerUser,
} from "../controllers/auth.controller";

export const authRouter = Router();

authRouter.post("/signup", registerUser);
authRouter.post("/signin", logInUserController);
// authRouter.post("/verify-email");
// authRouter.post("/resend-verification");
