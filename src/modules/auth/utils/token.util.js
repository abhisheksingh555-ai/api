import { SignJWT, jwtVerify } from "jose";
import env from "../../../config/env.js";

const accessSecret = new TextEncoder().encode(env.ACCESS_KEY);
const refreshSecret = new TextEncoder().encode(env.REFRESH_KEY);

export const generateAccessToken = async (userId) => {
    return await new SignJWT({ userId })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("15m")
        .sign(accessSecret);
};

export const generateRefreshToken = async (userId) => {
    return await new SignJWT({ userId })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(refreshSecret);
};

export const verifyAccessToken = async (token) => {
    return await jwtVerify(token, accessSecret, {
        algorithms: ["HS256"]
    });
};