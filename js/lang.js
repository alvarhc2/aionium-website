(function () {
  var KEY = "aionium-lang";
  var supported = { en: true, es: true, ca: true };

  function storedLanguage() {
    try {
      var value = localStorage.getItem(KEY);
      return supported[value] ? value : "";
    } catch (err) {
      return "";
    }
  }

  function detectedLanguage() {
    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "en"];
    var i;
    for (i = 0; i < list.length; i++) {
      var base = String(list[i] || "").toLowerCase().split("-")[0];
      if (supported[base]) return base;
    }
    return "en";
  }

  function normalizedPath() {
    var path = location.pathname || "/";
    if (path.length > 1 && path.charAt(path.length - 1) === "/") path = path.slice(0, -1);
    path = path.replace(/\/index\.html$/, "");
    return path === "" ? "/" : path;
  }

  function is404() {
    var path = normalizedPath();
    return path === "/404.html" || path === "/es/404.html" || path === "/ca/404.html";
  }

  function isKnownPage() {
    var path = normalizedPath();
    return path === "/" || path === "/404.html" || path === "/es" || path === "/es/404.html" || path === "/ca" || path === "/ca/404.html";
  }

  function urlFor(lang, bustCache) {
    var base = lang === "en" ? "/" : "/" + lang + "/";
    if (is404()) base += "404.html";
    var url = new URL(base, location.origin);
    if (location.search) {
      new URLSearchParams(location.search).forEach(function (value, key) {
        if (key === "_") return;
        url.searchParams.set(key, value);
      });
    }
    if (bustCache) url.searchParams.set("_", String(Date.now()));
    url.hash = location.hash || "";
    return url.pathname + url.search + url.hash;
  }

  function remember(lang) {
    try {
      localStorage.setItem(KEY, lang);
    } catch (err) {}
  }

  var current = document.documentElement.lang;
  var choice = storedLanguage() || detectedLanguage();
  if (isKnownPage() && supported[current] && choice !== current) {
    location.replace(urlFor(choice, true));
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    var link = target && target.closest ? target.closest(".lang-switch a") : null;
    if (!link) return;
    var lang = link.getAttribute("hreflang");
    if (!supported[lang]) return;
    event.preventDefault();
    remember(lang);
    location.href = urlFor(lang, true);
  });
})();
