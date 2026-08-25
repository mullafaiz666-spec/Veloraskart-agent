import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import "./store.css";
import "./share.css";

export const metadata: Metadata = {
  title: "Merchmind — Autonomous commerce intelligence",
  description: "Find profitable products, generate creative, and grow your Shopify store with an always-on commerce agent.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-100 text-slate-900 antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
