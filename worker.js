// AETherealm R2 package mirror: plain HTTP + HTTPS, no redirects, CORS *.
export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,HEAD,OPTIONS" } });
    }
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("method not allowed\n", { status: 405 });
    const key = decodeURIComponent(new URL(request.url).pathname.replace(/^\/+/, "")) || "repo.idx";
    if (key.includes("..")) return new Response("not found\n", { status: 404 });
    const obj = await env.BUCKET.get(key);
    if (!obj) return new Response("not found\n", { status: 404, headers: { "Access-Control-Allow-Origin": "*" } });
    const headers = {
      "Content-Type": obj.httpMetadata?.contentType || (key.endsWith(".json") ? "application/json" : "application/octet-stream"),
      "Content-Length": String(obj.size),
      "Cache-Control": "public, max-age=300",
      "Access-Control-Allow-Origin": "*",
    };
    return new Response(request.method === "HEAD" ? null : obj.body, { status: 200, headers });
  },
};
