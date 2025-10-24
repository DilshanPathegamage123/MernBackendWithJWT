import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "config";
import { createUserRepo, findOneUserRepo, updateUserRepo } from "../data-access/user.repo";

const accessTokenConfig = config.get<any>("auth.accessToken");
const refreshTokenConfig = config.get<any>("auth.refreshToken");

export const createUserService = async (data: any) => {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await createUserRepo({ ...data, password: hashedPassword });
    return { id: user._id, email: user.email };
};

export const signInUserService = async (email: string, password: string) => {
    const user = await findOneUserRepo({ email });
    if (!user) throw new Error("User not found");

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throw new Error("Invalid credentials");

    const accessToken = jwt.sign(
        { id: user._id },
        accessTokenConfig.secret,
        { expiresIn: accessTokenConfig.expiresIn, issuer: accessTokenConfig.issuer }
    );

    const refreshToken = jwt.sign(
        { id: user._id },
        refreshTokenConfig.secret,
        { expiresIn: refreshTokenConfig.expiresIn, issuer: refreshTokenConfig.issuer }
    );

    await updateUserRepo({ _id: user._id }, { refreshToken });

    return { accessToken, refreshToken };
};

export const refreshTokenService = async (refreshToken: string) => {
    const payload: any = jwt.verify(refreshToken, refreshTokenConfig.secret);
    const user = await findOneUserRepo({ _id: payload.id, refreshToken });
    if (!user) throw new Error("Invalid refresh token");

    const accessToken = jwt.sign(
        { id: user._id },
        accessTokenConfig.secret,
        { expiresIn: accessTokenConfig.expiresIn, issuer: accessTokenConfig.issuer }
    );

    return { accessToken };
};

export const logoutUserService = async (userId: string) => {
    await updateUserRepo({ _id: userId }, { refreshToken: null });
};
