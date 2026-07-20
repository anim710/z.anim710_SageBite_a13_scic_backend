import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import { toNodeHandler } from "better-auth/node";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { authRouter } from "./routes/auth.js";
import { recipesRouter } from "./routes/recipes.js";
import { favoritesRouter } from "./routes/favorites.js";
import { aiRouter } from "./routes/ai.js";
import { createOAuthBridgeRouter } from "./routes/oauthBridge.js";
import type { BetterAuthInstance } from "./lib/better-auth.js";

export function createApp(auth: BetterAuthInstance) {
  const app = express();

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    })
  );
  app.use(
    cors({
      origin: env.FRONTEND_URL,
      credentials: true,
    })
  );

  // Optional request logging
  void import("morgan")
    .then((m) => app.use(m.default(env.NODE_ENV === "production" ? "combined" : "dev")))
    .catch(() => undefined);

  app.use(cookieParser());

  // Better Auth must be mounted before express.json()
  app.all("/api/auth/*", toNodeHandler(auth));

  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true }));

  app.get("/health", (_req, res) => {
    res.json({ ok: true, service: "sagebite-api" });
  });

  app.use("/auth", authRouter);
  app.use("/auth/oauth", createOAuthBridgeRouter(auth));
  app.use("/recipes", recipesRouter);
  app.use("/favorites", favoritesRouter);
  app.use("/ai", aiRouter);

  app.use(errorHandler);
  return app;
}
