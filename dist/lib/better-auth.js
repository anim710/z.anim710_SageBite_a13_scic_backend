import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";
import { env } from "../config/env.js";
import { findOrCreateGoogleUser } from "../services/authService.js";
let client = null;
export async function getMongoClient() {
    if (!client) {
        client = new MongoClient(env.MONGO_URI);
        await client.connect();
    }
    return client;
}
export async function createBetterAuth() {
    const mongo = await getMongoClient();
    const db = mongo.db();
    const socialProviders = {};
    if (env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET) {
        socialProviders.google = {
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
        };
    }
    return betterAuth({
        database: mongodbAdapter(db, { client: mongo }),
        secret: env.BETTER_AUTH_SECRET,
        baseURL: env.BETTER_AUTH_URL,
        trustedOrigins: [env.FRONTEND_URL],
        socialProviders,
        // Email/password is handled by our JWT routes — not Better Auth
        emailAndPassword: {
            enabled: false,
        },
        databaseHooks: {
            user: {
                create: {
                    after: async (user) => {
                        // Keep app User collection in sync when Google account is first created
                        if (user.email) {
                            await findOrCreateGoogleUser({
                                email: user.email,
                                name: user.name || user.email.split("@")[0],
                                googleId: user.id,
                                avatar: user.image ?? undefined,
                            });
                        }
                    },
                },
            },
        },
    });
}
