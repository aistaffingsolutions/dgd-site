export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-dashboard-password");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

  const password = req.headers["x-dashboard-password"] || "";
  const expected = process.env.DASHBOARD_PASSWORD || "dgd2026";

  if (password !== expected) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  return res.status(200).json({
    totalExchanges: 0,
    totalConversations: 0,
    avgExchangesPerConversation: 0,
    onlineNow: 0,
  });
}
