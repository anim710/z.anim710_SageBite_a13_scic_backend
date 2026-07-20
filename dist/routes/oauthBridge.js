import { Router } from "express";
import { fromNodeHeaders } from "better-auth/node";
import { findOrCreateGoogleUser } from "../services/authService.js";
import { cookieOptions, COOKIE_NAME } from "../lib/jwt.js";
import { env } from "../config/env.js";
/**
 * After Better Auth completes Google OAuth, the browser lands here with a Better Auth session.
 * We mint our app JWT and redirect to the frontend callback.
 */
export function createOAuthBridgeRouter(auth) {
    const router = Router();
    router.get("/complete", async (req, res) => {
        try {
            const session = await auth.api.getSession({
                headers: fromNodeHeaders(req.headers),
            });
            if (!session?.user?.email) {
                return res.redirect(`${env.FRONTEND_URL}/login?error=oauth_failed`);
            }
            const { token } = await findOrCreateGoogleUser({
                email: session.user.email,
                name: session.user.name || session.user.email.split("@")[0],
                googleId: session.user.id,
                avatar: session.user.image ?? undefined,
            });
            res.cookie(COOKIE_NAME, token, cookieOptions());
            return res.redirect(`${env.FRONTEND_URL}/auth/callback?token=${encodeURIComponent(token)}`);
        }
        catch (err) {
            console.error("OAuth bridge error:", err);
            return res.redirect(`${env.FRONTEND_URL}/login?error=oauth_failed`);
        }
    });
    return router;
}
