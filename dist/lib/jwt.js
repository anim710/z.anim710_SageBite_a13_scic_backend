import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
const COOKIE_NAME = "sagebite_token";
const EXPIRES_IN = "24h";
export function signToken(payload) {
    return jwt.sign(payload, env.JWT_SECRET, { expiresIn: EXPIRES_IN });
}
export function verifyToken(token) {
    return jwt.verify(token, env.JWT_SECRET);
}
export function cookieOptions() {
    const isProd = env.NODE_ENV === "production";
    return {
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? "none" : "lax",
        maxAge: 24 * 60 * 60 * 1000,
        path: "/",
    };
}
export { COOKIE_NAME };
