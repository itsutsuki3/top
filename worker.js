const SUBSITE_PREFIX = "/shikishimap";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === SUBSITE_PREFIX) {
      url.pathname = `${SUBSITE_PREFIX}/`;
      return Response.redirect(url, 308);
    }

    if (url.pathname.startsWith(`${SUBSITE_PREFIX}/`)) {
      url.pathname = url.pathname.slice(SUBSITE_PREFIX.length) || "/";
      return env.SHIKISHIMAP.fetch(new Request(url, request));
    }

    return env.ASSETS.fetch(request);
  }
};
