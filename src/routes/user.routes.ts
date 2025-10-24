import { Router } from "express";
import {
    userSignUpController,
    userLoginController,
    userRefreshTokenController,
    logoutUserController,
} from "../controllers/user.controller";
import {shield} from "../middleware/auth/shield";

export const userRouter = Router();

userRouter.post("/register", userSignUpController);
userRouter.post("/login", userLoginController);
userRouter.post("/refresh-token", userRefreshTokenController);
userRouter.post("/logout", shield, logoutUserController);