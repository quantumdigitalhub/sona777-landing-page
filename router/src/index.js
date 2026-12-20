// Serves the Madhur 777 landing page (Cloudflare Pages project madhur777-landing)
// on the API domain. Only the landing's own paths are routed here (see
// wrangler.jsonc); everything else, /api included, never reaches this worker.
const LANDING = "https://madhur777-landing.pages.dev";

export default {
  async fetch(request) {
    const url = new URL(request.url);

    // The Laravel chart pages are /charts/<numeric id> and /charts/shared/<token>;
    // the landing's are /charts and /charts/<slug like main-132>. The app opens
    // the former, so those go on to the backend untouched.
    if (/^\/charts\/(\d+|shared\/)/.test(url.pathname)) {
      return fetch(request);
    }

    const upstream = new Request(LANDING + url.pathname + url.search, request);
    return fetch(upstream);
  },
};
