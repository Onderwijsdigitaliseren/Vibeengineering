/* Vibe Engineering — small interaction layer, no dependencies */
(function () {
  "use strict";
  document.documentElement.classList.add("js");
  var cfg = window.VE_CONFIG || { social: {} };

  // Social links from assets/js/config.js (empty value = link hidden)
  document.querySelectorAll("[data-social]").forEach(function (a) {
    var url = (cfg.social || {})[a.getAttribute("data-social")];
    if (url) a.href = url; else a.parentNode.remove();
  });

  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
