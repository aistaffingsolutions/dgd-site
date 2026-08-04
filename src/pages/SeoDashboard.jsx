import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import "./SeoDashboard.css";

const PAGE_DEFAULTS = {
  home: {
    label: "Home — /",
    title: "Doing Good Digitally — AI Spiritual Companion for Catholic Parishes in Ireland",
    description: "Doing Good Digitally brings Eli to your parish — a Scripture-based AI spiritual companion available 24/7 on your church website. Serving parishes across Ireland.",
    keyword: "Catholic parish Ireland, AI spiritual companion, parish website Ireland",
  },
  mission: {
    label: "Our Mission — /mission",
    title: "Our Mission — Doing Good Digitally",
    description: "Built on faith, rooted in Scripture. Doing Good Digitally exists to reach the people too afraid to walk through a church door and give them a first step toward God.",
    keyword: "faith technology Ireland, Catholic digital mission, parish outreach",
  },
  eli: {
    label: "Meet Eli — /eli",
    title: "Meet Eli — Scripture-Based AI Companion for Your Parish Website",
    description: "Eli lives on your parish website and is available day and night — private, compassionate, rooted in Scripture. From €40 per week — or €35 per parish in a bundle of 6 or more.",
    keyword: "parish AI Ireland, Catholic chatbot Ireland, Scripture companion",
  },
};

const SCHEMA_TYPES = [
  { key: "Organization", present: false, note: "Tells Google who you are — name, URL, logo, contact details." },
  { key: "WebSite", present: false, note: "Enables the Google search box in search results. Simple and high-value." },
  { key: "SoftwareApplication", present: false, note: "Marks Eli as an AI app — helps Google categorise what it is." },
  { key: "FAQPage", present: false, note: "Common Q&A shown directly in search results — high click-through rate." },
];

function charStatus(val, min, max) {
  const len = (val || "").length;
  if (len === 0) return "empty";
  if (len < min) return "short";
  if (len > max) return "long";
  return "good";
}

function CharCount({ value, min, max }) {
  const len = (value || "").length;
  const status = charStatus(value, min, max);
  const label = {
    empty: "empty",
    short: `too short — min ${min}`,
    long: "too long",
    good: "✓",
  }[status];
  return (
    <span className={`seo-charcount seo-charcount--${status}`}>
      {len} / {max} — {label}
    </span>
  );
}

export default function SeoDashboard() {
  const [password, setPassword] = useState(() => sessionStorage.getItem("dgd_dash_pw") || "");
  const [authed, setAuthed] = useState(false);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("analytics");

  const [pages, setPages] = useState(PAGE_DEFAULTS);
  const [health, setHealth] = useState({ searchConsole: false, mobile: false, sitemap: false });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const intervalRef = useRef(null);

  async function fetchStats(pw) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/analytics", { headers: { "x-dashboard-password": pw } });
      if (res.status === 401) {
        setError("Wrong password.");
        setAuthed(false);
        sessionStorage.removeItem("dgd_dash_pw");
        return false;
      }
      if (!res.ok) throw new Error();
      const json = await res.json();
      setStats(json);
      setAuthed(true);
      sessionStorage.setItem("dgd_dash_pw", pw);
      return true;
    } catch {
      setError("Could not load stats. Try again.");
      return false;
    } finally {
      setLoading(false);
    }
  }

  async function fetchSeo(pw) {
    try {
      const res = await fetch("/api/seo", { headers: { "x-dashboard-password": pw } });
      if (!res.ok) return;
      const json = await res.json();
      if (json.pages) setPages(p => ({ ...p, ...json.pages }));
      if (json.health) setHealth(h => ({ ...h, ...json.health }));
    } catch {}
  }

  async function saveSeo() {
    setSaving(true);
    setSaved(false);
    try {
      await fetch("/api/seo", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-dashboard-password": password },
        body: JSON.stringify({ pages, health }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch {}
    setSaving(false);
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify({ pages, health }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "seo-config.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  useEffect(() => {
    if (password) {
      fetchStats(password).then(ok => { if (ok) fetchSeo(password); });
    }
  }, []);

  useEffect(() => {
    if (!authed) return;
    intervalRef.current = setInterval(() => fetchStats(password), 30000);
    return () => clearInterval(intervalRef.current);
  }, [authed]);

  function handleSubmit(e) {
    e.preventDefault();
    fetchStats(password).then(ok => { if (ok) fetchSeo(password); });
  }

  function signOut() {
    sessionStorage.removeItem("dgd_dash_pw");
    setAuthed(false);
    setStats(null);
    setPassword("");
  }

  function updatePage(key, field, value) {
    setPages(p => ({ ...p, [key]: { ...p[key], [field]: value } }));
  }

  return (
    <>
      <Helmet>
        <title>Admin Dashboard — Doing Good Digitally</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {!authed ? (
        <div className="dash dash--login">
          <div className="dash__login">
            <h1 className="dash__title">Dashboard</h1>
            <form onSubmit={handleSubmit} className="dash__form">
              <input
                type="password"
                className="dash__pw-input"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoFocus
              />
              <button type="submit" className="dash__btn" disabled={loading}>
                {loading ? "Checking…" : "Enter"}
              </button>
            </form>
            {error && <p className="dash__error">{error}</p>}
          </div>
        </div>
      ) : (
        <div className="dash dash--authed">
          {/* Admin bar */}
          <div className="dash__admin-bar">
            <span>Admin — Internal Use Only</span>
            <button className="dash__signout-sm" onClick={signOut}>Sign out</button>
          </div>

          {/* Tab bar */}
          <div className="dash__tabs">
            <button
              className={`dash__tab${tab === "analytics" ? " dash__tab--active" : ""}`}
              onClick={() => setTab("analytics")}
            >
              Analytics
            </button>
            <button
              className={`dash__tab${tab === "seo" ? " dash__tab--active" : ""}`}
              onClick={() => setTab("seo")}
            >
              SEO Admin
            </button>
          </div>

          <div className="dash__content">

            {/* ── Analytics tab ──────────────────────────────── */}
            {tab === "analytics" && (
              <>
                <div className="dash__header">
                  <h1 className="dash__title">Analytics</h1>
                  <p className="dash__refresh">Refreshes every 30 seconds</p>
                </div>
                {stats && (
                  <div className="dash__grid">
                    <div className="dash__card">
                      <p className="dash__label">On Site Now</p>
                      <p className="dash__value dash__value--green">{stats.onlineNow}</p>
                    </div>
                    <div className="dash__card">
                      <p className="dash__label">Total Conversations</p>
                      <p className="dash__value">{stats.totalConversations.toLocaleString()}</p>
                    </div>
                    <div className="dash__card">
                      <p className="dash__label">Total Exchanges</p>
                      <p className="dash__value">{stats.totalExchanges.toLocaleString()}</p>
                    </div>
                    <div className="dash__card">
                      <p className="dash__label">Avg Exchanges / Conversation</p>
                      <p className="dash__value">{stats.avgExchangesPerConversation}</p>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* ── SEO Admin tab ───────────────────────────────── */}
            {tab === "seo" && (
              <div className="seo-admin">
                <div className="seo-admin__header">
                  <h1 className="dash__title">SEO Admin</h1>
                  <div className="seo-admin__actions">
                    <button className="seo-btn seo-btn--export" onClick={exportJson}>
                      Export JSON
                    </button>
                    <button className="seo-btn seo-btn--save" onClick={saveSeo} disabled={saving}>
                      {saving ? "Saving…" : saved ? "Saved ✓" : "Save Changes"}
                    </button>
                  </div>
                </div>

                {/* Meta Editor */}
                <section className="seo-section">
                  <h2 className="seo-section__title">Meta Editor</h2>
                  <p className="seo-section__note">
                    Edit titles, descriptions, and target keywords for each page. Titles should be 50–60 characters. Descriptions 150–160.
                    Save here then ask your developer to apply changes to the site code.
                  </p>
                  {Object.entries(pages).map(([key, page]) => (
                    <div key={key} className="seo-page">
                      <h3 className="seo-page__label">{page.label}</h3>

                      <div className="seo-field">
                        <div className="seo-field__header">
                          <label className="seo-label">Page Title</label>
                          <CharCount value={page.title} min={50} max={60} />
                        </div>
                        <input
                          className="seo-input"
                          type="text"
                          value={page.title}
                          onChange={e => updatePage(key, "title", e.target.value)}
                        />
                      </div>

                      <div className="seo-field">
                        <div className="seo-field__header">
                          <label className="seo-label">Meta Description</label>
                          <CharCount value={page.description} min={150} max={160} />
                        </div>
                        <textarea
                          className="seo-textarea"
                          value={page.description}
                          onChange={e => updatePage(key, "description", e.target.value)}
                          rows={3}
                        />
                      </div>

                      <div className="seo-field">
                        <div className="seo-field__header">
                          <label className="seo-label">Target Keyword / Phrase</label>
                        </div>
                        <input
                          className="seo-input"
                          type="text"
                          value={page.keyword}
                          onChange={e => updatePage(key, "keyword", e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </section>

                {/* Schema Status */}
                <section className="seo-section">
                  <h2 className="seo-section__title">Structured Data / Schema</h2>
                  <p className="seo-section__note">
                    Schema markup tells Google exactly what your site is and what it does. None of these are currently implemented on dgd.ie — ask your developer to add them.
                  </p>
                  <div className="seo-checklist">
                    {SCHEMA_TYPES.map(s => (
                      <div key={s.key} className="seo-check">
                        <span className="seo-check__icon">{s.present ? "✅" : "⚠️"}</span>
                        <div className="seo-check__body">
                          <strong>{s.key}</strong>
                          <p>{s.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Health Checklist */}
                <section className="seo-section">
                  <h2 className="seo-section__title">SEO Health</h2>
                  <div className="seo-checklist">

                    <div className="seo-check">
                      <span className="seo-check__icon">✅</span>
                      <div className="seo-check__body">
                        <strong>Image alt text</strong>
                        <p>All graphics on dgd.ie are inline SVGs with <code>aria-hidden</code> or <code>aria-label</code>. No missing alt text.</p>
                      </div>
                    </div>

                    <label className="seo-check seo-check--toggle">
                      <input
                        type="checkbox"
                        checked={health.sitemap}
                        onChange={e => setHealth(h => ({ ...h, sitemap: e.target.checked }))}
                      />
                      <span className="seo-check__icon">{health.sitemap ? "✅" : "⚠️"}</span>
                      <div className="seo-check__body">
                        <strong>Sitemap.xml + robots.txt</strong>
                        <p>A sitemap helps Google discover all your pages. Tick once both are live.</p>
                      </div>
                    </label>

                    <label className="seo-check seo-check--toggle">
                      <input
                        type="checkbox"
                        checked={health.searchConsole}
                        onChange={e => setHealth(h => ({ ...h, searchConsole: e.target.checked }))}
                      />
                      <span className="seo-check__icon">{health.searchConsole ? "✅" : "⚠️"}</span>
                      <div className="seo-check__body">
                        <strong>Google Search Console verified</strong>
                        <p>
                          Lets Google tell you about indexing issues and search traffic.{" "}
                          <a href="https://search.google.com/search-console/welcome" target="_blank" rel="noopener noreferrer">
                            Open Search Console →
                          </a>
                        </p>
                      </div>
                    </label>

                    <label className="seo-check seo-check--toggle">
                      <input
                        type="checkbox"
                        checked={health.mobile}
                        onChange={e => setHealth(h => ({ ...h, mobile: e.target.checked }))}
                      />
                      <span className="seo-check__icon">{health.mobile ? "✅" : "⚠️"}</span>
                      <div className="seo-check__body">
                        <strong>Mobile responsiveness confirmed</strong>
                        <p>Tick after testing on a real phone or Chrome DevTools mobile mode.</p>
                      </div>
                    </label>

                    <div className="seo-check">
                      <span className="seo-check__icon">⚡</span>
                      <div className="seo-check__body">
                        <strong>Page load speed</strong>
                        <p>
                          <a href="https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fdgd.ie" target="_blank" rel="noopener noreferrer">
                            Run PageSpeed Insights for dgd.ie →
                          </a>
                        </p>
                      </div>
                    </div>

                  </div>
                </section>

                {/* Quick Links */}
                <section className="seo-section">
                  <h2 className="seo-section__title">Quick Links</h2>
                  <div className="seo-links">
                    <a href="https://search.google.com/search-console/welcome" target="_blank" rel="noopener noreferrer" className="seo-link">
                      <span className="seo-link__icon">🔍</span>
                      <div>
                        <strong>Google Search Console</strong>
                        <p>Index your site, view search queries, fix crawl errors</p>
                      </div>
                    </a>
                    <a href="https://business.google.com/" target="_blank" rel="noopener noreferrer" className="seo-link">
                      <span className="seo-link__icon">📍</span>
                      <div>
                        <strong>Google Business Profile</strong>
                        <p>Manage how Doing Good Digitally appears on Google Maps</p>
                      </div>
                    </a>
                    <a href="https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fdgd.ie" target="_blank" rel="noopener noreferrer" className="seo-link">
                      <span className="seo-link__icon">⚡</span>
                      <div>
                        <strong>PageSpeed Insights — dgd.ie</strong>
                        <p>Performance score, Core Web Vitals, mobile rating</p>
                      </div>
                    </a>
                  </div>
                </section>

              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
}
