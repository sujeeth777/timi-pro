import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const INSTAGRAM_URL = "https://www.instagram.com/carolinesbakehouse/";
const FIGMA_HERO_PLUM = "https://www.figma.com/api/mcp/asset/aedd2ec6-212f-45b3-9d59-f37decdd7fd5.png";
const FIGMA_WALNUT = "https://www.figma.com/api/mcp/asset/6085af1e-3049-44fd-96b2-93ba04bfbb8b.png";

const products = [
  {
    id: "plum",
    name: "Rich Plum Cake",
    eyebrow: "THE FESTIVE CLASSIC",
    description:
      "Rich, moist plum cake packed with luscious dried fruits, crunchy nuts and warm festive spices.",
    meta: "500g / 300g   •   Egg / Eggless",
    image: FIGMA_HERO_PLUM,
  },
  {
    id: "walnut",
    name: "Walnut Cake",
    eyebrow: "KOVA + WALNUT",
    description:
      "Soft, moist cake enriched with kova and generously packed with crunchy walnuts.",
    meta: "500g / 300g   •   Egg only",
    image: FIGMA_WALNUT,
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
  const cardRef = useRef(null);

  const handlePointerMove = (event) => {
    const card = cardRef.current;
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    card.style.setProperty("--rx", `${(-y * 4).toFixed(2)}deg`);
    card.style.setProperty("--ry", `${(x * 5).toFixed(2)}deg`);
    card.style.setProperty("--mx", `${(x * 12).toFixed(2)}px`);
    card.style.setProperty("--my", `${(y * 12).toFixed(2)}px`);
  };

  const resetPointer = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--mx", "0px");
    card.style.setProperty("--my", "0px");
  };

  return (
    <Reveal delay={index * 80} className="product-reveal">
      <article
        ref={cardRef}
        className="product-card"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
      >
        <div className="product-image-wrap">
          <img src={product.image} alt={product.name} className="product-image" />
          <div className="product-image-glow" />
          <span className="product-index">0{index + 1}</span>
        </div>

        <div className="product-copy">
          <p className="product-eyebrow">{product.eyebrow}</p>
          <h3>{product.name}</h3>
          <p className="product-description">{product.description}</p>
          <p className="product-meta">{product.meta}</p>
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
            <img src={FIGMA_HERO_PLUM} alt="Caroline's Bakehouse rich plum cake" />
          </div>

          <div className="floating-walnut">
            <img src={FIGMA_WALNUT} alt="Caroline's Bakehouse walnut cake" />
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
          <blockquote>Artisanal bakes made with care.</blockquote>
          <p className="quote-description">
            Made in small batches in Hyderabad. Designed to feel like a little celebration.
          </p>
          <p className="quote-signature">— Caroline’s Bakehouse</p>
        </Reveal>
      </section>

      <section className="section-shell final-section">
        <Reveal>
          <p className="section-kicker">03 / COME SAY HELLO</p>
          <h2>Your next tin is one DM away.</h2>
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
