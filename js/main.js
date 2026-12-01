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
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var organization = String(data.get("organization") || "").trim();
    var role = String(data.get("role") || "").trim();
    var sector = String(data.get("sector") || "").trim();
    var message = String(data.get("message") || "").trim();

    var label = function (attr, fallback) {
      return form.getAttribute(attr) || fallback;
    };
    var lines = [
      label("data-label-name", "Name") + ": " + name,
      label("data-label-organization", "Organization") + ": " + organization,
      label("data-label-role", "Role") + ": " + (role || label("data-label-role-empty", "Not given")),
      label("data-label-sector", "Sector") + ": " + sector,
      "",
      message
    ];

    var href =
      "mailto:info@aionium.eu?subject=" +
      encodeURIComponent("Aionium — " + organization) +
      "&body=" +
      encodeURIComponent(lines.join("\n"));

    if (status) {
      var address = document.createElement("span");
      address.className = "notranslate";
      address.translate = false;
      address.textContent = "info@aionium.eu";
      status.replaceChildren(
        document.createTextNode(label("data-status-before", "Opening your email application, addressed to ")),
        address,
        document.createTextNode(label("data-status-after", "."))
      );
    }
    window.location.href = href;
  });
})();
