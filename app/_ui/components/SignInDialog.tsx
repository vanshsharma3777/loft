"use client";
import { useState, type RefObject } from "react";
import { authClient } from "../account";
import styles from "./SignInDialog.module.css";

export default function SignInDialog({ ref }: { ref: RefObject<HTMLDialogElement | null> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  async function signIn() {
    setBusy(true);
    setError(false);
    try {
      const result = await authClient.signIn.social({ provider: "google", callbackURL: location.href });
      if (result.error) throw new Error();
    } catch {
      setError(true);
      setBusy(false);
    }
  }

  return (
    <dialog ref={ref} className={styles.dialog} aria-labelledby="signin-title">
      <div className={styles.icon} aria-hidden="true">✓</div>
      <h2 id="signin-title">Save your progress</h2>
      <p>Sign in to keep your checkmarks, streak and exercise levels.</p>
      <button type="button" className={styles.google} onClick={signIn} disabled={busy}>
        <b aria-hidden="true">G</b>
        {busy ? "Opening Google…" : "Continue with Google"}
      </button>
      <button type="button" className={styles.later} onClick={() => ref.current?.close()}>
        Not now
      </button>
      {error && <p role="alert" className={styles.error}>Sign-in failed. Please try again.</p>}
    </dialog>
  );
}
