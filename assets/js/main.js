/* Theme toggle + mobile nav. Kept tiny and dependency-free. */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---- theme ---- */
  function applyStored() {
    try {
      var saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
    } catch (e) { /* storage may be blocked; system preference still applies */ }
  }
  applyStored();

  function currentTheme() {
    var attr = root.getAttribute("data-theme");
    if (attr) return attr;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.querySelector(".theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var next = currentTheme() === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        toggle.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
        try { localStorage.setItem("theme", next); } catch (e) {}
      });
    }

    /* ---- mobile nav ---- */
    var navBtn = document.querySelector(".nav-toggle");
    var navLinks = document.getElementById("nav-links");
    if (navBtn && navLinks) {
      navBtn.addEventListener("click", function () {
        var open = navLinks.classList.toggle("open");
        navBtn.setAttribute("aria-expanded", String(open));
      });
      navLinks.addEventListener("click", function (e) {
        if (e.target.tagName === "A") {
          navLinks.classList.remove("open");
          navBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    /* ---- current year ---- */
    var y = document.querySelector("[data-year]");
    if (y) y.textContent = String(new Date().getFullYear());

    /* ---- swap monogram for a real portrait if one is present ---- */
    var portrait = document.querySelector(".portrait[data-photo]");
    if (portrait) {
      var src = portrait.getAttribute("data-photo");
      var probe = new Image();
      probe.onload = function () {
        portrait.innerHTML = "";
        probe.alt = portrait.getAttribute("data-alt") || "Portrait";
        portrait.appendChild(probe);
      };
      probe.src = src;
    }
  });
})();
