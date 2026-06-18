document.addEventListener("DOMContentLoaded", function () {

  /* ---------- Navbar: fondo sólido al hacer scroll ---------- */
  var nav = document.querySelector(".site-nav");
  function onScroll() {
    if (window.scrollY > 30) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menú móvil ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var mobileMenu = document.querySelector(".mobile-menu");
  if (toggle && mobileMenu) {
    toggle.addEventListener("click", function () {
      var isOpen = mobileMenu.classList.toggle("is-open");
      toggle.innerHTML = isOpen
        ? '<i class="bi-x-lg"></i>'
        : '<i class="bi-list"></i>';
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("is-open");
        toggle.innerHTML = '<i class="bi-list"></i>';
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    var question = item.querySelector(".faq-question");
    var answer = item.querySelector(".faq-answer");

    question.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");

      // Cerrar todos
      faqItems.forEach(function (other) {
        other.classList.remove("is-open");
        other.querySelector(".faq-answer").style.maxHeight = null;
      });

      // Abrir el clickeado si estaba cerrado
      if (!isOpen) {
        item.classList.add("is-open");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  /* ---------- Callouts de tecnología ----------
     El marcador "+" permanece fijo.
     El card se expande con hover (CSS) y con tap (JS).  */
  var callouts = document.querySelectorAll(".callout");
  callouts.forEach(function (callout) {
    callout.addEventListener("click", function (e) {
      var alreadyActive = callout.classList.contains("is-active");
      callouts.forEach(function (c) { c.classList.remove("is-active"); });
      if (!alreadyActive) callout.classList.add("is-active");
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".callout")) {
      callouts.forEach(function (c) { c.classList.remove("is-active"); });
    }
  });

  /* ---------- Scroll Reveal — estética Apple/iOS ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    });

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: mostrar todo sin animación
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

});
