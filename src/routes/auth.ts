import { Router } from "express";
import rateLimit from "express-rate-limit";
import { validate } from "../middleware/validate.js";
import { requireAuth, type AuthedRequest } from "../middleware/auth.js";
import { loginSchema, registerSchema } from "../validators/schemas.js";
import * as authService from "../services/authService.js";
import { cookieOptions, COOKIE_NAME } from "../lib/jwt.js";

export const authRouter = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
});

authRouter.use(authLimiter);

function setAuthCookie(res: import("express").Response, token: string) {
  res.cookie(COOKIE_NAME, token, cookieOptions());
}

authRouter.post("/register", validate(registerSchema), async (req, res, next) => {
  try {
    const result = await authService.registerUser(req.body);
    setAuthCookie(res, result.token);
    res.status(201).json(result);
  } catch (e) {
    next(e);
  }
});

authRouter.post("/login", validate(loginSchema), async (req, res, next) => {
  try {
    const result = await authService.loginUser(req.body);
    setAuthCookie(res, result.token);
    res.json(result);
  } catch (e) {
    next(e);
  }
});

authRouter.post("/logout", (_req, res) => {
  res.clearCookie(COOKIE_NAME, { path: "/" });
  res.json({ ok: true });
});

authRouter.get("/me", requireAuth, async (req: AuthedRequest, res, next) => {
  try {
    const user = await authService.getUserById(req.user!.sub);
    res.json({ user });
  } catch (e) {
    next(e);
  }
});
