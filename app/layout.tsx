import type { ReactNode } from "react";
import "./globals.css";
import localFont from "next/font/local";


const jetbrainsMono = localFont({
  src: "../fonts/JetBrainsMono-Regular.woff2",
  variable: "--font-jetbrains-mono",
  display: "swap",
});export const metadata = { title: "LearnStack: watch your code run" };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body className={`${jetbrainsMono.variable}`}>{children}</body></html>;
}
