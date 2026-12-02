const DISCOVERY_TYPES = {
  "/robots.txt": "text/plain; charset=utf-8",
  "/llms.txt": "text/plain; charset=utf-8",
  "/sitemap.xml": "application/xml; charset=utf-8",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Pass /khalas and /khalas/ through. Rewriting them to /khalas/index.html
    // makes asset html_handling redirect back to /khalas/ in a loop.
    const assetResponse = await env.ASSETS.fetch(request);
    const contentType = DISCOVERY_TYPES[url.pathname];
    if (!contentType) return assetResponse;

    const headers = new Headers(assetResponse.headers);
    headers.set("content-type", contentType);
    return new Response(assetResponse.body, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers,
    });
  },
};
