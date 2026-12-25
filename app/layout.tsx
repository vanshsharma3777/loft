import type { ReactNode } from "react";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const mono = JetBrains_Mono({ subsets: ["latin"] });
export const metadata = { title: "LearnStack: watch your code run" };

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body className={mono.className}>{children}</body></html>;
}
