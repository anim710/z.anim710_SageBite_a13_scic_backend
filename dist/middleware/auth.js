import { COOKIE_NAME, verifyToken } from "../lib/jwt.js";
export function requireAuth(req, res, next) {
    try {
        const header = req.headers.authorization;
        const bearer = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
        const cookieToken = req.cookies?.[COOKIE_NAME];
        const token = bearer || cookieToken;
        if (!token) {
            return res.status(401).json({ error: "Authentication required" });
        }
        req.user = verifyToken(token);
        return next();
    }
    catch {
        return res.status(401).json({ error: "Invalid or expired token" });
    }
}
export function optionalAuth(req, _res, next) {
    try {
        const header = req.headers.authorization;
        const bearer = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
        const cookieToken = req.cookies?.[COOKIE_NAME];
        const token = bearer || cookieToken;
        if (token)
            req.user = verifyToken(token);
    }
    catch {
        // ignore
    }
    next();
}
