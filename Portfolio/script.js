/* --------------------------------------------------
   Premium portfolio interactions
   Replace placeholder text, links, and CV file path.
--------------------------------------------------- */

document.body.classList.add("is-loading");

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const preloader = document.querySelector(".preloader");
  const scrollProgress = document.querySelector(".scroll-progress");
  const navbar = document.querySelector(".navbar");
  const nav = document.querySelector(".nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const backToTop = document.querySelector(".back-to-top");
  const year = document.getElementById("year");
  const typedText = document.getElementById("typed-text");
  const heroVisual = document.querySelector(".hero__visual");
  const parallaxItems = [...document.querySelectorAll(".parallax")];
  const revealItems = [...document.querySelectorAll(".reveal")];
  const counterItems = [...document.querySelectorAll("[data-counter]")];
  const tiltItems = [...document.querySelectorAll("[data-tilt]")];
  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const projectCards = [...document.querySelectorAll(".project-card")];
  const contactForm = document.getElementById("contact-form");
  const formNote = document.getElementById("form-note");
  const magneticItems = [...document.querySelectorAll(".magnetic")];
  const cursorDot = document.querySelector(".cursor--dot");
  const cursorRing = document.querySelector(".cursor--ring");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Apply stagger delays from data attributes.
  revealItems.forEach((item) => {
    const delay = item.dataset.delay;
    if (delay) {
      item.style.setProperty("--delay", `${delay}ms`);
    }
  });

  // Preloader and initial title reveal.
  const finishLoading = () => {
    setTimeout(() => {
      preloader?.classList.add("is-hidden");
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-ready");
    }, prefersReducedMotion ? 50 : 420);
  };

  if (document.readyState === "complete") {
    finishLoading();
  } else {
    window.addEventListener("load", finishLoading, { once: true });
  }

  // Mobile navigation toggle.
  const closeNav = () => {
    nav?.classList.remove("is-open");
    navToggle?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  };

  navToggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => closeNav());
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) {
      closeNav();
    }
  });

  // Sticky nav state, back-to-top visibility, and scroll progress.
  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    document.body.classList.toggle("scrolled", scrollTop > 18);
    backToTop?.classList.toggle("is-visible", scrollTop > 500);

    const currentSection = sections.find((section) => {
      const top = section.offsetTop - 140;
      const bottom = top + section.offsetHeight;
      return scrollTop >= top && scrollTop < bottom;
    });

    if (currentSection) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentSection.id}`);
      });
    }
  };

  updateScrollUI();
  window.addEventListener("scroll", updateScrollUI, { passive: true });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  // Reveal-on-scroll observer.
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -12% 0px",
    }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  // Counter animation.
  const animateCounter = (element) => {
    const target = Number(element.dataset.counter || 0);
    const duration = prefersReducedMotion ? 100 : 1500;
    const startTime = performance.now();

    const update = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      element.textContent = value.toString();

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.45 }
  );

  counterItems.forEach((item) => counterObserver.observe(item));

  // Typing animation for professional roles.
  if (typedText) {
    const titles = [
      "Creative Developer",
      "Frontend Developer",
      "UI Designer",
      "Motion-focused Web Builder",
    ];

    let titleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const type = () => {
      const current = titles[titleIndex];
      typedText.textContent = current.slice(0, charIndex);

      if (!deleting && charIndex < current.length) {
        charIndex += 1;
        setTimeout(type, 84);
        return;
      }

      if (!deleting && charIndex === current.length) {
        deleting = true;
        setTimeout(type, 1400);
        return;
      }

      if (deleting && charIndex > 0) {
        charIndex -= 1;
        setTimeout(type, 42);
        return;
      }

      deleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      setTimeout(type, 260);
    };

    type();
  }

  // Animated particle field.
  const particleContainer = document.getElementById("particles");
  if (particleContainer) {
    const particleCount = window.innerWidth < 640 ? 18 : 34;

    for (let i = 0; i < particleCount; i += 1) {
      const particle = document.createElement("span");
      particle.className = "particle";
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.bottom = `${-10 - Math.random() * 100}px`;
      particle.style.setProperty("--duration", `${10 + Math.random() * 12}s`);
      particle.style.animationDelay = `${Math.random() * -18}s`;
      const size = 2 + Math.random() * 3;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particleContainer.appendChild(particle);
    }
  }

  // Project filter tabs.
  const showCard = (card) => {
    card.hidden = false;
    requestAnimationFrame(() => card.classList.remove("is-hidden"));
  };

  const hideCard = (card) => {
    card.classList.add("is-hidden");
    window.setTimeout(() => {
      if (card.classList.contains("is-hidden")) {
        card.hidden = true;
      }
    }, 240);
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter || "all";
      filterButtons.forEach((btn) => btn.classList.toggle("active", btn === button));

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        if (matches) {
          showCard(card);
        } else {
          hideCard(card);
        }
      });
    });
  });

  // Tilt interaction for cards.
  if (!prefersReducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    tiltItems.forEach((item) => {
      item.addEventListener("mousemove", (event) => {
        const rect = item.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const rotateY = ((x / rect.width) - 0.5) * 10;
        const rotateX = ((y / rect.height) - 0.5) * -10;
        item.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`;
      });

      item.addEventListener("mouseleave", () => {
        item.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)";
      });
    });
  }

  // Magnetic movement for buttons and CTAs.
  if (!prefersReducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    magneticItems.forEach((item) => {
      item.addEventListener("mousemove", (event) => {
        const rect = item.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        item.style.transform = `translate3d(${x * 0.12}px, ${y * 0.12 - 3}px, 0)`;
      });

      item.addEventListener("mouseleave", () => {
        item.style.transform = "translate3d(0, 0, 0)";
      });
    });
  }

  // Hero parallax effect.
  if (heroVisual && !prefersReducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    heroVisual.addEventListener("mousemove", (event) => {
      const rect = heroVisual.getBoundingClientRect();
      const offsetX = event.clientX - rect.left - rect.width / 2;
      const offsetY = event.clientY - rect.top - rect.height / 2;

      parallaxItems.forEach((item) => {
        const depth = Number(item.dataset.depth || 10);
        const moveX = (offsetX / rect.width) * depth;
        const moveY = (offsetY / rect.height) * depth;
        item.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0)`;
      });
    });

    heroVisual.addEventListener("mouseleave", () => {
      parallaxItems.forEach((item) => {
        item.style.transform = "translate3d(0, 0, 0)";
      });
    });
  }

  // Custom cursor glow.
  if (cursorDot && cursorRing && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    document.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      document.body.classList.add("cursor-visible");
      cursorDot.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
    });

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.transform = `translate3d(${ringX - 24}px, ${ringY - 24}px, 0)`;
      requestAnimationFrame(loop);
    };

    loop();

    document.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-visible", "cursor-active");
    });

    const interactiveSelectors = "a, button, input, textarea, .project-card, .skill-card, .service-card, .timeline, .social-link";
    document.querySelectorAll(interactiveSelectors).forEach((element) => {
      element.addEventListener("mouseenter", () => document.body.classList.add("cursor-active"));
      element.addEventListener("mouseleave", () => document.body.classList.remove("cursor-active"));
    });
  }

  // Frontend-only contact form feedback.
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (formNote) {
      formNote.textContent = "Thanks — your message is ready. Connect this form to your preferred backend to make it live.";
      formNote.classList.add("is-success");
    }

    contactForm.reset();
  });
});
