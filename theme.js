// Theme switch: light/dark, stored locally. Switch sits before the menu button, menu stays rightmost.
(function () {
  function init() {
  var btn = document.getElementById("themeBtn");
  var header = document.querySelector("header");
  var toggle = header && header.querySelector(".n15-toggle");
  if (header && btn && toggle) { header.appendChild(btn); header.appendChild(toggle); }
  function apply(dark) {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    if (btn) {
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
    try { localStorage.setItem("vibeproof-theme", dark ? "dark" : "light"); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem("vibeproof-theme"); } catch (e) {}
  apply(saved === "dark");
  if (btn) btn.addEventListener("click", function () {
    apply(document.documentElement.getAttribute("data-theme") !== "dark");
  });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
