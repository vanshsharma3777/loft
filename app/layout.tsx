import type { Metadata, Viewport } from "next";
import { site } from "./_seo";
import Loader from "./_ui/components/Loader";
import "./globals.css";
import localFont from "next/font/local";
import { Suspense } from "react";
import { Analytics } from "@vercel/analytics/next"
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
export const viewport: Viewport = { colorScheme: "dark light" };
export const metadata: Metadata = {
  metadataBase: new URL(site),
  applicationName: "LOFT",
  authors: [{ name: "Vansh Sharma", url: "https://vansh-me.vercel.app" }],
  // Public pages opt into indexing individually.
  robots: { index: false, follow: false },
  openGraph: { siteName: "LOFT", images: ["/opengraph-image.png"] },
  twitter: { card: "summary_large_image", images: ["/opengraph-image.png"] },
  title: "LOFT — Learn, Observe, Feel, Try",
  description: "Interactive programming lessons in Java, Rust, Go and Python.",
  icons: { apple: "/apple-touch-icon.png" },
};
// Reads cookies and the session, so it must stay inside Suspense.
async function Preferred({ children }: { children: React.ReactNode }) {
  return <Preference language={await preferredLanguage()}>{children}</Preference>;
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#09090b" />
        {/* Set the saved palette before the browser paints the streamed shell. */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("loft.theme")==="light"){document.documentElement.dataset.theme="light";document.querySelector('meta[name="theme-color"]').content="#f8f9ff"}}catch{}` }} />
      </head>
      <body
        className={[mono.variable, sans.variable, display.variable].join(" ")}
      >
        <Suspense fallback={<main><Loader size="page" label="Loading loft…" /></main>}>
          <Preferred><Shell>{children}</Shell></Preferred>
        </Suspense>
        <Analytics />
      </body>
    </html>
  );
}
