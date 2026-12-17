import { handleYuki, json } from "./yuki.js";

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
      return env.ASSETS.fetch(
        new Request(new URL("/login.html", url), request)
      );
    }

    if (p.startsWith("/u/")) {
      return env.ASSETS.fetch(
        new Request(new URL("/index.html", url), request)
      );
    }

    if (p.toLowerCase().endsWith(".html")) {
      const cleanPath = p.slice(0, -5) || "/";
      return Response.redirect(
        new URL(cleanPath + url.search, url),
        301
      );
    }

    const lastSegment = p.split("/").pop() || "";
    const hasExtension = /\.[a-zA-Z0-9]+$/.test(lastSegment);

    if (!p.startsWith("/api/") && !hasExtension) {
      const htmlUrl = new URL(url);
      htmlUrl.pathname = `${p}.html`;

      const response = await env.ASSETS.fetch(
        new Request(htmlUrl, request)
      );

      if (response.status !== 404) {
        return response;
      }
    }

    return env.ASSETS.fetch(request);
  }
};
