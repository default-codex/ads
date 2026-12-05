import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/(brand-004)/style.css";

export const metadata: Metadata = {
  title: "Laptop Deals | Limited Offer",
  description: "This is Laptop Deals | Limited Offer",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <header>
        <div className="logo">⚡ LAPTOP PRO</div>
        <a href="#products">SHOP NOW</a>
      </header>

      {children}

      <footer>© 2026 LAPTOP PRO | All Rights Reserved</footer>
    </>
  );
}
