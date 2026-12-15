(function () {
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    var sync = function () {
      toggle.setAttribute("aria-expanded", toggle.checked ? "true" : "false");
    };
    toggle.addEventListener("change", sync);
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.checked = false;
        sync();
      });
    });
  }

  var flower = document.querySelector(".hero-flower");
  if (
    flower &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    typeof flower.pauseAnimations === "function"
  ) {
    flower.pauseAnimations();
  }

  var year = document.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  var form = document.getElementById("contact-form");
  if (!form) return;

  var status = document.getElementById("form-status");
  var submitBtn = form.querySelector('button[type="submit"]');

  function label(attr, fallback) {
    return form.getAttribute(attr) || fallback;
  }

  function setStatus(kind, node) {
    if (!status) return;
    status.className = kind ? "is-" + kind : "";
    status.replaceChildren(node);
  }

  function setError() {
    var address = document.createElement("a");
    address.className = "mail notranslate";
    address.translate = false;
    address.href = "mailto:info@aionium.eu";
    address.textContent = "info@aionium.eu";
    var line = document.createDocumentFragment();
    line.append(
      document.createTextNode(label("data-status-error-before", "The message could not be sent. Write to ")),
      address,
      document.createTextNode(label("data-status-error-after", " instead."))
    );
    setStatus("error", line);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var organization = String(data.get("organization") || "").trim();
    var role = String(data.get("role") || "").trim();

    data.set("name", name);
    data.set("email", String(data.get("email") || "").trim());
    data.set("organization", organization);
    data.set("sector", String(data.get("sector") || "").trim());
    data.set("message", String(data.get("message") || "").trim());
    data.set("from_name", name);
    data.set("subject", "Aionium — " + organization);
    if (role) data.set("role", role);
    else data.delete("role");

    if (submitBtn) submitBtn.disabled = true;
    setStatus("pending", document.createTextNode(label("data-status-sending", "Sending…")));

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data
    })
      .then(function (response) {
        return response.json().then(function (body) {
          return response.ok && body && body.success;
        });
      })
      .then(function (ok) {
        if (!ok) {
          setError();
          return;
        }
        form.reset();
        setStatus("success", document.createTextNode(label("data-status-success", "Message sent. We will reply to the address you gave.")));
      })
      .catch(function () {
        setError();
      })
      .then(function () {
        if (submitBtn) submitBtn.disabled = false;
      });
  });
})();
