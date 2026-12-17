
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

    // Redirect login.html to login
    if (p === "/login.html") {
      return Response.redirect(
        new URL("/login" + url.search, url),
        301
      );
    }

    // Redirect index.html and index to chat
    if (p === "/index.html" || p === "/index") {
      return Response.redirect(
        new URL("/chat" + url.search, url),
        302
      );
    }

    // Login page
    if (p === "/" || p === "/login") {
      return env.ASSETS.fetch(
        new Request(new URL("/login.html", url), request)
      );
    }

    // Chat page
    if (p === "/chat" || p === "/chat/") {
      return env.ASSETS.fetch(
        new Request(new URL("/index.html", url), request)
      );
    }

    // User profiles
    if (p.startsWith("/u/")) {
      return env.ASSETS.fetch(
        new Request(new URL("/index.html", url), request)
      );
    }

    return env.ASSETS.fetch(request);
  }
};
