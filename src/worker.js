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

    // Existing user profile routing.
    if (p.startsWith("/u/")) {
      return env.ASSETS.fetch(
        new Request(new URL("/index.html", url), request)
      );
    }

    return env.ASSETS.fetch(request);
  }
};
