"use client";
import { useState } from "react";
import { authClient } from "../account";
import styles from "./AccountMenu.module.css";

type User = { name: string; email: string; image?: string | null };

export default function AccountMenu({ user }: { user: User }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const avatar = user.image
    ? <img src={user.image} alt="" referrerPolicy="no-referrer" />
    : <span>{user.name.charAt(0).toUpperCase()}</span>;

  async function signOut() {
    setBusy(true);
    setError(false);
    try {
      const result = await authClient.signOut();
      if (result.error) throw new Error();
      location.reload();
    } catch {
      setError(true);
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" className={styles.trigger} popoverTarget="account-menu" aria-label="Account menu">
        {avatar}
      </button>
      <div id="account-menu" popover="auto" className={styles.menu}>
        <div className={styles.profile}>
          <div className={styles.avatar}>{avatar}</div>
          <div>
            <b>{user.name}</b>
            <small>{user.email}</small>
          </div>
        </div>
        <button type="button" className={styles.signout} onClick={signOut} disabled={busy}>
          {busy ? "Signing out…" : "Sign out"}
        </button>
        {error && <p role="alert">Couldn’t sign out. Try again.</p>}
      </div>
    </>
  );
}
