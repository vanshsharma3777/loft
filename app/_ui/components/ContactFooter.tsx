import ContactLinks from "./ContactLinks";

export default function ContactFooter() {
  return (
    <footer id="contact" className="relative m-0! flex-wrap gap-x-[28px]! gap-y-[12px]! border-0! p-[26px_0_8px]! text-(--footer-copy)! [font:400_13px/1.5_var(--sans),sans-serif]! before:absolute before:inset-[0_0_auto] before:h-[3px] before:[background:var(--footer-stripe)] before:[clip-path:ellipse(50%_50%_at_center)] [@media(max-width:830px)]:flex-col [@media(max-width:830px)]:pt-[15px]! [@media(max-width:830px)]:gap-[6px]!">
      <ContactLinks />
      <div className="flex items-center gap-[14px] text-[12px] [&>span+span]:pl-[14px] [&>span+span]:[border-left:1px_solid_var(--divider)] [&_strong]:text-(--byline) [&_strong]:font-semibold">
        <span>© {new Date().getFullYear()} loft</span>
        <span>Built with ❤️ by <strong>Vansh</strong></span>
      </div>
    </footer>
  );
}
