import { getStore } from "@netlify/blobs";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, x-dashboard-password",
};

export const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers: CORS, body: "" };
  }

  const password = event.headers["x-dashboard-password"];
  const expected = process.env.DASHBOARD_PASSWORD || "dgd2026";

  if (password !== expected) {
    return {
      statusCode: 401,
      headers: CORS,
      body: JSON.stringify({ error: "Unauthorized" }),
    };
  }

  try {
    const analyticsStore = getStore("analytics");
    const presenceStore = getStore("presence");

    const stats = await analyticsStore.get("stats", { type: "json" }) ||
      { totalExchanges: 0, totalConversations: 0, conversationCounts: {} };

    const sessions = await presenceStore.get("sessions", { type: "json" }) || {};

    const cutoff = Date.now() - 5 * 60 * 1000;
    const onlineNow = Object.values(sessions).filter(ts => ts > cutoff).length;

    const avgExchanges = stats.totalConversations > 0
      ? (stats.totalExchanges / stats.totalConversations).toFixed(1)
      : "0";

    return {
      statusCode: 200,
      headers: { ...CORS, "Content-Type": "application/json" },
      body: JSON.stringify({
        totalExchanges: stats.totalExchanges,
        totalConversations: stats.totalConversations,
        avgExchangesPerConversation: Number(avgExchanges),
        onlineNow,
      }),
    };
  } catch (e) {
    return {
      statusCode: 500,
      headers: CORS,
      body: JSON.stringify({ error: "Failed to read analytics" }),
    };
  }
};
