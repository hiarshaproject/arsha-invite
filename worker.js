export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/invite") {
      url.pathname = "/";
    } else if (url.pathname.startsWith("/invite/")) {
      url.pathname = url.pathname.slice("/invite".length);
    }
    if (!url.pathname.endsWith("/") && !url.pathname.includes(".")) {
      url.pathname += "/";
    }
    return env.ASSETS.fetch(new Request(url, request));
  }
};
