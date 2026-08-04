// In-memory store — persists for serverless instance lifetime.
// Good enough for a low-traffic internal tool; add Upstash Redis for true persistence.
let store = null;

const DEFAULTS = {
  pages: {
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
  },
  health: {
    searchConsole: false,
    mobile: false,
    sitemap: false,
  },
};

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-dashboard-password");

  if (req.method === "OPTIONS") return res.status(200).end();

  const pw = req.headers["x-dashboard-password"] || "";
  const expected = process.env.DASHBOARD_PASSWORD || "dgd2026";
  if (pw !== expected) return res.status(401).json({ error: "Unauthorized" });

  if (!store) store = JSON.parse(JSON.stringify(DEFAULTS));

  if (req.method === "GET") return res.status(200).json(store);

  if (req.method === "POST") {
    const body = req.body || {};
    if (body.pages) store.pages = { ...store.pages, ...body.pages };
    if (body.health) store.health = { ...store.health, ...body.health };
    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ error: "Method not allowed" });
}
