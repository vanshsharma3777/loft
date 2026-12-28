"use client";
import Loader from "./components/Loader";

import { createAuthClient } from "better-auth/react";
import { useState } from "react";
import AccountMenu from "./components/AccountMenu";

export const authClient = createAuthClient();

export function SignIn({ compact = false }: { compact?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  async function signIn() {
    setBusy(true);
    setError(false);
    try {
      const callbackURL = location.pathname + location.search + location.hash;
      const result = await authClient.signIn.social({ provider: "google", callbackURL });
      if (result.error) setError(true);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }
  return <div className="signin">
    <button className="primary" onClick={signIn} disabled={busy} data-busy={busy}>
      {compact ? "Sign in" : "Sign in with Google"}
    </button>
    {error && <p role="alert" className="error">Google sign-in is unavailable. Please try again later.</p>}
  </div>;
}

export function Account() {
  const { data, isPending } = authClient.useSession();
  const [error, setError] = useState(false);
  if (isPending) return <div className="account" ><Loader size="inline" label="Account" /></div>;
  if (!data) return <div className="account"><SignIn compact/></div>;
  const { name, image } = data.user;
  async function signOut() {
    try {
      const response = await authClient.signOut();
      if (response.error) setError(true);
      else location.reload();
    } catch {
      setError(true);
    }
  }
  return <AccountMenu user={data.user} />
}
