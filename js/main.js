/* ============================================
   KELLY BOLDRINI ARQUITETURA — main.js
   ============================================ */
(function () {
  "use strict";

  document.getElementById("year").textContent = new Date().getFullYear();

  gsap.registerPlugin(ScrollTrigger);

  /* ---------------- Loader ---------------- */
  const loader = document.getElementById("loader");
  const loaderBar = loader.querySelector(".loader-bar span");
  const introTl = gsap.timeline({
    onComplete: () => {
      document.body.classList.remove("no-scroll");
      ScrollTrigger.refresh();
    }
  });

  document.body.classList.add("no-scroll");

  window.addEventListener("load", () => {
    introTl
      .to(loaderBar, { width: "100%", duration: 1.1, ease: "power2.inOut" })
      .to(loader.querySelector(".loader-inner"), { opacity: 0, duration: .4, ease: "power1.out" }, "+=.15")
      .to(loader, { yPercent: -100, duration: .9, ease: "power4.inOut" }, "-=.1")
      .set(loader, { display: "none" })
      .add(playHeroIntro, "-=.6");
  });

  // Fallback in case 'load' takes too long
  setTimeout(() => { if (loader.style.display !== "none") window.dispatchEvent(new Event("load")); }, 3500);

  function playHeroIntro() {
    const tl = gsap.timeline();
    tl.to(".hero-title .line-inner", {
      yPercent: 0, duration: 1.1, ease: "power4.out", stagger: .09
    })
    .to(".hero-fade", { opacity: 1, y: 0, duration: .8, ease: "power3.out", stagger: .1 }, "-=.8");
  }

  /* ---------------- Lenis smooth scroll ---------------- */
  const lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  /* ---------------- Nav scroll state ---------------- */
  const nav = document.getElementById("nav");
  ScrollTrigger.create({
    start: 60,
    end: 99999,
    onUpdate: (self) => nav.classList.toggle("scrolled", self.scroll() > 60),
  });

  /* ---------------- Mobile menu ---------------- */
  const burger = document.getElementById("navBurger");
  const mobileMenu = document.getElementById("mobileMenu");
  burger.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
    burger.classList.toggle("active");
  });
  mobileMenu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => mobileMenu.classList.remove("open"))
  );

  /* ---------------- Custom cursor ---------------- */
  const cursor = document.getElementById("cursorDot");
  if (window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    window.addEventListener("mousemove", (e) => {
      gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: .35, ease: "power3.out" });
    });
    document.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("big"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("big"));
    });
  }

  /* ---------------- Reveal-up on scroll ---------------- */
  gsap.utils.toArray(".reveal-up").forEach((el, i) => {
    ScrollTrigger.create({
      trigger: el,
      start: "top 88%",
      onEnter: () => el.classList.add("is-inview"),
      once: true,
    });
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });

  /* ---------------- Parallax layers (data-speed) ---------------- */
  gsap.utils.toArray("[data-speed]").forEach((el) => {
    const speed = parseFloat(el.getAttribute("data-speed")) || 0.5;
    const distance = 120 * speed;
    gsap.fromTo(el,
      { y: -distance },
      {
        y: distance,
        ease: "none",
        scrollTrigger: {
          trigger: el.closest("section") || el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });

  /* ---------------- Feature banner subtle scale ---------------- */
  gsap.utils.toArray(".feature-img").forEach((img) => {
    gsap.fromTo(img, { scale: 1.25 }, {
      scale: 1.05, ease: "none",
      scrollTrigger: { trigger: img.closest(".feature"), start: "top bottom", end: "bottom top", scrub: true },
    });
  });

  /* ---------------- Hero zoom on scroll ---------------- */
  gsap.to(".hero-img-wrap img", {
    scale: 1.18, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });

  /* ---------------- Count-up numbers ---------------- */
  gsap.utils.toArray(".num-value").forEach((el) => {
    const target = parseInt(el.getAttribute("data-count"), 10);
    ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to(el, {
          innerText: target,
          duration: 1.8,
          ease: "power2.out",
          snap: { innerText: 1 },
          onUpdate: function () {
            el.textContent = Math.floor(el.innerText).toLocaleString("pt-BR");
          },
        });
      },
    });
  });

  /* ---------------- Portfolio stagger ---------------- */
  gsap.utils.toArray(".pf-item").forEach((el, i) => {
    gsap.fromTo(el, { opacity: 0, y: 50 }, {
      opacity: 1, y: 0, duration: .9, ease: "power3.out", delay: (i % 4) * .06,
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });
  });

  /* ---------------- Testimonial swiper ---------------- */
  const testiSwiper = new Swiper(".testi-swiper", {
    slidesPerView: 1.15,
    spaceBetween: 24,
    centeredSlides: false,
    breakpoints: {
      640: { slidesPerView: 2.1, spaceBetween: 28 },
      1000: { slidesPerView: 3, spaceBetween: 32 },
    },
  });
  document.querySelector(".g-next").addEventListener("click", () => testiSwiper.slideNext());
  document.querySelector(".g-prev").addEventListener("click", () => testiSwiper.slidePrev());

})();
