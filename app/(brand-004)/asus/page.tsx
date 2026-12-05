"use client";

import { useEffect, useState } from "react";
import "@/styles/(brand-004)/style.css";

const WHATSAPP = "201000000000";

const products = [
  {
    name: "Business Laptop",
    description: "Perfect for office and everyday work.",
    price: "EGP 18,999",
    oldPrice: "EGP 21,999",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
  },
  {
    name: "Gaming Laptop",
    description: "Powerful performance for gaming.",
    price: "EGP 32,999",
    oldPrice: "EGP 36,999",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600",
  },
  {
    name: "Student Laptop",
    description: "Lightweight for study and daily use.",
    price: "EGP 14,999",
    oldPrice: "EGP 17,999",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600",
  },
];

function sendWhatsApp(message: string) {
  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

export default function Home() {
  const [remaining, setRemaining] = useState(24 * 60 * 60);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    model: "",
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("active"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || !form.model) return;

    const message =
      "NEW LAPTOP ORDER\n" +
      "Name: " +
      form.name +
      "\nPhone: " +
      form.phone +
      "\nLaptop: " +
      form.model;

    sendWhatsApp(message);
  };

  return (
    <>

      <section className="hero">
        <div className="tag">🔥 SPECIAL LIMITED OFFER</div>

        <h1>
          POWER UP
          <br />
          YOUR <span>WORLD.</span>
        </h1>

        <p>
          Discover powerful laptops for work, gaming and study. Premium
          performance. Amazing deals.
        </p>

        <a href="#products" className="btn">
          DISCOVER DEALS →
        </a>

        <img
          src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000"
          alt="Premium laptop"
        />
      </section>

      <section className="section reveal" id="products">
        <h2>🔥 HOT LAPTOP DEALS</h2>
        <p className="subtitle">Find your perfect laptop today.</p>

        <div className="products">
          {products.map((product) => (
            <div className="card" key={product.name}>
              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>
              <p>{product.description}</p>

              <div className="price">
                {product.price}
                <span className="old-price">{product.oldPrice}</span>
              </div>

              <button
                className="btn"
                onClick={() =>
                  sendWhatsApp("Hello! I am interested in: " + product.name)
                }
              >
                GET THIS DEAL
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="promo reveal">
        <h2>DON&apos;T MISS THE DEAL!</h2>
        <p>Contact us today to discover our latest offers.</p>

        <div className="timer">
          <div className="time-box">
            {String(hours).padStart(2, "0")}
            <small>HOURS</small>
          </div>

          <div className="time-box">
            {String(minutes).padStart(2, "0")}
            <small>MINUTES</small>
          </div>

          <div className="time-box">
            {String(seconds).padStart(2, "0")}
            <small>SECONDS</small>
          </div>
        </div>

        <a href="#order" className="btn">
          CLAIM YOUR OFFER
        </a>
      </section>

      <section className="section reveal">
        <h2>WHY CHOOSE US?</h2>
        <p className="subtitle">A better laptop shopping experience.</p>

        <div className="benefits">
          <div className="benefit">
            <h3>🚀 Performance</h3>
            <p>Options for work, gaming and study.</p>
          </div>

          <div className="benefit">
            <h3>💰 Great Prices</h3>
            <p>Competitive prices and special deals.</p>
          </div>

          <div className="benefit">
            <h3>🛡️ Warranty</h3>
            <p>Ask us about available warranty options.</p>
          </div>
        </div>
      </section>

      <section className="order-section" id="order">
        <h2>GET YOUR LAPTOP NOW</h2>
        <p className="subtitle">
          Fill in your details to contact our sales team.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            type="tel"
            placeholder="Your Phone Number"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
          />

          <select
            value={form.model}
            onChange={(e) => setForm({ ...form, model: e.target.value })}
            required
          >
            <option value="">Select Laptop</option>
            {products.map((product) => (
              <option key={product.name} value={product.name}>
                {product.name}
              </option>
            ))}
          </select>

          <button className="btn" type="submit">
            ORDER VIA WHATSAPP →
          </button>
        </form>
      </section>

      <footer>© 2026 LAPTOP PRO | All Rights Reserved</footer>

      <button
        className="whatsapp"
        aria-label="WhatsApp"
        onClick={() =>
          sendWhatsApp("Hello! I want to know about your laptop offers.")
        }
      >
        ✆
      </button>
    </>
  );
}
