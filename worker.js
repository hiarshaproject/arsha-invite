export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/invite") {
      url.pathname = "/";
    } else if (url.pathname.startsWith("/invite/")) {
      url.pathname = url.pathname.slice("/invite".length);
    }
    return env.ASSETS.fetch(new Request(url, request));
  }
};
