
import { handleYuki, json } from "./yuki.js";

// Replaces vercel.json rewrites:
//   /        -> login.html
//   /u/:name -> index.html
// Everything else is served as a static file from /public.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;

    if (p === "/api/yuki") {
      if (request.method !== "POST") {
        return json(405, { error: "Method not allowed" });
      }
      return handleYuki(request, env);
    }

    if (p === "/") {
      return env.ASSETS.fetch(new Request(new URL("/login.html", url), request));
    }

    if (p.startsWith("/u/")) {
      return env.ASSETS.fetch(new Request(new URL("/index.html", url), request));
    }

    return env.ASSETS.fetch(request);
  }
};
