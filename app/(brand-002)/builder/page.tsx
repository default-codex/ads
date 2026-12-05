"use client";

import { useMemo, useState } from "react";

interface Property {
  id: number;
  title: string;
  price: number;
  location: string;
  type: string;
  rooms: number;
  bathrooms: number;
  area: number;
  image: string;
  badge: string;
}

const properties: Property[] = [
  {
    id: 1,
    title: "فيلا فاخرة مع حديقة",
    price: 3200000,
    location: "الرياض",
    type: "فيلا",
    rooms: 5,
    bathrooms: 4,
    area: 450,
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800",
    badge: "جديد",
  },
  {
    id: 2,
    title: "شقة راقية بإطلالة مميزة",
    price: 1450000,
    location: "جدة",
    type: "شقة",
    rooms: 3,
    bathrooms: 3,
    area: 180,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
    badge: "مميز",
  },
  {
    id: 3,
    title: "دور مستقل واسع",
    price: 2100000,
    location: "الدمام",
    type: "دور",
    rooms: 4,
    bathrooms: 3,
    area: 320,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    badge: "",
  },
  {
    id: 4,
    title: "فيلا عصرية بتصميم حديث",
    price: 4500000,
    location: "الرياض",
    type: "فيلا",
    rooms: 6,
    bathrooms: 5,
    area: 580,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    badge: "حصري",
  },
  {
    id: 5,
    title: "شقة فندقية مفروشة",
    price: 980000,
    location: "الخبر",
    type: "شقة",
    rooms: 2,
    bathrooms: 2,
    area: 140,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    badge: "",
  },
  {
    id: 6,
    title: "أرض سكنية مميزة",
    price: 1750000,
    location: "الرياض",
    type: "أرض",
    rooms: 0,
    bathrooms: 0,
    area: 750,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
    badge: "فرصة",
  },
];

const features = [
  {
    icon: "🏠",
    title: "عقارات حصرية",
    description: "مجموعة مختارة من أفضل العقارات في السوق",
  },
  {
    icon: "⚡",
    title: "سرعة في الإجراءات",
    description: "نسهل عليك كل الخطوات حتى تملك عقارك",
  },
  {
    icon: "🛡️",
    title: "موثوقية عالية",
    description: "نضمن لك الشفافية والمصداقية في كل صفقة",
  },
  {
    icon: "📞",
    title: "دعم مستمر",
    description: "فريق متخصص جاهز لمساعدتك في أي وقت",
  },
];

export default function Home() {
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      return (
        (!location || property.location === location) &&
        (!type || property.type === type) &&
        (!maxPrice || property.price <= Number(maxPrice))
      );
    });
  }, [location, type, maxPrice]);

  function handleContact(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    alert("تم استلام رسالتك بنجاح");
    e.currentTarget.reset();
  }

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1>اعثر على عقار أحلامك بسهولة</h1>

          <p>
            نقدم لك أفضل العقارات الفاخرة في أفضل المواقع بأسعار تنافسية وخدمة
            احترافية
          </p>

          <a href="#properties" className="btn">
            استكشف العقارات
          </a>
        </div>
      </section>

      {/* Search */}
      <div className="container">
        <div className="search-section">
          <form className="search-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>الموقع</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option value="">جميع المواقع</option>
                <option value="الرياض">الرياض</option>
                <option value="جدة">جدة</option>
                <option value="الدمام">الدمام</option>
                <option value="الخبر">الخبر</option>
              </select>
            </div>

            <div className="form-group">
              <label>نوع العقار</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="">جميع الأنواع</option>
                <option value="فيلا">فيلا</option>
                <option value="شقة">شقة</option>
                <option value="أرض">أرض</option>
                <option value="دور">دور</option>
              </select>
            </div>

            <div className="form-group">
              <label>السعر الأقصى</label>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              >
                <option value="">أي سعر</option>
                <option value="1000000">أقل من 1 مليون</option>
                <option value="2000000">أقل من 2 مليون</option>
                <option value="5000000">أقل من 5 مليون</option>
              </select>
            </div>

            <button type="submit" className="btn">
              بحث
            </button>
          </form>
        </div>
      </div>

      {/* Properties */}
      <section className="section" id="properties">
        <div className="container">
          <h2 className="section-title">عقارات مميزة للبيع</h2>

          <p className="section-subtitle">
            اختر من بين أفضل العقارات المتاحة حالياً
          </p>

          <div className="properties-grid">
            {filteredProperties.length > 0 ? (
              filteredProperties.map((property) => (
                <article className="property-card" key={property.id}>
                  <div
                    className="property-img"
                    style={{
                      backgroundImage: `url("${property.image}")`,
                    }}
                  >
                    {property.badge && (
                      <span className="property-badge">{property.badge}</span>
                    )}
                  </div>

                  <div className="property-content">
                    <div className="property-price">
                      {property.price.toLocaleString("ar-SA")} ر.س
                    </div>

                    <h3 className="property-title">{property.title}</h3>

                    <div className="property-location">
                      📍 {property.location}
                    </div>

                    <div className="property-details">
                      <span>
                        {property.rooms > 0 ? `${property.rooms} غرف` : "أرض"}
                      </span>

                      <span>
                        {property.bathrooms > 0
                          ? `${property.bathrooms} حمام`
                          : "-"}
                      </span>

                      <span>{property.area} م²</span>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <p className="no-results">لا توجد عقارات مطابقة لبحثك</p>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section features" id="features">
        <div className="container">
          <h2 className="section-title light-title">لماذا تختارنا؟</h2>

          <p className="section-subtitle light-subtitle">
            نقدم لك تجربة عقارية مختلفة
          </p>

          <div className="features-grid">
            {features.map((feature) => (
              <div className="feature-item" key={feature.title}>
                <div className="feature-icon">{feature.icon}</div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section contact-section" id="contact">
        <div className="container">
          <h2 className="section-title">تواصل معنا</h2>

          <p className="section-subtitle">
            نحن هنا لمساعدتك في إيجاد العقار المناسب
          </p>

          <div className="contact-wrapper">
            <form className="contact-form" onSubmit={handleContact}>
              <input type="text" placeholder="الاسم الكامل" required />

              <input type="tel" placeholder="رقم الجوال" required />

              <input type="email" placeholder="البريد الإلكتروني" />

              <textarea placeholder="رسالتك أو استفسارك..." />

              <button type="submit" className="btn">
                إرسال الرسالة
              </button>
            </form>

            <div className="contact-info">
              <h3>معلومات التواصل</h3>

              <p>📱 +966 50 000 0000</p>
              <p>📧 info@elite-properties.com</p>
              <p>📍 الرياض - حي النرجس</p>

              <a
                href="https://wa.me/966500000000"
                className="btn whatsapp-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                تواصل عبر واتساب
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
