import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/(brand-001)/style.css";

export const metadata: Metadata = {
  title: "Laptop Store | Best Laptop Deals",
  description: "This is Laptop Store | Best Laptop Deals",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <header>
        <div className="logo">LAPTOP STORE</div>
        <a href="#products">Shop Now</a>
      </header>

      {children}

      <footer>© 2026 Laptop Store. All Rights Reserved.</footer>
    </>
  );
}
