(function () {
  "use strict";

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });

  // Services dropdown (click + hover on desktop, keyboard friendly)
  document.querySelectorAll(".has-dropdown").forEach(function (item) {
    var btn = item.querySelector("button");
    var hoverable = window.matchMedia("(hover: hover) and (min-width: 961px)");
    function set(open) {
      item.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    }
    btn.addEventListener("click", function () {
      // with a mouse, hover already opened it; a click shouldn't toggle it shut
      set(hoverable.matches ? true : !item.classList.contains("open"));
    });
    item.addEventListener("mouseenter", function () { if (hoverable.matches) set(true); });
    item.addEventListener("mouseleave", function () { if (hoverable.matches) set(false); });
    item.querySelector(".dropdown").addEventListener("click", function (e) {
      if (e.target.closest("a")) set(false);
    });
    item.addEventListener("focusout", function (e) {
      if (!item.contains(e.relatedTarget)) set(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && item.classList.contains("open")) { set(false); btn.focus(); }
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); toggle.focus(); }
  });

  // FAQ accordion (one open at a time)
  var questions = document.querySelectorAll(".faq-q");
  questions.forEach(function (q) {
    q.addEventListener("click", function () {
      var open = q.getAttribute("aria-expanded") === "true";
      questions.forEach(function (o) { o.setAttribute("aria-expanded", "false"); });
      q.setAttribute("aria-expanded", String(!open));
    });
  });

  // Reveal on scroll
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
