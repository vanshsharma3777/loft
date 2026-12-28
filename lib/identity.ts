import { cache } from "react";
import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { auth } from "./auth";

export const currentUser = cache(async function currentUser() {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user ?? null;
});

// Guests can keep their attempts, but their cookies cannot name a registered user.
export async function identity() {
  const account = await currentUser();
  if (account) return { actor: "account:" + account.id, userId: account.id };
  const jar = await cookies();
  let token = jar.get("learnstack.guest")?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) {
    token = randomBytes(32).toString("hex");
    jar.set("learnstack.guest", token, {
      path: "/", httpOnly: true, sameSite: "lax", maxAge: 31536000,
      secure: process.env.BETTER_AUTH_URL?.startsWith("https://") ?? false,
    });
  }
  return { actor: "guest:" + createHash("sha256").update(token).digest("hex"), userId: null };
}

export type Identity = Awaited<ReturnType<typeof identity>>;
