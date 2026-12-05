"use client";

import { useEffect, useState } from "react";
import "@/styles/(brand-003)/style.css";

const WHATSAPP_NUMBER = "201000000000";

export default function Home() {
  const [popupOpen, setPopupOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    property: "",
    location: "",
    details: "",
  });

  useEffect(() => {
    document.body.style.overflow = popupOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [popupOpen]);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function sendBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const message = `طلب جديد لخدمة تصوير العقارات

الاسم: ${form.name}
رقم الهاتف: ${form.phone}
نوع العقار: ${form.property}
موقع العقار: ${form.location}
التفاصيل: ${form.details || "لا توجد تفاصيل إضافية"}`;

    const url =
      `https://wa.me/${WHATSAPP_NUMBER}?text=` + encodeURIComponent(message);

    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-tag">✦ تصوير عقاري احترافي</div>

        <h1>
          عقارك يستحق
          <br />
          <span>صورة استثنائية</span>
        </h1>

        <p>
          نلتقط جمال التفاصيل ونحول كل زاوية إلى تجربة بصرية مميزة تساعدك على
          إبراز عقارك بأفضل صورة.
        </p>
      </section>

      {/* Main Image */}
      <div className="visual">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000"
          alt="Luxury Real Estate Photography"
        />

        <div className="visual-caption">
          <strong>الجمال يبدأ من التفاصيل</strong>
          <small>PREMIUM PROPERTY PHOTOGRAPHY</small>
        </div>
      </div>

      {/* Actions */}
      <section className="actions">
        <div className="actions-title">
          <h2>كيف يمكننا مساعدتك؟</h2>
          <p>اختر الطريقة المناسبة للتواصل معنا</p>
        </div>

        {/* Phone */}
        <a href="tel:+201000000000" className="action">
          <div className="action-icon">☎</div>

          <div className="action-content">
            <strong>اتصل بنا</strong>
            <small>تحدث مباشرة مع فريقنا</small>
          </div>

          <div className="arrow">←</div>
        </a>

        {/* WhatsApp */}
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="action whatsapp"
        >
          <div className="action-icon">◉</div>

          <div className="action-content">
            <strong>تواصل معنا عبر واتساب</strong>
            <small>نحن جاهزون للإجابة عن استفساراتك</small>
          </div>

          <div className="arrow">←</div>
        </a>

        {/* Booking */}
        <button
          type="button"
          className="action primary"
          onClick={() => setPopupOpen(true)}
        >
          <div className="action-icon">📸</div>

          <div className="action-content">
            <strong>اطلب خدمة تصوير العقارات</strong>
            <small>ابدأ طلب حجز جلسة التصوير الآن</small>
          </div>

          <div className="arrow">←</div>
        </button>
      </section>

      {/* Trust */}
      <div className="trust">
        <div className="trust-item">
          <strong>✦</strong>
          <small>جودة احترافية</small>
        </div>

        <div className="trust-item">
          <strong>◈</strong>
          <small>اهتمام بالتفاصيل</small>
        </div>

        <div className="trust-item">
          <strong>✓</strong>
          <small>سهولة التواصل</small>
        </div>
      </div>

      {/* Booking Popup */}
      <div
        className={`popup ${popupOpen ? "active" : ""}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setPopupOpen(false);
          }
        }}
        aria-hidden={!popupOpen}
      >
        <div
          className="popup-box"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-title"
        >
          <div className="popup-head">
            <h3 id="booking-title">طلب تصوير عقار</h3>

            <button
              type="button"
              className="close"
              onClick={() => setPopupOpen(false)}
              aria-label="إغلاق"
            >
              ×
            </button>
          </div>

          <form onSubmit={sendBooking}>
            <div className="field">
              <label htmlFor="name">الاسم بالكامل</label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="اكتب اسمك"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="phone">رقم الهاتف</label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="رقم التواصل"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="property">نوع العقار</label>

              <select
                id="property"
                name="property"
                value={form.property}
                onChange={handleChange}
                required
              >
                <option value="">اختر نوع العقار</option>
                <option value="فيلا">فيلا</option>
                <option value="شقة">شقة</option>
                <option value="مبنى تجاري">مبنى تجاري</option>
                <option value="مشروع عقاري">مشروع عقاري</option>
                <option value="أخرى">أخرى</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="location">موقع العقار</label>

              <input
                id="location"
                name="location"
                type="text"
                placeholder="المدينة أو المنطقة"
                value={form.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="details">تفاصيل إضافية</label>

              <textarea
                id="details"
                name="details"
                rows={3}
                placeholder="أخبرنا بالمزيد عن طلبك"
                value={form.details}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="submit">
              إرسال الطلب عبر واتساب
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
