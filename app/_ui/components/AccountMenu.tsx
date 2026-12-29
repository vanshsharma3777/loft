"use client";
import { useState } from "react";
import { authClient } from "../account";

type User = { name: string; email: string; image?: string | null };

const avatarStyle = "grid size-[40px] flex-none place-items-center overflow-hidden rounded-full! [background:var(--badge)]! font-bold! text-(--badge-text)! [&_img]:size-full [&_img]:object-cover";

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
      <button type="button" className={[avatarStyle, "p-0! [border:2px_solid_#fff3]! hover:shadow-[0_0_18px_var(--aura)]"].join(" ")} popoverTarget="account-menu" aria-label="Account menu">
        {avatar}
      </button>
      <div id="account-menu" popover="auto" className="fixed top-[72px] right-[max(16px,calc((100vw-1216px)/2))] bottom-auto left-auto m-0 w-[min(290px,calc(100vw-32px))] rounded-[20px] [border:1px_solid_var(--profile-edge)] [background:var(--profile-fill)] p-[18px] text-(--profile-text) shadow-(--profile-shadow) backdrop-blur-[20px] motion-safe:[&:popover-open]:animate-[profileDrop_.18s_ease-out]">
        <div className="mb-[16px] flex items-center gap-[12px] [&>div:last-child]:min-w-0 [&_:is(b,small)]:block [&_:is(b,small)]:truncate [&_small]:text-[12px] [&_small]:text-(--profile-muted)!">
          <div className={avatarStyle}>{avatar}</div>
          <div>
            <b>{user.name}</b>
            <small>{user.email}</small>
          </div>
        </div>
        <button type="button" className="min-h-[42px] w-full rounded-[999px]! [border:1px_solid_var(--logout-edge)]! bg-(--logout-fill)! text-(--logout-text)! hover:bg-(--logout-hover)!" onClick={signOut} disabled={busy}>
          {busy ? "Signing out…" : "Sign out"}
        </button>
        {error && <p className="m-[10px_0_0] text-[12px] text-danger" role="alert">Couldn’t sign out. Try again.</p>}
      </div>
    </>
  );
}
