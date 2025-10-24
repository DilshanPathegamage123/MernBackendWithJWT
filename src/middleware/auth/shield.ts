import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import config from "config";

declare global {
    namespace Express {
        interface Request {
            user?: string | jwt.JwtPayload;
        }
    }
}

const accessTokenConfig = config.get<{
    secret: string;
    expiresIn: string;
    issuer: string;
}>("auth.accessToken");

export const shield = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Authorization header missing or invalid" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, accessTokenConfig.secret);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};
