import { getStore } from "@netlify/blobs";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export const handler = async (event) => {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers: CORS, body: "" };
  }

  let sessionId;
  try {
    ({ sessionId } = JSON.parse(event.body || "{}"));
  } catch {
    return { statusCode: 400, headers: CORS, body: "" };
  }

  if (!sessionId) return { statusCode: 400, headers: CORS, body: "" };

  try {
    const store = getStore("presence");
    const sessions = await store.get("sessions", { type: "json" }) || {};

    sessions[sessionId] = Date.now();

    // Prune sessions older than 10 minutes
    const cutoff = Date.now() - 10 * 60 * 1000;
    for (const [id, ts] of Object.entries(sessions)) {
      if (ts < cutoff) delete sessions[id];
    }

    await store.set("sessions", JSON.stringify(sessions));
  } catch {
    // Presence failure is silent — never block the user
  }

  return { statusCode: 200, headers: CORS, body: "" };
};
