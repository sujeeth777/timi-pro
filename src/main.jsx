import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import plumCakeImage from "../imgs/rice plum cake.jpeg";
import walnutCakeImage from "../imgs/walnut cake.jpeg";

const INSTAGRAM_URL = "https://www.instagram.com/carolinesbakehouse/";

const products = [
  {
    id: "plum",
    name: "Rich Plum Cake",
    eyebrow: "THE FESTIVE CLASSIC",
    description:
      "A deep, indulgent bake packed with dried fruits, crunchy nuts and warm festive spices.",
    details: ["With or without rum", "Egg or eggless", "300g or 500g tin"],
    image: plumCakeImage,
  },
  {
    id: "walnut",
    name: "Walnut Cake",
    eyebrow: "KOVA + WALNUT",
    description:
      "Soft, moist cake enriched with kova and generously packed with crunchy walnuts.",
    details: ["Made with egg", "300g or 500g tin", "Kova + crunchy walnuts"],
    image: walnutCakeImage,
  },
];

function InstagramButton({ children = "Order on Instagram ↗", className = "" }) {
  return (
    <a
      className={`pill-button ${className}`}
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noreferrer"
      onClick={(event) => {
        event.currentTarget.blur();
      }}
    >
      <span>{children}</span>
      <span className="button-arrow" aria-hidden="true">↗</span>
    </a>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <div
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function ProductCard({ product, index }) {
  return (
    <Reveal delay={index * 80} className="product-reveal">
      <article className="product-card">
        <div className="product-image-wrap">
          <img src={product.image} alt={product.name} className="product-image" />
          <div className="product-image-glow" />
          <span className="product-index">0{index + 1}</span>
        </div>

        <div className="product-copy">
          <p className="product-eyebrow">{product.eyebrow}</p>
          <h3>{product.name}</h3>
          <p className="product-description">{product.description}</p>
          <ul className="product-details" aria-label={`${product.name} details`}>
            {product.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
          <InstagramButton className="product-button">
            Ask on Instagram
          </InstagramButton>
        </div>
      </article>
    </Reveal>
  );
}

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" }
    );

    document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));

    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToMenu = () => {
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="site-shell">
      <div className="grain" aria-hidden="true" />

      <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
        <a href="#top" className="brand" aria-label="Caroline's Bakehouse home">
          <span className="brand-name">Caroline’s</span>
          <span className="brand-sub">B A K E H O U S E</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          <a href="#menu">Menu</a>
          <a href="#story">Our Story</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram ↗</a>
        </nav>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="nav-dm"
        >
          DM to order
        </a>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              FRESHLY BAKED IN HYDERABAD
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1>
              Made slow.
              <em>Loved fast.</em>
            </h1>
          </Reveal>

          <Reveal delay={140}>
            <p className="hero-description">
              Small-batch cakes, loaves and seasonal treats made with care —
              then sent straight to your Instagram DMs.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="hero-actions">
              <InstagramButton />
              <button className="outline-button" onClick={scrollToMenu}>
                <span>Explore the menu</span>
                <span aria-hidden="true">↓</span>
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-art" delay={180}>
          <div className="hero-ring" aria-hidden="true" />
          <div className="hero-photo-frame">
            <img src={plumCakeImage} alt="Caroline's Bakehouse rich plum cake" />
          </div>

          <div className="floating-walnut">
            <img src={walnutCakeImage} alt="Caroline's Bakehouse walnut cake" />
          </div>

          <div className="baked-note">baked with care ✦</div>
          <div className="scribble scribble-one" aria-hidden="true" />
          <div className="scribble scribble-two" aria-hidden="true" />
        </Reveal>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>SEASONAL TREATS</span><b>✦</b>
          <span>SMALL BATCHES</span><b>✦</b>
          <span>HYDERABAD</span><b>✦</b>
          <span>DM TO ORDER</span><b>✦</b>
          <span>SEASONAL TREATS</span><b>✦</b>
          <span>SMALL BATCHES</span><b>✦</b>
          <span>HYDERABAD</span><b>✦</b>
          <span>DM TO ORDER</span><b>✦</b>
        </div>
      </div>

      <section className="section-shell light-section" id="menu">
        <Reveal className="section-heading">
          <p className="section-kicker">01 / THE MENU</p>
          <h2>The Christmas Tin Cake Collection</h2>
          <p>Two festive bakes. One very good excuse to open Instagram.</p>
        </Reveal>

        <div className="product-grid">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <Reveal delay={160}>
          <p className="limited-note">LIMITED FESTIVE BATCHES • DM EARLY</p>
        </Reveal>
      </section>

      <section className="section-shell order-section">
        <Reveal className="section-heading dark-heading">
          <p className="section-kicker">02 / ORDER FLOW</p>
          <h2>Ordering, without the fuss.</h2>
          <p>No cart. No checkout maze. Just a DM and a freshly baked tin.</p>
        </Reveal>

        <div className="steps">
          {[
            ["01", "Pick your bake", "Choose a tin, size and egg preference."],
            ["02", "Send a DM", "Tap Instagram and message Caroline’s Bakehouse."],
            ["03", "Confirm", "Get availability, pickup or delivery details and confirmation."],
          ].map(([number, title, description], index) => (
            <Reveal key={number} delay={index * 100} className="step">
              <span className="step-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell quote-section" id="story">
        <Reveal>
          <p className="quote-mark">“</p>
          <blockquote>Little-batch bakes. Big-hearted moments.</blockquote>
          <p className="quote-description">
            Caroline’s Bakehouse makes festive cakes in Hyderabad with thoughtful
            ingredients and the kind of care you can taste in every slice.
          </p>
          <p className="quote-signature">— Caroline’s Bakehouse</p>
        </Reveal>
      </section>

      <section className="section-shell final-section">
        <Reveal>
          <p className="section-kicker">03 / COME SAY HELLO</p>
          <h2>Your next tin is one DM away.</h2>
          <p className="final-description">
            Tell us which cake you have your eye on and your preferred tin size.
            We’ll share the latest batch availability and ordering details.
          </p>
          <p className="handle">@carolinesbakehouse</p>
          <InstagramButton>Start a DM</InstagramButton>
          <p className="footer-line">Cakes • Loaves • Seasonal Treats</p>
        </Reveal>
      </section>

      <footer className="footer">
        <span>CAROLINE’S BAKEHOUSE</span>
        <span>HYDERABAD</span>
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@CAROLINESBAKEHOUSE</a>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
