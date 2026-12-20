import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  CARE_NOTES,
  FAQ_ITEMS,
  HERO_MEDIA,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  MARQUEE_ITEMS,
  PROCESS_STEPS,
  PRODUCTS,
} from "./data.js";
import {
  ArrowUpRight,
  BrandLogo,
  ChevronDown,
  CloseIcon,
  InstagramIcon,
  MenuIcon,
  SparkleIcon,
} from "./components/BrandMark.jsx";
import DmBuilder from "./components/DmBuilder.jsx";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  return reduced;
}

function Reveal({ children, className = "", delay = 0, as: Tag = "div" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      window.matchMedia(REDUCED_MOTION_QUERY).matches ||
      !("IntersectionObserver" in window)
    ) {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={{ "--delay": `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

function MarqueeRibbon() {
  const renderItems = (keyPrefix, hidden = false) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {MARQUEE_ITEMS.map((item) => (
        <React.Fragment key={`${keyPrefix}-${item}`}>
          <span>{item}</span>
          <SparkleIcon className="marquee-sparkle" />
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <section className="marquee-ribbon" aria-label="Bakehouse highlights">
      <div className="marquee-track">
        {renderItems("a", false)}
        {renderItems("b", true)}
      </div>
    </section>
  );
}

function ProductCard({ product, onCustomize, plumRum, onChangeRum }) {
  return (
    <article className="bake-card" id={`cake-${product.id}`}>
      <div className={`bake-media bake-media--${product.aspect}`}>
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          decoding="async"
        />
        <span className="bake-number">{product.number}</span>
        <span className="bake-pill-overlay">{product.accentNote}</span>
      </div>

      <div className="bake-body">
        <p className="bake-tagline">{product.tagline}</p>
        <h3>{product.name}</h3>
        <p className="bake-desc">{product.description}</p>

        <div className="tasting-notes" aria-label={`${product.name} tasting notes`}>
          {product.notes.map((note) => (
            <span key={note} className="note-chip">
              {note}
            </span>
          ))}
        </div>

        {product.hasRumOption && (
          <div className="card-option-box">
            <div className="card-option-head">
              <span className="card-option-label">Choose your style</span>
              <span className="card-option-hint">
                {plumRum === "with"
                  ? "Classic warm rum richness"
                  : "Alcohol-free · family friendly"}
              </span>
            </div>
            <div className="pill-group" role="group" aria-label={`${product.name} rum preference`}>
              <button
                type="button"
                className={plumRum === "with" ? "pill-btn is-active" : "pill-btn"}
                onClick={() => onChangeRum("with")}
                aria-pressed={plumRum === "with"}
              >
                With rum
              </button>
              <button
                type="button"
                className={plumRum === "without" ? "pill-btn is-active" : "pill-btn"}
                onClick={() => onChangeRum("without")}
                aria-pressed={plumRum === "without"}
              >
                Without rum
              </button>
            </div>
          </div>
        )}

        <dl className="bake-specs">
          {product.meta.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>

        <div className="bake-actions">
          <button
            type="button"
            className="btn btn-burgundy"
            onClick={() => onCustomize(product.id)}
          >
            <span>Add to DM note</span>
            <ChevronDown className="icon-rotate-right" />
          </button>

          <a
            className="text-link"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Ask directly on IG</span>
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </article>
  );
}

function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-list">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const btnId = `faq-btn-${index}`;

        return (
          <div key={item.question} className={`faq-item ${isOpen ? "is-open" : ""}`}>
            <button
              id={btnId}
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span>{item.question}</span>
              <span className="faq-icon" aria-hidden="true">
                <ChevronDown />
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className="faq-panel"
            >
              <div className="faq-panel-inner">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [dmState, setDmState] = useState({
    plumEnabled: true,
    plumSize: "500g",
    plumQty: 1,
    plumRum: "without",
    plumEgg: "eggless",
    walnutEnabled: false,
    walnutSize: "300g",
    walnutQty: 1,
    isGift: false,
    extraNote: "",
  });

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let raf = null;

    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      setShowMobileBar(y > 460);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, Math.max(0, (y / max) * 100)) : 0);
      raf = null;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const scrollTo = useCallback(
    (selector) => {
      setMenuOpen(false);
      const target = document.querySelector(selector);
      if (!target) return;
      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    [reducedMotion]
  );

  const handleCustomizeCake = useCallback(
    (cakeId) => {
      setDmState((prev) => ({
        ...prev,
        plumEnabled: cakeId === "plum" ? true : prev.plumEnabled,
        walnutEnabled: cakeId === "walnut" ? true : prev.walnutEnabled,
      }));
      scrollTo("#order-note");
    },
    [scrollTo]
  );

  const handleChangeRum = useCallback((value) => {
    setDmState((prev) => ({
      ...prev,
      plumEnabled: true,
      plumRum: value,
    }));
  }, []);

  return (
    <div className="page-root" id="top">
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
        aria-hidden="true"
      />

      {/* Skip link for accessibility */}
      <a className="skip-link" href="#menu">
        Skip to the bakes
      </a>

      {/* Navigation */}
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner">
          <a
            href="#top"
            className="header-brand-link"
            aria-label="Caroline's Bakehouse home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#top");
            }}
          >
            <BrandLogo size="sm" tone="light" />
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#menu" onClick={(e) => { e.preventDefault(); scrollTo("#menu"); }}>
              The Bakes
            </a>
            <a href="#order-note" onClick={(e) => { e.preventDefault(); scrollTo("#order-note"); }}>
              DM Note
            </a>
            <a href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollTo("#how-it-works"); }}>
              How to Order
            </a>
            <a href="#story" onClick={(e) => { e.preventDefault(); scrollTo("#story"); }}>
              Our Story
            </a>
            <a href="#faq" onClick={(e) => { e.preventDefault(); scrollTo("#faq"); }}>
              FAQ
            </a>
          </nav>

          <div className="header-actions">
            <a
              className="btn-nav"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order via Instagram DM"
            >
              <InstagramIcon />
              <span>DM to order</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <a href="#menu" onClick={(e) => { e.preventDefault(); scrollTo("#menu"); }}>
            The Bakes
          </a>
          <a href="#order-note" onClick={(e) => { e.preventDefault(); scrollTo("#order-note"); }}>
            Build a DM Note
          </a>
          <a href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollTo("#how-it-works"); }}>
            How to Order
          </a>
          <a href="#story" onClick={(e) => { e.preventDefault(); scrollTo("#story"); }}>
            Our Story
          </a>
          <a href="#faq" onClick={(e) => { e.preventDefault(); scrollTo("#faq"); }}>
            FAQ
          </a>
        </nav>

        <div className="mobile-drawer-footer">
          <a
            className="btn btn-cream btn-block"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            <InstagramIcon />
            <span>Open {INSTAGRAM_HANDLE}</span>
            <ArrowUpRight />
          </a>
        </div>
      </div>

      <main>
        {/* ================= HERO ================= */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-glow hero-glow--a" aria-hidden="true" />
          <div className="hero-glow hero-glow--b" aria-hidden="true" />

          <div className="container hero-grid">
            <div className="hero-copy">
              <Reveal>
                <p className="eyebrow eyebrow--light">
                  <SparkleIcon />
                  <span>Small-batch festive bakehouse · Hyderabad</span>
                </p>
              </Reveal>

              <Reveal delay={80}>
                <h1 id="hero-title">
                  Christmas,
                  <em>baked slowly.</em>
                </h1>
              </Reveal>

              <Reveal delay={140}>
                <p className="hero-lede">
                  Rich spiced plum cake and soft kova walnut cake — baked in small batches,
                  tucked into keepsake tins, and meant to be shared over warm cups and slow evenings.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <div className="hero-cta-row">
                  <a
                    className="btn btn-cream"
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <InstagramIcon />
                    <span>Order on Instagram</span>
                    <ArrowUpRight />
                  </a>

                  <button
                    type="button"
                    className="btn btn-outline-light"
                    onClick={() => scrollTo("#order-note")}
                  >
                    <span>Build your DM note</span>
                  </button>
                </div>
              </Reveal>

              <Reveal delay={260}>
                <ul className="hero-trust-list" aria-label="At a glance">
                  <li>300g &amp; 500g tins</li>
                  <li>Egg &amp; eggless plum cake</li>
                  <li>With or without rum</li>
                </ul>
              </Reveal>
            </div>

            <Reveal delay={160} className="hero-visual">
              <div className="hero-arch-frame">
                <img
                  src={HERO_MEDIA.mainImage}
                  alt={HERO_MEDIA.mainAlt}
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="hero-arch-vignette" aria-hidden="true" />
                <div className="hero-arch-caption">
                  <span>Featured Bake</span>
                  <strong>Rich Plum Cake</strong>
                </div>
              </div>

              <button
                type="button"
                className="hero-peek-card"
                onClick={() => scrollTo("#cake-walnut")}
                aria-label="Scroll to Walnut Cake details"
              >
                <img
                  src={HERO_MEDIA.peekImage}
                  alt={HERO_MEDIA.peekAlt}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <span className="peek-label">Also baking</span>
                  <strong>Walnut Cake</strong>
                  <span className="peek-sub">Kova &amp; crunchy walnuts</span>
                </div>
              </button>
            </Reveal>
          </div>
        </section>

        {/* Seamless infinite marquee */}
        <MarqueeRibbon />

        {/* ================= THE BAKES ================= */}
        <section className="section section-cream" id="menu" aria-labelledby="menu-title">
          <div className="container">
            <Reveal className="section-header">
              <p className="eyebrow">
                <SparkleIcon />
                <span>01 · The Seasonal Menu</span>
              </p>
              <div className="section-header-split">
                <h2 id="menu-title">
                  Two comforting tins.
                  <em> Baked for sharing.</em>
                </h2>
                <p>
                  Every batch is kept small so each cake comes out moist, fragrant, and generously
                  topped. Take a closer look at both festive favourites below.
                </p>
              </div>
            </Reveal>

            <div className="bakes-grid">
              {PRODUCTS.map((product, idx) => (
                <Reveal key={product.id} delay={idx * 100} className="bake-card-wrap">
                  <ProductCard
                    product={product}
                    onCustomize={handleCustomizeCake}
                    plumRum={dmState.plumRum}
                    onChangeRum={handleChangeRum}
                  />
                </Reveal>
              ))}
            </div>

            <Reveal delay={160} className="care-strip">
              {CARE_NOTES.map((note) => (
                <div key={note.title} className="care-item">
                  <SparkleIcon className="care-icon" />
                  <div>
                    <h3>{note.title}</h3>
                    <p>{note.text}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ================= DM NOTE BUILDER ================= */}
        <section className="section section-oat" id="order-note" aria-labelledby="builder-title">
          <div className="container">
            <Reveal className="section-header section-header--center">
              <p className="eyebrow">
                <SparkleIcon />
                <span>02 · Easy Ordering</span>
              </p>
              <h2 id="builder-title">
                Not sure what to message?
                <em> Let us draft it for you.</em>
              </h2>
              <p className="section-header-sub">
                Pick the tins and preferences you’d like, copy the warm note below, and paste it
                right into our Instagram DM. No checkout forms, no accounts needed.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <DmBuilder state={dmState} onChange={setDmState} />
            </Reveal>
          </div>
        </section>

        {/* ================= HOW IT WORKS ================= */}
        <section
          className="section section-burgundy"
          id="how-it-works"
          aria-labelledby="process-title"
        >
          <div className="container process-grid">
            <Reveal className="process-intro">
              <p className="eyebrow eyebrow--light">
                <SparkleIcon />
                <span>03 · How It Works</span>
              </p>
              <h2 id="process-title">
                Good cake.
                <em> Zero checkout maze.</em>
              </h2>
              <p>
                We take every order personally over Instagram DMs — just like chatting with a
                neighbourhood baker about the next warm batch coming out of the oven.
              </p>
              <a
                className="btn btn-cream"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon />
                <span>Visit {INSTAGRAM_HANDLE}</span>
                <ArrowUpRight />
              </a>
            </Reveal>

            <div className="steps-list">
              {PROCESS_STEPS.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 90} className="step-card">
                  <span className="step-num">{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= STORY ================= */}
        <section className="section section-cream" id="story" aria-labelledby="story-title">
          <div className="container story-grid">
            <Reveal className="story-photo-wrap">
              <div className="story-arch">
                <img
                  src={HERO_MEDIA.storyImage}
                  alt={HERO_MEDIA.storyAlt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="story-badge">
                <SparkleIcon />
                <span>Handcrafted in small batches · Hyderabad</span>
              </div>
            </Reveal>

            <Reveal delay={100} className="story-copy">
              <p className="eyebrow">
                <SparkleIcon />
                <span>04 · The Bakehouse</span>
              </p>
              <h2 id="story-title">
                Made with care.
                <em> Shared with joy.</em>
              </h2>
              <p>
                Caroline’s Bakehouse began with a simple idea: festive cakes should feel warm,
                generous, and deeply comforting — never rushed or factory-made.
              </p>
              <p>
                Right here in Hyderabad, each tin is baked thoughtfully in small batches with
                rich spices, luscious dried fruits, kova, and plenty of crunchy nuts. Whether it
                sits at the centre of your own table or arrives as a gift, we hope every slice
                feels like a little pause worth savouring.
              </p>
              <div className="story-signoff">
                <BrandLogo size="md" tone="dark" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="section section-oat" id="faq" aria-labelledby="faq-title">
          <div className="container faq-grid">
            <Reveal className="faq-intro">
              <p className="eyebrow">
                <SparkleIcon />
                <span>05 · Good to Know</span>
              </p>
              <h2 id="faq-title">
                A few quick
                <em> answers.</em>
              </h2>
              <p>
                Have another question about current batches, gifting, or allergies? Send a friendly
                message anytime on Instagram.
              </p>
              <a
                className="text-link text-link--dark"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Message {INSTAGRAM_HANDLE}</span>
                <ArrowUpRight />
              </a>
            </Reveal>

            <Reveal delay={100}>
              <FaqAccordion />
            </Reveal>
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}
        <section className="section section-closing" aria-labelledby="closing-title">
          <div className="container closing-card">
            <div className="closing-glow" aria-hidden="true" />
            <Reveal className="closing-content">
              <p className="eyebrow eyebrow--light">
                <SparkleIcon />
                <span>06 · Ready When You Are</span>
              </p>
              <h2 id="closing-title">
                Your next tin is
                <em> one warm DM away.</em>
              </h2>
              <p>
                Say hello to {INSTAGRAM_HANDLE} to check this week’s batch, sizes, and pickup or
                delivery details in Hyderabad.
              </p>
              <div className="hero-cta-row">
                <a
                  className="btn btn-cream"
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon />
                  <span>Start a DM on Instagram</span>
                  <ArrowUpRight />
                </a>
                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={() => scrollTo("#order-note")}
                >
                  <span>Draft your note first</span>
                </button>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand-col">
            <BrandLogo size="sm" tone="light" />
            <p>Cakes · Loaves · Seasonal Treats · Hyderabad</p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#menu" onClick={(e) => { e.preventDefault(); scrollTo("#menu"); }}>
              The Bakes
            </a>
            <a href="#order-note" onClick={(e) => { e.preventDefault(); scrollTo("#order-note"); }}>
              DM Note
            </a>
            <a href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollTo("#how-it-works"); }}>
              How to Order
            </a>
            <a href="#faq" onClick={(e) => { e.preventDefault(); scrollTo("#faq"); }}>
              FAQ
            </a>
          </nav>

          <a
            className="footer-ig"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Caroline's Bakehouse on Instagram"
          >
            <InstagramIcon />
            <span>{INSTAGRAM_HANDLE}</span>
            <ArrowUpRight />
          </a>
        </div>

        <div className="container footer-bottom">
          <span>Small-batch bakes made with care in Hyderabad.</span>
          <span>Orders confirmed personally via Instagram DM.</span>
        </div>
      </footer>

      {/* Gentle Mobile Floating Action Bar */}
      <div
        className={`mobile-sticky-bar ${showMobileBar && !menuOpen ? "is-visible" : ""}`}
        aria-label="Quick order actions"
      >
        <button
          type="button"
          className="mobile-bar-secondary"
          onClick={() => scrollTo("#order-note")}
        >
          Draft DM
        </button>
        <a
          className="mobile-bar-primary"
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <InstagramIcon />
          <span>Order on IG</span>
          <ArrowUpRight />
        </a>
      </div>
    </div>
  );
}
