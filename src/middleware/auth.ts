import type { NextFunction, Request, Response } from "express";
import { COOKIE_NAME, verifyToken, type JwtPayload } from "../lib/jwt.js";

export type AuthedRequest = Request & { user?: JwtPayload };

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization;
    const bearer = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
    const cookieToken = req.cookies?.[COOKIE_NAME] as string | undefined;
    const token = bearer || cookieToken;

    if (!token) {
      return res.status(401).json({ error: "Authentication required" });
    }

    req.user = verifyToken(token);
    return next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

export function optionalAuth(req: AuthedRequest, _res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization;
    const bearer = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
    const cookieToken = req.cookies?.[COOKIE_NAME] as string | undefined;
    const token = bearer || cookieToken;
    if (token) req.user = verifyToken(token);
  } catch {
    // ignore
  }
  next();
}
