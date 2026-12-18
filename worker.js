const PAGE_URL = "https://d2ol7oe51mr4n9.cloudfront.net/user_3N7ArmscewcZExH2DHXyRAoR9SK/c3139d3b-a76a-4a82-9a4c-07f12af31279.html";
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/favicon.ico") return new Response(null, { status: 204 });
    const upstream = await fetch(PAGE_URL, { cf: { cacheTtl: 300, cacheEverything: true } });
    const headers = new Headers(upstream.headers);
    headers.set("content-type", "text/html; charset=utf-8");
    headers.set("cache-control", "public, max-age=300");
    headers.set("x-content-type-options", "nosniff");
    return new Response(upstream.body, { status: upstream.status, headers });
  }
};