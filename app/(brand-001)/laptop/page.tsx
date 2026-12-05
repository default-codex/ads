"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "201000000000";

const products = [
  {
    name: "Business Laptop",
    description: "Perfect for office and everyday work.",
    price: "EGP 18,999",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
  },
  {
    name: "Gaming Laptop",
    description: "Powerful performance for gaming.",
    price: "EGP 32,999",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600",
  },
  {
    name: "Student Laptop",
    description: "Lightweight and perfect for studying.",
    price: "EGP 14,999",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600",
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
    name: "",
    phone: "",
    laptop: "",
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const message =
      `New Laptop Order\n` +
      `Name: ${form.name}\n` +
      `Phone: ${form.phone}\n` +
      `Laptop: ${form.laptop}`;

    sendWhatsApp(message);
  };

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <span>PREMIUM LAPTOP COLLECTION</span>

        <h1>Find Your Perfect Laptop</h1>

        <p>
          Discover powerful laptops for gaming, business, studying and everyday
          life. Great quality, great prices!
        </p>

        <a href="#products" className="btn">
          Explore Products →
        </a>

        <img
          src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000"
          alt="Premium laptop"
        />
      </section>

      {/* Products */}
      <section className="section" id="products">
        <h2>Our Best Sellers</h2>

        <p className="subtitle">Choose the laptop that fits your needs</p>

        <div className="products">
          {products.map((product) => (
            <div className="product" key={product.name}>
              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <div className="price">{product.price}</div>

              <button
                className="btn"
                onClick={() =>
                  sendWhatsApp(`Hello! I want to order: ${product.name}`)
                }
              >
                Order Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offer */}
      <section className="offer">
        <h2>Special Laptop Deals!</h2>

        <p>Find your next laptop at an amazing price.</p>

        <a href="#contact" className="btn">
          Get Your Offer
        </a>
      </section>

      {/* Contact Form */}
      <section className="contact" id="contact">
        <h2>Request Your Laptop</h2>

        <p className="subtitle">Leave your details and contact us today.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            required
          />

          <input
            type="tel"
            placeholder="Your Phone Number"
            value={form.phone}
            onChange={(e) =>
              setForm({
                ...form,
                phone: e.target.value,
              })
            }
            required
          />

          <input
            type="text"
            placeholder="Laptop Model"
            value={form.laptop}
            onChange={(e) =>
              setForm({
                ...form,
                laptop: e.target.value,
              })
            }
            required
          />

          <button type="submit" className="btn">
            Send Order via WhatsApp
          </button>
        </form>
      </section>
    </>
  );
}
