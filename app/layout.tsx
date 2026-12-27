import "./globals.css";
import localFont from "next/font/local";
import { Suspense } from "react";
import { Shell } from "./_ui/common";
import Preference from "./_ui/preference";
import { preferredLanguage } from "@/lib/preference";
const sans = localFont({
  src: "../fonts/geist.woff2",
  weight: "100 900",
  variable: "--sans",
});
const display = localFont({
  src: "../fonts/newsreader.woff2",
  weight: "200 800",
  variable: "--display",
});
const mono = localFont({
  variable: "--mono",
  src: "../fonts/JetBrainsMono-Regular.woff2",
  display: "swap",
});
export const metadata = {
  title: "LearnStack — Interactive programming lessons",
};
// Reads cookies and the session, so it must stay inside Suspense.
async function Preferred({ children }: { children: React.ReactNode }) {
  return <Preference language={await preferredLanguage()}>{children}</Preference>;
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={[mono.variable, sans.variable, display.variable].join(" ")}
      >
        <Suspense fallback={<main>Loading LearnStack…</main>}>
          <Preferred><Shell>{children}</Shell></Preferred>
        </Suspense>
      </body>
    </html>
  );
}
