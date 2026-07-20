import type { BetterAuthInstance } from "../lib/better-auth.js";
/**
 * After Better Auth completes Google OAuth, the browser lands here with a Better Auth session.
 * We mint our app JWT and redirect to the frontend callback.
 */
export declare function createOAuthBridgeRouter(auth: BetterAuthInstance): import("express-serve-static-core").Router;
