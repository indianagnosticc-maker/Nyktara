import { handleYuki, json } from "./yuki.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;

    // API
    if (p === "/api/yuki") {
      if (request.method !== "POST") {
        return json(405, { error: "Method not allowed" });
      }
      return handleYuki(request, env);
    }

    // Real IP + state/city as seen by Cloudflare (cannot be faked by the browser).
    if (p === "/api/geo") {
      const cf = request.cf || {};
      return new Response(
        JSON.stringify({
          ip: request.headers.get("CF-Connecting-IP") || "",
          countryCode: cf.country || "",
          region: cf.region || "",
          regionCode: cf.regionCode || "",
          city: cf.city || "",
          timezone: cf.timezone || ""
        }),
        { headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } }
      );
    }

    // Always keep the extension out of the visible login URL.
    if (p === "/login.html") {
      return Response.redirect(new URL("/login" + url.search, url), 302);
    }

    // Keep old chat URLs working.
    if (p === "/index.html" || p === "/index") {
      return Response.redirect(new URL("/chat" + url.search, url), 302);
    }

    // Root and clean login URL serve the existing login file internally.
    if (p === "/" || p === "/login") {
      return env.ASSETS.fetch(
        new Request(new URL("/login.html", url), request)
      );
    }

    // Clean chat URL serves the existing index file internally.
    if (p === "/chat" || p === "/chat/") {
      return env.ASSETS.fetch(
        new Request(new URL("/index.html", url), request)
      );
    }

    // Existing user profile routing + group invite links (/g/<code>).
    if (p.startsWith("/u/") || p.startsWith("/g/")) {
      return env.ASSETS.fetch(
        new Request(new URL("/index.html", url), request)
      );
    }

    return env.ASSETS.fetch(request);
  }
};
