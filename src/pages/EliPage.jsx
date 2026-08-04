import { Helmet } from "react-helmet-async";
import EliChat from "../components/EliChat.jsx";
import SacredBackdrop from "../components/SacredBackdrop.jsx";
import "./EliPage.css";

export default function EliPage() {
  return (
    <>
      <Helmet>
        <title>Meet Eli — Scripture-Based AI Companion for Your Parish Website</title>
        <meta name="description" content="Eli lives on your parish website and is available day and night — private, compassionate, rooted in Scripture. From €40 per week — or €35 per parish in a bundle of 6 or more. Get Eli for your parish today." />
        <meta name="keywords" content="parish AI Ireland, Catholic chatbot Ireland, Scripture companion, church website Ireland, parish digital companion" />
        <link rel="canonical" href="https://dgd.ie/eli" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Meet Eli — Scripture-Based AI Companion for Your Parish Website" />
        <meta property="og:description" content="Eli lives on your parish website and is available day and night — private, compassionate, rooted in Scripture. From €40 per week — or €35 per parish in a bundle of 6 or more. Get Eli for your parish today." />
        <meta property="og:url" content="https://dgd.ie/eli" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Doing Good Digitally" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Meet Eli — Scripture-Based AI Companion for Your Parish Website" />
        <meta name="twitter:description" content="Eli lives on your parish website and is available day and night — private, compassionate, rooted in Scripture. From €40 per week — or €35 per parish in a bundle of 6 or more. Get Eli for your parish today." />
        <link rel="alternate" hrefLang="en-IE" href="https://dgd.ie/eli" />
      </Helmet>

      {/* Intro section */}
      <section className="eli-hero sacred" aria-labelledby="eli-heading">
        <SacredBackdrop />
        <div className="sacred-seam" aria-hidden="true" />

        <div className="container eli-hero__inner">
          <span className="eyebrow eyebrow--on-ink" data-reveal>Your parish companion</span>
          <h1 id="eli-heading" className="eli-hero__headline" data-reveal style={{ "--reveal-delay": "80ms" }}>
            Meet <span className="text-gradient-gold">Eli</span>
          </h1>
          <p className="eli-hero__sub" data-reveal style={{ "--reveal-delay": "150ms" }}>
            Discover what Scripture says for your moment.
          </p>

          <ul className="eli-hero__benefits" data-reveal style={{ "--reveal-delay": "220ms" }} aria-label="Key benefits">
            <li><HeroCheck /> Available any time — day or night</li>
            <li><HeroCheck /> Completely private — no account needed</li>
            <li><HeroCheck /> Rooted in Scripture and Catholic tradition</li>
          </ul>
        </div>
      </section>

      {/* Live demo */}
      <section className="eli-demo" aria-labelledby="demo-heading">
        <div className="container eli-demo__inner">
          <span className="eyebrow eyebrow--center" data-reveal>Live demo</span>
          <h2 id="demo-heading" className="eli-demo__heading" data-reveal>Try Eli now</h2>
          <p className="eli-demo__sub" data-reveal>This is exactly what your parishioners will experience.</p>

          {/*
            The chat interface is marked aria-hidden="false" for accessibility
            but we add a meta noindex on the page's demo wrapper to keep
            conversation content out of search engine indices.
          */}
          <div
            className="eli-demo__chat-wrap"
            data-noindex="true"
            data-reveal
            role="region"
            aria-label="Eli chat demo"
          >
            <EliChat />
          </div>
        </div>
      </section>
    </>
  );
}

function HeroCheck() {
  return (
    <svg className="eli-check" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="currentColor" opacity="0.16" />
      <path d="M7 12.5l3.2 3.2L17 8.8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
