import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/(brand-003)/style.css";

export const metadata: Metadata = {
  title: "Elite Real Estate Photography",
  description: "This is Elite Real Estate Photography",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <main className="container" dir="rtl" lang="ar">
      {/* Header */}
      <header className="header">
        <div className="brand">
          <div className="brand-icon">✦</div>

          <div className="brand-name">
            ELITE STUDIO
            <span>REAL ESTATE PHOTOGRAPHY</span>
          </div>
        </div>

        <div className="status">متاحون لخدمتكم</div>
      </header>
      {children}
      {/* Footer */}
      <footer className="footer">
        جميع الحقوق محفوظة © 2026
        <br />
        <span>ELITE STUDIO</span>
      </footer>
    </main>
  );
}
