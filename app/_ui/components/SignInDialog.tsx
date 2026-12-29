"use client";
import { useState, type RefObject } from "react";
import { authClient } from "../account";

const action = "flex w-full items-center justify-center rounded-[999px]! in-[.topicCard]:gap-[6px] gap-[10px] min-h-[46px] in-[.topicCard]:min-h-0";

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
    <dialog ref={ref} className="m-auto w-[min(380px,calc(100vw-32px))] rounded-[24px] [border:1px_solid_var(--primary)] bg-(--signin-fill) p-[24px] text-center text-(--signin-text) shadow-(--signin-shadow) backdrop:bg-(--veil) backdrop:backdrop-blur-[8px] motion-safe:open:animate-[signinPop_.22s_ease-out]" aria-labelledby="signin-title">
      <div className="mx-auto mb-[16px] grid size-[52px] place-items-center rounded-[16px] [background:var(--badge)] text-[24px] text-(--badge-text)" aria-hidden="true">✓</div>
      <h2 className="m-[0_0_8px]! text-[22px]!" id="signin-title">Save your progress</h2>
      <p className="m-[0_0_22px]! text-[14px]! text-(--signin-copy)!">Sign in to keep your checkmarks, streak and exercise levels.</p>
      <button type="button" className={[action, "[border:1px_solid_white]! bg-white! in-[.topicCard]:bg-(--google-card)! text-[#111118]! font-bold! hover:shadow-[0_0_24px_var(--aura)]! [&_b]:text-[18px] [&_b]:text-[#4285f4]!"].join(" ")} onClick={signIn} disabled={busy}>
        <b aria-hidden="true">G</b>
        {busy ? "Opening Google…" : "Continue with Google"}
      </button>
      <button type="button" className={[action, "mt-[8px] border-transparent! bg-transparent! in-[.topicCard]:bg-(--secondary-hover)! text-(--signin-copy)! hover:bg-(--secondary-hover)! hover:text-(--signin-text)!"].join(" ")} onClick={() => ref.current?.close()}>
        Not now
      </button>
      {error && <p role="alert" className="m-[12px_0_0]! text-[14px]! text-danger!">Sign-in failed. Please try again.</p>}
    </dialog>
  );
}
