/* AniZoryo — lightweight vanilla JS interactions */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Sticky header ---------------- */
  var header = document.querySelector(".site-header");
  var progress = document.querySelector(".scroll-progress");
  var toTop = document.querySelector(".to-top");

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    if (header) header.classList.toggle("scrolled", y > 12);
    if (progress) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + "%";
    }
    if (toTop) toTop.classList.toggle("show", y > 620);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------------- Mobile navigation ---------------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", function (e) {
      if (!links.classList.contains("open")) return;
      if (links.contains(e.target) || toggle.contains(e.target)) return;
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && links.classList.contains("open")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------------- 3D pointer tilt (cards + hero stage) ---------------- */
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!reduceMotion && finePointer) {
    document.querySelectorAll(".tilt").forEach(function (el) {
      var max = parseFloat(el.getAttribute("data-tilt") || "7");
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = "perspective(900px) rotateY(" + (px * max) + "deg) rotateX(" + (-py * max) + "deg) translateY(-4px)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transform = "";
      });
    });

    var stage = document.querySelector(".hero-stage");
    if (stage) {
      var targetX = 0, targetY = 0, curX = 0, curY = 0, raf = null;
      function animateStage() {
        curX += (targetX - curX) * 0.08;
        curY += (targetY - curY) * 0.08;
        stage.style.transform = "rotateY(" + curX + "deg) rotateX(" + curY + "deg)";
        if (Math.abs(targetX - curX) > 0.02 || Math.abs(targetY - curY) > 0.02) {
          raf = requestAnimationFrame(animateStage);
        } else {
          raf = null;
        }
      }
      var hero = document.querySelector(".hero");
      if (hero) {
        hero.addEventListener("pointermove", function (e) {
          var r = stage.getBoundingClientRect();
          var px = (e.clientX - (r.left + r.width / 2)) / r.width;
          var py = (e.clientY - (r.top + r.height / 2)) / r.height;
          targetX = Math.max(-9, Math.min(9, px * 16));
          targetY = Math.max(-7, Math.min(7, -py * 12));
          if (!raf) raf = requestAnimationFrame(animateStage);
        });
        hero.addEventListener("pointerleave", function () {
          targetX = 0; targetY = 0;
          if (!raf) raf = requestAnimationFrame(animateStage);
        });
      }
    }
  }

  /* ---------------- Screenshots carousel ---------------- */
  var carousel = document.querySelector(".carousel");
  if (carousel) {
    var slides = Array.prototype.slice.call(carousel.querySelectorAll(".slide"));
    var dotsWrap = document.querySelector(".carousel-dots");
    var prev = document.querySelector(".carousel-btn.prev");
    var next = document.querySelector(".carousel-btn.next");
    var dots = [];

    function setActive(index) {
      slides.forEach(function (s, i) { s.classList.toggle("active", i === index); });
      dots.forEach(function (d, i) {
        d.classList.toggle("active", i === index);
        d.setAttribute("aria-current", i === index ? "true" : "false");
      });
    }

    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Show screenshot " + (i + 1));
        b.addEventListener("click", function () {
          goTo(i);
        });
        dotsWrap.appendChild(b);
        dots.push(b);
      });
    }

    function slideStep() {
      if (slides.length < 2) return 0;
      return slides[1].offsetLeft - slides[0].offsetLeft;
    }
    function currentIndex() {
      var step = slideStep();
      if (!step) return 0;
      return Math.max(0, Math.min(slides.length - 1, Math.round(carousel.scrollLeft / step)));
    }
    function goTo(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      var target = slides[i].offsetLeft - (carousel.clientWidth - slides[i].offsetWidth) / 2;
      carousel.scrollTo({ left: Math.max(0, target), behavior: reduceMotion ? "auto" : "smooth" });
      setActive(i);
    }
    if (prev) prev.addEventListener("click", function () { goTo(currentIndex() - 1); });
    if (next) next.addEventListener("click", function () { goTo(currentIndex() + 1); });

    var scrollTimer = null;
    carousel.addEventListener("scroll", function () {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () { setActive(currentIndex()); }, 60);
    }, { passive: true });

    // Initial centering of first slide
    setActive(0);
    window.addEventListener("resize", function () { setActive(currentIndex()); });
  }

  /* ---------------- Stat counters ---------------- */
  var counters = document.querySelectorAll("[data-count]");
  function animateCounter(el) {
    var end = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var prefix = el.getAttribute("data-prefix") || "";
    if (reduceMotion || isNaN(end)) {
      el.textContent = prefix + end + suffix;
      return;
    }
    var start = performance.now();
    var dur = 1100;
    function step(now) {
      var t = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      var val = Math.round(end * eased);
      el.textContent = prefix + val + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          animateCounter(en.target);
          cio.unobserve(en.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCounter);
  }

  /* ---------------- FAQ: keep one item open ---------------- */
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item && other.open) other.open = false;
      });
    });
  });

  /* ---------------- Download click tracking (optional, Abacus) ---------------- */
  (function () {
    var ns = "kira4kamv-anichill";
    function hit(key) {
      try {
        fetch("https://abacus.jasoncameron.dev/hit/" + ns + "/" + key, { cache: "no-store" }).catch(function () {});
      } catch (e) {}
    }
    hit("site_visits");
    document.addEventListener("click", function (e) {
      var el = e.target;
      while (el && el !== document) {
        if (el.tagName === "A" && /apk/i.test(el.getAttribute("href") || "") ||
            el.tagName === "A" && el.hasAttribute("data-download")) {
          hit("apk_downloads");
          break;
        }
        el = el.parentNode;
      }
    }, true);
  })();
})();
