"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "201000000000";

const products = [
  {
    name: "التوابل والبهارات",
    description: "نكهات غنية لمطبخك",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600",
    alt: "توابل وبهارات",
  },
  {
    name: "الأعشاب الطبيعية",
    description: "تشكيلة من الأعشاب المجففة",
    image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=600",
    alt: "أعشاب طبيعية",
  },
  {
    name: "العسل الطبيعي",
    description: "أنواع متنوعة من العسل",
    image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=600",
    alt: "عسل طبيعي",
  },
  {
    name: "الزيوت الطبيعية",
    description: "زيوت متنوعة للعناية والاستخدام اليومي",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600",
    alt: "زيوت طبيعية",
  },
];

const features = [
  {
    emoji: "🌿",
    title: "منتجات طبيعية",
    description: "تشكيلة متنوعة من المنتجات الطبيعية",
  },
  {
    emoji: "⭐",
    title: "جودة مختارة",
    description: "اهتمام بالجودة والتعبئة",
  },
  {
    emoji: "🚚",
    title: "توصيل الطلبات",
    description: "سهولة طلب المنتجات وتوصيلها",
  },
  {
    emoji: "💬",
    title: "تواصل مباشر",
    description: "نحن هنا لمساعدتك",
  },
];

const reviews = [
  {
    name: "عميلنا الأول",
    description: "مكان مخصص لإضافة رأي عميل حقيقي عن جودة المنتجات والخدمة.",
  },
  {
    name: "عميلنا الثاني",
    description: "مكان مخصص لإضافة تجربة عميل حقيقية مع المتجر.",
  },
  {
    name: "عميلنا الثالث",
    description: "مكان مخصص لإضافة تقييم موثق من أحد العملاء.",
  },
];

function sendWhatsApp(message: string) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message,
  )}`;

  window.open(url, "_blank", "noopener,noreferrer");
}

export default function Home() {
  const [form, setForm] = useState({
    customer: "",
    phone: "",
    product: "",
    details: "",
  });

  const chooseProduct = (name: string) => {
    setForm((prev) => ({
      ...prev,
      product: name,
    }));

    document.getElementById("order")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message =
      "🌿 طلب جديد من متجر عطارة الطبيعة\n\n" +
      "الاسم: " +
      form.customer.trim() +
      "\n" +
      "الهاتف: " +
      form.phone.trim() +
      "\n" +
      "المنتج: " +
      form.product +
      "\n" +
      "التفاصيل: " +
      (form.details.trim() || "لا توجد تفاصيل إضافية");

    sendWhatsApp(message);
  };

  return (
    <>
      {/* Hero */}
      <section className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <small>🌱 خيرات الطبيعة بين يديك</small>

            <h1>الطبيعة أجمل... عندما تختار منتجاتها</h1>

            <p>
              اكتشف تشكيلتنا من أجود التوابل والأعشاب والعسل والزيوت الطبيعية،
              واختر منتجاتك بكل سهولة.
            </p>

            <div className="hero-actions">
              <a href="#products" className="btn">
                اكتشف منتجاتنا
              </a>

              <a href="#order" className="btn btn-outline">
                اطلب الآن
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}

      <div className="container features">
        {features.map((feature) => (
          <div className="feature" key={feature.title}>
            <div className="emoji">{feature.emoji}</div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Products */}

      <section id="products">
        <div className="container">
          <div className="section-title">
            <small>منتجاتنا</small>

            <h2>اكتشف أقسام العطارة</h2>

            <p>كل ما تحتاجه من خيرات الطبيعة في مكان واحد</p>
          </div>

          <div className="products">
            {products.map((product) => (
              <article className="product" key={product.name}>
                <img src={product.image} alt={product.alt} />

                <div className="product-info">
                  <h3>{product.name}</h3>

                  <p>{product.description}</p>

                  <div className="price">أسعار متنوعة</div>

                  <button
                    className="btn"
                    type="button"
                    onClick={() => chooseProduct(product.name)}
                  >
                    اطلب الآن
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Offers */}

      <section id="offers">
        <div className="container">
          <div className="offer">
            <small>🎁 عروض مميزة</small>

            <h2>اجمع احتياجاتك في باقة واحدة!</h2>

            <p>اكتشف باقات التوابل والأعشاب والهدايا الطبيعية.</p>

            <a href="#order" className="btn">
              اطلب باقتك الآن
            </a>
          </div>
        </div>
      </section>

      {/* Reviews */}

      <section id="reviews">
        <div className="container">
          <div className="section-title">
            <small>آراء العملاء</small>

            <h2>ماذا يقول عملاؤنا؟</h2>

            <p>ضع هنا تقييمات العملاء الحقيقية بعد الحصول على موافقتهم</p>
          </div>

          <div className="testimonials">
            {reviews.map((review) => (
              <div className="review" key={review.name}>
                <div className="stars">★★★★★</div>

                <p>{review.description}</p>

                <strong>{review.name}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order */}

      <section id="order">
        <div className="container">
          <div className="section-title">
            <small>طلب سريع</small>

            <h2>اطلب منتجاتك الآن</h2>

            <p>املأ البيانات وسنجهز رسالة طلبك عبر واتساب</p>
          </div>

          <form className="order" onSubmit={handleSubmit}>
            <label htmlFor="customer">الاسم بالكامل</label>

            <input
              id="customer"
              type="text"
              placeholder="اكتب اسمك"
              value={form.customer}
              onChange={(e) =>
                setForm({
                  ...form,
                  customer: e.target.value,
                })
              }
              required
            />

            <label htmlFor="phone">رقم الهاتف</label>

            <input
              id="phone"
              type="tel"
              placeholder="رقم هاتفك"
              value={form.phone}
              onChange={(e) =>
                setForm({
                  ...form,
                  phone: e.target.value,
                })
              }
              required
            />

            <label htmlFor="product">المنتج المطلوب</label>

            <select
              id="product"
              value={form.product}
              onChange={(e) =>
                setForm({
                  ...form,
                  product: e.target.value,
                })
              }
              required
            >
              <option value="">اختر المنتج</option>

              {products.map((product) => (
                <option key={product.name} value={product.name}>
                  {product.name}
                </option>
              ))}

              <option value="باقة متنوعة">باقة متنوعة</option>
            </select>

            <label htmlFor="details">الكمية أو تفاصيل الطلب</label>

            <textarea
              id="details"
              rows={3}
              placeholder="اكتب الكمية والتفاصيل"
              value={form.details}
              onChange={(e) =>
                setForm({
                  ...form,
                  details: e.target.value,
                })
              }
            />

            <button type="submit" className="btn">
              إرسال الطلب عبر واتساب
            </button>
          </form>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <button
        type="button"
        className="whatsapp"
        onClick={() => sendWhatsApp("مرحباً، أريد الاستفسار عن منتجات المتجر.")}
      >
        واتساب 💬
      </button>
    </>
  );
}
