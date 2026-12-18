const PAGE_URL = "https://d2ol7oe51mr4n9.cloudfront.net/user_3N7ArmscewcZExH2DHXyRAoR9SK/222c4444-9720-4f2d-9f43-904a13fa0481.html";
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