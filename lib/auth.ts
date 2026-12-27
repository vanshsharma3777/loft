import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { db } from "./db";
import { user, account, verification, session } from "./schema";

const clientId = process.env.GOOGLE_CLIENT_ID;
const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
export const auth = betterAuth({
  appName: "LearnStack",
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: { user, account, verification, session },
  }),
  socialProviders: clientId && clientSecret ? { google: { clientId, clientSecret } } : {},
  emailAndPassword: { enabled: false },
  logger: { disabled: true },
});
