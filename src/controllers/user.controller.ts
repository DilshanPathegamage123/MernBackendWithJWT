import { Request, Response, NextFunction } from "express";
import {
    createUserService,
    signInUserService,
    refreshTokenService,
    logoutUserService,
} from "../services/user.service";

export const userSignUpController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = await createUserService(req.body);
        console.log('User registration successful:');
        res.json(data);
    } catch (e) {
        console.error('User registration failed:', e);
        next(e);
    }
};

export const userLoginController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;
        const data = await signInUserService(email, password);
        console.log('User login successful:');
        res.json(data);
    } catch (e) {
        console.error('User login failed:', e);
        next(e);
    }
};

export const userRefreshTokenController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { refreshToken } = req.body;
        const data = await refreshTokenService(refreshToken);
        console.log('Token refreshing successful:');
        res.json(data);
    } catch (e) {
        console.error('Token refreshing failed:', e);
        next(e);
    }
};

export const logoutUserController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { userId } = req.body;
        await logoutUserService(userId);
        console.log('User logout successful:');
        res.json({ message: "User logout successful" });
    } catch (e) {
        console.error('User logout failed:', e);
        next(e);
    }
};
