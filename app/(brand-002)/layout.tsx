import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/(brand-002)/style.css";

export const metadata: Metadata = {
  title: "عقارات النخبة | الصفحة الرئيسية",
  description: "This is professional builders",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <main dir="rtl" lang="ar">
      <header>
        <div className="container header-content">
          <div className="logo">عقارات النخبة</div>
          <nav>
            <a href="#properties">العقارات</a>
            <a href="#features">مميزاتنا</a>
            <a href="#contact">تواصل معنا</a>
          </nav>
        </div>
      </header>

      {children}

      <footer>
        <div className="container">
          <div
            className="logo"
            style={{ color: "var(--gold)", fontSize: "1.8rem" }}
          >
            عقارات النخبة
          </div>
          <div className="footer-links">
            <a href="#">من نحن</a>
            <a href="#">العقارات</a>
            <a href="#">تواصل معنا</a>
            <a href="#">الشروط والأحكام</a>
          </div>
          <p className="copyright">© 2026 عقارات النخبة - جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </main>
  );
}
