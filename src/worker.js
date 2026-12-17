
import { handleYuki, json } from "./yuki.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;

    // API
    if (p === "/api/yuki") {
      if (request.method !== "POST") {
        return json(405, {
          error: "Method not allowed"
        });
      }

      return handleYuki(request, env);
    }

    // Login page
    if (p === "/") {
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

    // All other static files
    return env.ASSETS.fetch(request);
  }
};
