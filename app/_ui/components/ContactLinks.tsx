const contacts = [
  {
    name: "Portfolio",
    href: "https://vansh-me.vercel.app",
    icon: <g fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4.5" ry="10" /><path d="M2 12h20" /></g>,
  },
  {
    name: "GitHub",
    href: "https://github.com/vanshsharma3777",
    icon: <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.05c-3.06.67-3.7-1.3-3.7-1.3-.5-1.28-1.22-1.62-1.22-1.62-1-.68.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.69 2.58 1.2 3.2.92.1-.71.39-1.2.7-1.48-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .93-.3 3.03 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.03-1.13 3.03-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.23-2.58 5.16-5.03 5.43.4.34.75 1.01.75 2.04v3.04c0 .3.2.64.76.53A11 11 0 0 0 12 1Z" />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/vansh-sharma-812199316/",
    icon: <><circle cx="4.4" cy="4.5" r="2.3" /><path d="M2.4 8.5h4V22h-4zM9.5 8.5h3.9v1.8h.1a4.5 4.5 0 0 1 4-2.2c4 0 4.8 2.5 4.8 6.1V22h-4.1v-6.9c0-1.7 0-3.6-2.2-3.6s-2.5 1.8-2.5 3.5v7h-4z" /></>,
  },
  {
    name: "X",
    href: "https://x.com/itz_sharmaji001",
    icon: <path d="M2 2h6.5l5.1 6.9L19.6 2H22l-7.3 8.4L22.8 22h-6.6l-5.6-7.8L3.8 22H1.4l8.1-9.3L2 2Zm3.4 1.8 11.8 16.4h2.2L7.6 3.8Z" fillRule="evenodd" />,
  },
  {
    name: "Email",
    href: "mailto:sharmavansh3777@gmail.com",
    icon: <g fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m3 6 9 7 9-7" /></g>,
  },
];

export default function ContactLinks({ menu = false }: { menu?: boolean }) {
  return (
    <ul className={menu
      ? "m-0 list-none rounded-[18px] [border:1px_solid_var(--menu-edge)] [background:var(--contact-fill)] p-[6px] [backdrop-filter:blur(24px)_saturate(180%)] shadow-(--contact-shadow) motion-safe:animate-[contactReveal_.18s_ease-out]"
      : "m-0 flex list-none flex-wrap items-center gap-x-[clamp(14px,2vw,28px)] p-0 [@media(max-width:830px)]:justify-center [@media(max-width:520px)]:w-full [@media(max-width:520px)]:justify-between! [@media(max-width:520px)]:gap-0"}>
      {contacts.map(({ name, href, icon }) => {
        const external = href.startsWith("https:");
        return (
          <li key={name}>
            <a className={menu
              ? "flex min-h-[44px]! items-center gap-[12px] rounded-[12px] border-0! px-[14px]! py-0! text-(--contact-link)! [font:500_13px/1.4_var(--mono),monospace]! [&_svg]:size-[16px] [&:is(:hover,:focus-visible)]:text-accent! [&:is(:hover,:focus-visible)]:[background:var(--menu-hover)] [&:is(:hover,:focus-visible)]:shadow-[inset_0_1px_#ffffff33]"
              : "flex min-h-[40px] items-center gap-[7px] text-(--footer-link)! hover:text-accent! focus-visible:text-accent! motion-safe:[transition:color_.2s]! [&_svg]:size-[15px] [@media(max-width:520px)]:text-[12px] [@media(max-width:520px)]:[&_svg]:hidden"}
              href={href} target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={external ? name + " (opens in a new tab)" : "Email Vansh Sharma"}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="currentColor">{icon}</svg>
              {name}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
