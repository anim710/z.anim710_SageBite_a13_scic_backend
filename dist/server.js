import { connectDb } from "./db/connect.js";
import { createBetterAuth } from "./lib/better-auth.js";
import { createApp } from "./app.js";
import { env } from "./config/env.js";
async function main() {
    await connectDb();
    const auth = await createBetterAuth();
    const app = createApp(auth);
    app.listen(env.PORT, () => {
        console.log(`SageBite API listening on http://localhost:${env.PORT}`);
        console.log(`Better Auth at ${env.BETTER_AUTH_URL}/api/auth`);
    });
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
