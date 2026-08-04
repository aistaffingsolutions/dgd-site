import { Helmet } from "react-helmet-async";
import SacredBackdrop from "../components/SacredBackdrop.jsx";
import "./Mission.css";

export default function Mission() {
  return (
    <>
      <Helmet>
        <title>Our Mission — Doing Good Digitally</title>
        <meta name="description" content="Built on faith, rooted in Scripture. Doing Good Digitally exists to reach the people too afraid to walk through a church door and give them a first step toward God." />
        <link rel="canonical" href="https://dgd.ie/mission" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Our Mission — Doing Good Digitally" />
        <meta property="og:description" content="Built on faith, rooted in Scripture. Doing Good Digitally exists to reach the people too afraid to walk through a church door and give them a first step toward God." />
        <meta property="og:url" content="https://dgd.ie/mission" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Doing Good Digitally" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Our Mission — Doing Good Digitally" />
        <meta name="twitter:description" content="Built on faith, rooted in Scripture. Doing Good Digitally exists to reach the people too afraid to walk through a church door and give them a first step toward God." />
        <link rel="alternate" hrefLang="en-IE" href="https://dgd.ie/mission" />
      </Helmet>

      {/* Opening hero */}
      <section className="mission-hero sacred" aria-labelledby="mission-heading">
        <SacredBackdrop />
        <div className="sacred-seam" aria-hidden="true" />

        <div className="container mission-hero__inner">
          <span className="eyebrow eyebrow--on-ink" data-reveal>Our mission</span>
          <h1 id="mission-heading" className="mission-hero__headline" data-reveal style={{ "--reveal-delay": "80ms" }}>
            The Lord changed my life. I believe technology can help
            <span className="text-gradient-gold"> change others.</span>
          </h1>
        </div>
      </section>

      {/* Mission body */}
      <section className="mission-body" aria-label="Our mission">
        <div className="container mission-body__inner">
          <p data-reveal>
            There are people in every parish who want to come back to faith but don't know how to take the first step. They carry shame, doubt, grief — and they carry it alone because they aren't ready to walk through the door. Doing Good Digitally exists to build technology that serves those people.
          </p>
          <p data-reveal>
            We don't build technology for profit. We build it because we believe every person deserves to be heard, every question deserves a compassionate answer, and every parish deserves a presence that never sleeps. Our work is rooted in Scripture, grounded in faith, and built with genuine care for the people it serves.
          </p>
          <p data-reveal>
            Eli is the heart of what we do. Named after the priest who sat with Hannah in her deepest moment of distress and pointed her toward God's peace — Eli is always at the temple. Always listening. Always pointing toward hope.
          </p>
        </div>
      </section>

      {/* Scripture quote */}
      <section className="mission-scripture section-relative" aria-label="Scripture">
        <div className="wc-blob wc-green"  style={{ width: 500, height: 400, top: -80,   left: -100 }} aria-hidden="true" />
        <div className="wc-blob wc-yellow" style={{ width: 380, height: 300, bottom: -60, right: -80 }} aria-hidden="true" />
        <div className="wc-blob wc-purple" style={{ width: 280, height: 220, top: "30%",  right: -40 }} aria-hidden="true" />

        <div className="container mission-scripture__inner">
          <blockquote className="scripture-quote" data-reveal>
            <span className="scripture-mark" aria-hidden="true">“</span>
            <p className="scripture-text">
              Come to me, all you who are weary and burdened, and I will give you rest.
            </p>
            <cite className="scripture-ref">Matthew 11:28</cite>
          </blockquote>
        </div>
      </section>

      {/* Why Eli */}
      <section className="why-eli" aria-labelledby="why-eli-heading">
        <div className="container why-eli__inner">
          <div className="why-eli__heading" data-reveal>
            <span className="eyebrow">The story</span>
            <h2 id="why-eli-heading">Why Eli?</h2>
          </div>
          <div className="why-eli__body">
            <p data-reveal>
              In 1 Samuel, Hannah came to the temple broken, silent, and in deep distress. She was pouring her soul out to God but couldn't even speak aloud — mouthing words with no sound. She was carrying shame and grief so heavy she couldn't voice it.
            </p>
            <p data-reveal>
              Eli the priest watched her. He didn't judge her. He sat with her, blessed her, and sent her away in peace. She left transformed — lighter, hopeful. And God answered her prayer. From her deepest moment of despair came one of Israel's greatest gifts.
            </p>
            <p data-reveal>
              That story is the heart of this product. The person who arrives silent and broken, types into a box, and leaves lighter and pointed toward God. Eli is always at the temple. The door is always open.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="mission-contact section-relative" aria-labelledby="contact-heading">
        <div className="container mission-contact__inner" data-reveal>
          <h2 id="contact-heading" className="mission-contact__heading">
            Want to bring Eli to your parish?
          </h2>
          <a
            href="https://wa.me/353874099266?text=Hi%20there%2C%20I%27d%20love%20to%20get%20Eli%20for%20my%20parish%20%F0%9F%99%8F"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            aria-label="Get in touch on WhatsApp"
          >
            <WhatsAppIcon /> Get in touch on WhatsApp
          </a>
          <p className="mission-contact__note">We respond to every message personally.</p>
        </div>
      </section>
    </>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
