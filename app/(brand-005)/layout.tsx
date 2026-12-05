import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/(brand-005)/style.css";

export const metadata: Metadata = {
  title: "عطارة الطبيعة | خيرات الطبيعة بين يديك",
  description: "عطارة الطبيعة | خيرات الطبيعة بين يديك",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <main dir="rtl">
      {/* Header */}
      <header>
        <div className="container nav">
          <a href="#" className="logo">
            🌿 عطارة <span>الطبيعة</span>
          </a>

          <nav>
            <a href="#home">الرئيسية</a>
            <a href="#products">المنتجات</a>
            <a href="#offers">الباقات</a>
            <a href="#reviews">آراء العملاء</a>
            <a href="#order">اطلب الآن</a>
          </nav>

          <a className="btn" href="#order">
            تسوق الآن
          </a>
        </div>
      </header>

      {children}

      {/* Footer */}
      <footer>
        <div className="logo">🌿 عطارة الطبيعة</div>
        <p>خيرات الطبيعة... جودة تستحق ثقتك</p>
        <p>جميع الحقوق محفوظة © 2026</p>
      </footer>
    </main>
  );
}
