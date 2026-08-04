import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SacredBackdrop from "../components/SacredBackdrop.jsx";
import "./Home.css";

const WA = "https://wa.me/353874099266?text=Hi%20there%2C%20I%27d%20love%20to%20get%20Eli%20for%20my%20parish%20%F0%9F%99%8F";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Doing Good Digitally — AI Spiritual Companion for Catholic Parishes in Ireland</title>
        <meta name="description" content="Doing Good Digitally brings Eli to your parish — a Scripture-based AI spiritual companion available 24/7 on your church website. Serving parishes across Ireland." />
        <meta name="keywords" content="Catholic parish Ireland, AI spiritual companion, parish website, Scripture based, faith technology Ireland" />
        <link rel="canonical" href="https://dgd.ie/" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Doing Good Digitally — AI Spiritual Companion for Catholic Parishes in Ireland" />
        <meta property="og:description" content="Doing Good Digitally brings Eli to your parish — a Scripture-based AI spiritual companion available 24/7 on your church website. Serving parishes across Ireland." />
        <meta property="og:url" content="https://dgd.ie/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Doing Good Digitally" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Doing Good Digitally — AI Spiritual Companion for Catholic Parishes in Ireland" />
        <meta name="twitter:description" content="Doing Good Digitally brings Eli to your parish — a Scripture-based AI spiritual companion available 24/7 on your church website. Serving parishes across Ireland." />
        <html lang="en-IE" />
        <link rel="alternate" hrefLang="en-IE" href="https://dgd.ie/" />
      </Helmet>

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="hero sacred" aria-labelledby="hero-heading">
        <SacredBackdrop />
        <div className="sacred-seam" aria-hidden="true" />

        <div className="container hero__content">
          <span className="eyebrow eyebrow--on-ink" data-reveal>Faith · Technology · Ireland</span>

          <h1 id="hero-heading" className="hero__headline" data-reveal style={{ "--reveal-delay": "80ms" }}>
            Technology built to<br />
            <span className="text-gradient-gold">serve people.</span>
          </h1>

          <p className="hero__sub" data-reveal style={{ "--reveal-delay": "160ms" }}>
            Doing Good Digitally helps parishes and faith communities reach the people
            who need them most — any time, day or night.
          </p>

          <div className="hero__actions" data-reveal style={{ "--reveal-delay": "240ms" }}>
            <Link to="/eli" className="btn-gold">
              Meet Eli <Arrow />
            </Link>
            <Link to="/mission" className="btn-ghost">Our mission</Link>
          </div>

          <ul className="hero__trust" data-reveal style={{ "--reveal-delay": "320ms" }} aria-label="What Eli offers">
            <li><Dot /> Available 24/7</li>
            <li><Dot /> Completely private</li>
            <li><Dot /> Rooted in Scripture</li>
          </ul>
        </div>

        <a href="#pillars" className="hero__scroll" aria-label="Scroll to learn more">
          <span className="hero__scroll-line" aria-hidden="true" />
        </a>
      </section>

      {/* ── Three pillars ────────────────────────────────── */}
      <section id="pillars" className="pillars" aria-labelledby="pillars-heading">
        <div className="container">
          <div className="section-head" data-reveal>
            <span className="eyebrow">What we stand for</span>
            <h2 id="pillars-heading" className="section-head__title">
              Purpose in every line of code
            </h2>
          </div>

          <div className="pillars__grid">
            <article className="pillar glass-card" data-reveal style={{ "--reveal-delay": "0ms" }}>
              <span className="pillar__icon" aria-hidden="true"><IconFlame /></span>
              <h3 className="pillar__title">Built on faith</h3>
              <p className="pillar__text">We build with purpose, not just profit — technology in service of people.</p>
            </article>
            <article className="pillar glass-card" data-reveal style={{ "--reveal-delay": "90ms" }}>
              <span className="pillar__icon" aria-hidden="true"><IconBook /></span>
              <h3 className="pillar__title">Rooted in Scripture</h3>
              <p className="pillar__text">Every response is grounded in the Word of God and Catholic tradition.</p>
            </article>
            <article className="pillar glass-card" data-reveal style={{ "--reveal-delay": "180ms" }}>
              <span className="pillar__icon" aria-hidden="true"><IconClock /></span>
              <h3 className="pillar__title">Always available</h3>
              <p className="pillar__text">Day or night, in the quietest hours, Eli is there to listen and to guide.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ── Eli intro ────────────────────────────────────── */}
      <section className="eli-intro section-relative" aria-labelledby="eli-intro-heading">
        <div className="wc-blob wc-yellow" style={{ width: 380, height: 280, top: -40, right: -60 }} aria-hidden="true" />
        <div className="wc-blob wc-purple" style={{ width: 300, height: 260, bottom: -40, left: -60 }} aria-hidden="true" />

        <div className="container eli-intro__inner">
          <div className="eli-intro__left" data-reveal>
            <span className="eyebrow">Meet the companion</span>
            <h2 id="eli-intro-heading" className="eli-intro__headline">Introducing Eli</h2>
          </div>

          <div className="eli-intro__body" data-reveal style={{ "--reveal-delay": "120ms" }}>
            <p>
              Eli is an AI spiritual companion that lives on your parish website. Named after the priest
              who sat with Hannah in her deepest moment of distress, Eli listens without judgment, speaks
              with compassion, and grounds every conversation in Scripture.
            </p>
            <p>
              Whether someone is carrying grief, doubt, guilt, or simply searching for answers — Eli is there.
              Any time. Completely private. Always pointing toward hope and toward your parish community.
            </p>
            <Link to="/eli" className="btn-primary">Talk to Eli <Arrow /></Link>
          </div>
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────────── */}
      <section className="pricing" aria-labelledby="pricing-heading">
        <div className="container">
          <div className="section-head section-head--center" data-reveal>
            <span className="eyebrow eyebrow--center">Simple pricing</span>
            <h2 id="pricing-heading" className="section-head__title">Get Eli for your parish</h2>
          </div>

          <div className="pricing__grid">
            {/* Single Parish */}
            <article className="pricing-card glass-card" data-reveal aria-label="Single Parish plan">
              <div className="pricing-card__ribbon pricing-card__ribbon--green">Single Parish</div>
              <div className="pricing-card__body">
                <div className="pricing-card__price">
                  <span className="price-amount">€40</span>
                  <span className="price-period">per week</span>
                </div>
                <p className="price-note">Less than €6 a day</p>
                <ul className="pricing-card__features" aria-label="Plan features">
                  {[
                    "Eli installed on your parish website",
                    "Personalised to your parish and priest",
                    "QR code poster included",
                    "Completely private conversations",
                    "Crisis support built in",
                    "Google review prompt included",
                  ].map((f) => (
                    <li key={f}><Check /> {f}</li>
                  ))}
                </ul>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-primary pricing-card__btn" aria-label="Get Eli for your parish — contact us on WhatsApp">
                  Get Eli for your parish
                </a>
              </div>
            </article>

            {/* Bundle — featured */}
            <article className="pricing-card pricing-card--featured glass-card" data-reveal style={{ "--reveal-delay": "110ms" }} aria-label="Bundle plan">
              <div className="pricing-card__flag">Best value</div>
              <div className="pricing-card__ribbon pricing-card__ribbon--gold">Bundle — 6 or More Parishes</div>
              <div className="pricing-card__body">
                <div className="pricing-card__price">
                  <span className="price-amount">€35</span>
                  <span className="price-period">per parish / week</span>
                </div>
                <p className="price-note">Save €5 per parish every week</p>
                <ul className="pricing-card__features" aria-label="Plan features">
                  {[
                    "Everything in single parish",
                    "Available for any group of 6 or more parishes",
                    "Ideal for a diocese or group of local parishes",
                    "One simple monthly payment per parish",
                  ].map((f) => (
                    <li key={f}><Check gold /> {f}</li>
                  ))}
                </ul>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="btn-gold pricing-card__btn" aria-label="Get the bundle — contact us on WhatsApp">
                  Get in touch
                </a>
              </div>
            </article>
          </div>

          <p className="pricing__summary" data-reveal>
            All prices include setup, installation, your personalised QR code poster, and ongoing support.
          </p>
        </div>
      </section>
    </>
  );
}

/* ── Icons ──────────────────────────────────────────────── */
function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Dot() {
  return (
    <svg width="7" height="7" viewBox="0 0 8 8" aria-hidden="true" className="trust-dot">
      <circle cx="4" cy="4" r="4" fill="currentColor" />
    </svg>
  );
}
function Check({ gold }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={gold ? "feat-check feat-check--gold" : "feat-check"}>
      <circle cx="12" cy="12" r="11" fill="currentColor" opacity="0.12" />
      <path d="M7 12.5l3.2 3.2L17 8.8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconFlame() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3c3 3 5 5.5 5 9a5 5 0 01-10 0c0-1.6.6-2.9 1.6-4 .2 1 .8 1.7 1.6 2 .1-2.4.9-4.6 1.8-7z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}
function IconBook() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 6.5C10.5 5 8 4.5 4.5 5v12c3.5-.5 6 0 7.5 1.5M12 6.5C13.5 5 16 4.5 19.5 5v12c-3.5-.5-6 0-7.5 1.5M12 6.5v12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function IconClock() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
