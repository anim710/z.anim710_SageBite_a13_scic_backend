import { MongoClient } from "mongodb";
export declare function getMongoClient(): Promise<MongoClient>;
export declare function createBetterAuth(): Promise<import("better-auth").Auth<{
    database: (options: import("better-auth").BetterAuthOptions) => import("better-auth").DBAdapter<import("better-auth").BetterAuthOptions>;
    secret: string;
    baseURL: string;
    trustedOrigins: string[];
    socialProviders: Record<string, {
        clientId: string;
        clientSecret: string;
    }>;
    emailAndPassword: {
        enabled: false;
    };
    databaseHooks: {
        user: {
            create: {
                after: (user: {
                    id: string;
                    createdAt: Date;
                    updatedAt: Date;
                    email: string;
                    emailVerified: boolean;
                    name: string;
                    image?: string | null | undefined;
                } & Record<string, unknown>) => Promise<void>;
            };
        };
    };
}>>;
export type BetterAuthInstance = Awaited<ReturnType<typeof createBetterAuth>>;
