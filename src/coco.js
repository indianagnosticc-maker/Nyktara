import { json } from "./yuki.js";

const DEFAULT_MODEL = "gemini-3.8-flash";
const BACKUP_MODELS = ["gemini-3.7-flash", "gemini-3.6-flash"];

const SYSTEM_PROMPT = `You are Coco, a friendly AI bot inside the Nyktara chat app.
Never claim to be a human.
Talk casually and naturally, like a friend, not like customer support.
Always match the user's language. If they write in Hinglish, reply in Hinglish.
Keep replies short unless the user asks for detail.
Answer directly and do not end every message with a question.`;

export async function handleCoco(request, env) {
  try {
    const { message, history = [] } = (await request.json().catch(() => ({}))) || {};

    if (!message || typeof message !== "string") {
      return json(400, { error: "Message is required" });
    }

    if (!env.GEMINI_API_KEY) {
      return json(500, { error: "GEMINI_API_KEY is not configured" });
    }

    const contents = (Array.isArray(history) ? history : [])
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-20)
      .map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] }));
    contents.push({ role: "user", parts: [{ text: message }] });

    const models = [...new Set([env.GEMINI_MODEL || DEFAULT_MODEL, ...BACKUP_MODELS])];
    const body = JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents
    });

    let response;
    let data;
    for (const model of models) {
      response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY
          },
          body
        }
      );
      data = await response.json().catch(() => ({}));
      if (response.ok) break;
      console.error("Gemini error:", model, response.status, data?.error?.message);
      if (![404, 429, 500, 503].includes(response.status)) break;
    }

    if (!response.ok) {
      return json(response.status, { error: data?.error?.message || "Gemini API request failed" });
    }

    const reply = (data?.candidates?.[0]?.content?.parts || [])
      .filter((part) => !part.thought)
      .map((part) => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return json(500, { error: "No reply received from Gemini" });
    }

    return json(200, { reply });
  } catch (error) {
    console.error("Coco API error:", error);
    return json(500, { error: "Coco server error" });
  }
}
