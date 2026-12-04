/* Roshdy Studio visitor tracking — anonymous, no cookies, no personal data */
(function () {
  if (/^\/roshdy-studio\/admin(\/|$)/.test(location.pathname)) return;
  var EP = "https://studio-track.yllyylyl577.workers.dev/t";
  var vid;
  try {
    vid = localStorage.getItem("rsvid");
    if (!vid) {
      vid = "v" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem("rsvid", vid);
    }
  } catch (e) {
    vid = "v" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  }
  var dev = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "m" : "d";
  var ref = "";
  try {
    if (document.referrer) {
      var h = new URL(document.referrer).hostname;
      if (h && h !== location.hostname) ref = h.replace(/^www\./, "");
    }
  } catch (e) {}
  try {
    var u = new URLSearchParams(location.search).get("utm_source");
    if (u) ref = u;
  } catch (e) {}

  function send(e) {
    var body = JSON.stringify({ e: e, v: vid, p: location.pathname + location.hash, r: ref, d: dev });
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(EP, new Blob([body], { type: "text/plain;charset=utf-8" }));
      } else {
        fetch(EP, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body, keepalive: true, mode: "cors", credentials: "omit" }).catch(function () {});
      }
    } catch (e) {}
  }

  send("view");
  var lastHash = location.hash;
  window.addEventListener("hashchange", function () {
    if (location.hash !== lastHash) { lastHash = location.hash; send("view"); }
  });

  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!a) return;
    var h = a.getAttribute("href") || "";
    if (/wa\.me|whatsapp\.com|api\.whatsapp/i.test(h)) send("wa");
  }, true);

  document.addEventListener("submit", function () { send("form"); }, true);
})();
