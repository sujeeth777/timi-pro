import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import plumCakeImage from "../imgs/rice plum cake.jpeg";
import walnutCakeImage from "../imgs/walnut cake.jpeg";

const INSTAGRAM_URL = "https://www.instagram.com/carolinesbakehouse/";

const products = [
  {
    id: "plum",
    number: "01",
    name: "Rich Plum Cake",
    short: "Plum Cake",
    eyebrow: "THE FESTIVE CLASSIC",
    description:
      "Rich, moist and deeply spiced, with luscious dried fruits and crunchy nuts baked into every bite.",
    details: ["With or without rum", "Egg / eggless", "300g / 500g"],
    image: plumCakeImage,
  },
  {
    id: "walnut",
    number: "02",
    name: "Walnut Cake",
    short: "Walnut Cake",
    eyebrow: "KOVA + WALNUT",
    description:
      "A soft, moist cake enriched with kova and generously finished with crunchy walnuts.",
    details: ["Egg only", "300g / 500g", "Kova + walnuts"],
    image: walnutCakeImage,
  },
];

function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>;
}

function InstagramButton({ children = "Order via Instagram", className = "" }) {
  return (
    <a
      className={`button button-primary ${className}`}
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noreferrer"
    >
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <div
      className={`reveal ${className}`}
      style={{ "--delay": `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function ProductShowcase({ product, active, onSelect }) {
  const cardRef = useRef(null);

  const onPointerMove = (event) => {
    if (!cardRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    cardRef.current.style.setProperty("--tilt-x", `${(-y * 2.5).toFixed(2)}deg`);
    cardRef.current.style.setProperty("--tilt-y", `${(x * 3).toFixed(2)}deg`);
  };

  const resetTilt = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--tilt-x", "0deg");
    cardRef.current.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <article
      ref={cardRef}
      className={`product-showcase ${active ? "is-active" : ""}`}
      onPointerMove={onPointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="product-visual">
        <div className="visual-number">{product.number}</div>
        <img src={product.image} alt={product.name} />
        <div className="visual-shine" />
        <span className="visual-caption">CAROLINE’S BAKEHOUSE</span>
      </div>

      <div className="product-info">
        <p className="eyebrow-small">{product.eyebrow}</p>
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>

        <div className="detail-list">
          {product.details.map((detail) => (
            <span key={detail}>{detail}</span>
          ))}
        </div>

        <InstagramButton className="product-cta">
          Ask about {product.short}
        </InstagramButton>

        <button
          className="product-switch"
          onClick={() => onSelect(product.id)}
          aria-pressed={active}
        >
          <span>{active ? "Selected" : "View this bake"}</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeProduct, setActiveProduct] = useState("plum");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px" }
    );

    document.querySelectorAll(".reveal").forEach((node) => revealObserver.observe(node));

    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 36);
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      revealObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const cursor = document.querySelector(".cursor-dot");
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;

    const move = (event) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };

    const enter = () => cursor.classList.add("is-visible");
    const leave = () => cursor.classList.remove("is-visible");

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerenter", enter);
    window.addEventListener("pointerleave", leave);

    const interactive = document.querySelectorAll("a, button");
    interactive.forEach((element) => {
      element.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
      element.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
    });

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerenter", enter);
      window.removeEventListener("pointerleave", leave);
    };
  }, []);

  const scrollTo = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  };

  const active = products.find((product) => product.id === activeProduct) ?? products[0];

  return (
    <main className="site-shell">
      <div className="cursor-dot" aria-hidden="true" />
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <div className="grain" aria-hidden="true" />

      <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
        <a href="#top" className="brand" aria-label="Caroline's Bakehouse">
          <span className="brand-script">Caroline’s</span>
          <span className="brand-sub">B A K E H O U S E</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#menu">Menu</a>
          <a href="#how-it-works">How it works</a>
          <a href="#story">Story</a>
        </nav>

        <a className="nav-order" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
          DM to order <Arrow />
        </a>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-orbit orbit-a" aria-hidden="true" />
        <div className="hero-orbit orbit-b" aria-hidden="true" />

        <div className="hero-copy">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              ARTISANAL BAKES · HYDERABAD
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1>
              Christmas,
              <span>baked beautifully.</span>
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p className="hero-lede">
              Rich festive cakes, thoughtful ingredients and small-batch baking —
              made to be shared, gifted, and remembered.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="hero-actions">
              <InstagramButton />
              <button className="button button-ghost" onClick={() => scrollTo("#menu")}>
                <span>Explore the bakes</span>
                <span aria-hidden="true">↓</span>
              </button>
            </div>
          </Reveal>

          <Reveal delay={300}>
            <div className="hero-meta">
              <span><b>01</b> Seasonal collection</span>
              <span className="meta-line" />
              <span>DM-first ordering</span>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-stage" delay={160}>
          <div className="hero-frame">
            <img src={plumCakeImage} alt="Rich Plum Cake from Caroline’s Bakehouse" />
          </div>

          <div className="hero-sticker">
            <span>BAKED</span>
            <strong>WITH<br />CARE</strong>
            <span>✦</span>
          </div>

          <div className="hero-mini-card">
            <img src={walnutCakeImage} alt="Walnut Cake from Caroline’s Bakehouse" />
            <div>
              <span>ALSO TRY</span>
              <strong>Walnut Cake</strong>
            </div>
          </div>

          <div className="hand-line" aria-hidden="true" />
        </Reveal>
      </section>

      <section className="intro-strip">
        <div className="strip-inner">
          <span>CAKES</span>
          <i>✦</i>
          <span>LOAVES</span>
          <i>✦</i>
          <span>SEASONAL TREATS</span>
          <i>✦</i>
          <span>MADE IN HYDERABAD</span>
          <i>✦</i>
          <span>DM TO ORDER</span>
          <i>✦</i>
        </div>
      </section>

      <section className="section-shell menu-section" id="menu">
        <Reveal className="section-topline">
          <p className="section-kicker">01 / THE COLLECTION</p>
          <span>LIMITED FESTIVE BATCH</span>
        </Reveal>

        <Reveal delay={70} className="menu-heading">
          <h2>Two tins.<br /><em>One festive mood.</em></h2>
          <p>
            Choose your favourite, then send Caroline’s Bakehouse a DM for
            availability, size and ordering details.
          </p>
        </Reveal>

        <div className="product-selector" role="tablist" aria-label="Cake selection">
          {products.map((product) => (
            <button
              key={product.id}
              className={activeProduct === product.id ? "selected" : ""}
              onClick={() => setActiveProduct(product.id)}
              role="tab"
              aria-selected={activeProduct === product.id}
            >
              <span>{product.number}</span>
              {product.short}
            </button>
          ))}
        </div>

        <Reveal delay={130}>
          <ProductShowcase
            product={active}
            active
            onSelect={setActiveProduct}
          />
        </Reveal>

        <Reveal delay={180} className="collection-note">
          <span className="note-mark">✦</span>
          <p>Small batches mean limited availability. If you know, you know.</p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Check availability <Arrow /></a>
        </Reveal>
      </section>

      <section className="section-shell process-section" id="how-it-works">
        <div className="process-layout">
          <Reveal className="process-heading">
            <p className="section-kicker light">02 / THE EASY PART</p>
            <h2>Good cake.<br /><em>No checkout maze.</em></h2>
            <p>Caroline’s Bakehouse takes orders through Instagram DMs — personal, simple and direct.</p>
            <InstagramButton>Open Instagram</InstagramButton>
          </Reveal>

          <div className="process-steps">
            {[
              ["01", "Choose your bake", "Pick Plum Cake or Walnut Cake and your preferred tin size."],
              ["02", "Send a DM", "Tap any order button and message @carolinesbakehouse."],
              ["03", "Make it yours", "Confirm availability and get the latest pickup or delivery details."],
            ].map(([number, title, text], index) => (
              <Reveal key={number} delay={index * 100} className="process-step">
                <span className="process-number">{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell story-section" id="story">
        <div className="story-decoration" aria-hidden="true">✦</div>
        <Reveal className="story-copy">
          <p className="section-kicker">03 / THE BAKEHOUSE</p>
          <h2>Made with care.<br /><em>Shared with joy.</em></h2>
          <p>
            Artisanal bakes made with care, right here in Hyderabad. From
            generous nuts to warm festive spices, every detail is meant to make
            a simple cake feel a little more special.
          </p>
          <p className="story-signoff">Caroline’s Bakehouse</p>
        </Reveal>

        <Reveal className="story-image" delay={120}>
          <img src={walnutCakeImage} alt="Walnut Cake close-up" />
          <span>HANDCRAFTED<br />IN SMALL BATCHES</span>
        </Reveal>
      </section>

      <section className="section-shell final-cta">
        <Reveal>
          <p className="section-kicker">04 / READY WHEN YOU ARE</p>
          <h2>Your next<br /><em>tin is one DM away.</em></h2>
          <p>Say hello to @carolinesbakehouse and ask about the next batch.</p>
          <InstagramButton>Start a DM</InstagramButton>
        </Reveal>

        <div className="final-orbit" aria-hidden="true">
          <span>CAROLINE’S</span>
          <b>✦</b>
          <span>BAKEHOUSE</span>
          <b>✦</b>
        </div>
      </section>

      <footer className="footer">
        <div>
          <span className="footer-brand">Caroline’s</span>
          <small>B A K E H O U S E</small>
        </div>
        <p>Cakes · Loaves · Seasonal Treats · Hyderabad</p>
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
          @carolinesbakehouse <Arrow />
        </a>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
