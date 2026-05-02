/* ============================================================
   RAHA PAINTER — MAIN JAVASCRIPT
   Joy in Every Stroke
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  // ========== PRELOADER — PAINT ANIMATION ==========
  const preloader = document.getElementById('preloader');

  if (preloader) {
    document.body.classList.add('loading');

    // Build the paint animation timeline
    const preloaderTl = gsap.timeline({
      onComplete: dismissPreloader
    });

    // Step 1: Splashes burst in (staggered)
    preloaderTl.to('.splash', {
      scale: 1,
      opacity: 0.85,
      stagger: 0.1,
      duration: 0.5,
      ease: 'back.out(2.5)'
    }, 0.3);

    // Step 2: Text fades in
    preloaderTl.to('.preloader-text', {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.out'
    }, 0.8);

    // Step 3: Drips fall down
    preloaderTl.to('.drip', {
      opacity: 1,
      height: function(i, target) {
        return target.style.getPropertyValue('--h') || '30px';
      },
      stagger: 0.08,
      duration: 0.5,
      ease: 'power2.in'
    }, 1.2);

    // Step 4: Pause, then paint wipe sweeps across
    preloaderTl.to('.paint-wipe', {
      width: '100%',
      duration: 0.7,
      ease: 'power3.inOut'
    }, 2.2);

    // Step 5: Hide content behind wipe (after wipe covers it)
    preloaderTl.to('.preloader-content', {
      opacity: 0,
      duration: 0.3
    }, 2.5);

    // dismissPreloader is called on timeline complete
    function dismissPreloader() {
      // Slide the entire preloader up
      gsap.to(preloader, {
        y: '-100%',
        duration: 0.9,
        ease: 'power3.inOut',
        delay: 0.2,
        onComplete: () => {
          preloader.style.display = 'none';
          document.body.classList.remove('loading');
          // Now trigger page entrance animations
          initPageAnimations();
        }
      });
    }
  } else {
    // No preloader — run page animations immediately
    initPageAnimations();
  }


  // ========== PAGE ENTRANCE ANIMATIONS ==========
  function initPageAnimations() {

    // --- Hero animations (home page) ---
    const heroFade = document.querySelector('.hero .anim-fade');
    const heroUps = document.querySelectorAll('.hero .anim-up');

    // --- Page hero animations (inner pages) ---
    const pageHeroFade = document.querySelector('.page-hero .anim-fade');
    const pageHeroUps = document.querySelectorAll('.page-hero .anim-up');

    const tl = gsap.timeline();

    // Home hero entrance
    if (heroFade) {
      tl.to(heroFade, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0);
    }
    if (heroUps.length) {
      tl.to(heroUps, {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out'
      }, 0.1);
    }

    // Inner page hero entrance
    if (pageHeroFade) {
      tl.to(pageHeroFade, { opacity: 1, duration: 0.6, ease: 'power2.out' }, 0);
    }
    if (pageHeroUps.length) {
      tl.to(pageHeroUps, {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out'
      }, 0.1);
    }

    // Init scroll-triggered section reveals
    initScrollReveals();

    // Init stat counters (home page)
    initStatCounters();
  }


  // ========== SCROLL-TRIGGERED REVEALS ==========
  function initScrollReveals() {

    // Reveal — slide up
    gsap.utils.toArray('.reveal-up').forEach(el => {
      gsap.to(el, {
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out'
      });
    });

    // Reveal — slide from left
    gsap.utils.toArray('.reveal-left').forEach(el => {
      gsap.to(el, {
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out'
      });
    });

    // Reveal — slide from right
    gsap.utils.toArray('.reveal-right').forEach(el => {
      gsap.to(el, {
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' },
        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out'
      });
    });

    // Staggered group reveals for grids
    const staggerSelectors = [
      '.services-grid .service-card',
      '.values-grid .value-card',
      '.stats-grid .stat-item',
      '.testimonials-grid .testimonial-card',
      '.process-grid .process-step'
    ];

    staggerSelectors.forEach(selector => {
      const items = document.querySelectorAll(selector);
      if (!items.length) return;

      // Override individual reveals for stagger effect
      items.forEach(item => gsap.set(item, { opacity: 0, y: 30 }));

      ScrollTrigger.create({
        trigger: items[0].parentElement,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(items, {
            opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out'
          });
        }
      });
    });
  }


  // ========== STAT COUNTERS ==========
  function initStatCounters() {
    const stats = document.querySelectorAll('.stat-number');
    if (!stats.length) return;

    stats.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      if (!target) return;

      ScrollTrigger.create({
        trigger: stat,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(stat, {
            innerText: target,
            duration: 2,
            ease: 'power2.out',
            snap: { innerText: 1 },
            onUpdate() {
              stat.textContent = Math.round(parseFloat(stat.textContent)).toLocaleString();
            }
          });
        }
      });
    });
  }


  // ========== NAVBAR — SCROLL STATE ==========
  const navbar = document.getElementById('navbar');

  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }


  // ========== MOBILE MENU ==========
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('.mobile-link, .mobile-cta').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }


  // ========== BACK TO TOP ==========
  const backToTop = document.getElementById('backToTop');

  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 600) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.pageYOffset - 80,
          behavior: 'smooth'
        });
      }
    });
  });


  // ========== FAQ ACCORDION ==========
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          const otherBtn = other.querySelector('.faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        }
      });

      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });


  // ========== CONTACT FORM ==========
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const firstName = document.getElementById('firstName');
      const lastName  = document.getElementById('lastName');
      const email     = document.getElementById('email');
      const message   = document.getElementById('message');

      if (!firstName.value || !lastName.value || !email.value || !message.value) return;

      const submitBtn = contactForm.querySelector('.form-submit');
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        contactForm.style.display = 'none';
        if (formSuccess) formSuccess.classList.add('visible');
      }, 1500);
    });
  }


  // ========== PARALLAX — HERO SWATCHES ON SCROLL ==========
  const swatches = document.querySelectorAll('.swatch');
  if (swatches.length) {
    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;
      swatches.forEach((sw, i) => {
        sw.style.transform = `translateY(${-scrollY * 0.03 * (i + 1)}px)`;
      });
    }, { passive: true });
  }


  // ========== SERVICE CARD — 3D TILT ON HOVER ==========
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = (y - rect.height / 2) / 20;
      const ry = (rect.width / 2 - x) / 20;
      card.style.transform =
        `translateY(-4px) perspective(500px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });


  // ========== SPLIT IMAGE — PARALLAX ON SCROLL ==========
  document.querySelectorAll('.split-image img').forEach(img => {
    gsap.to(img, {
      scrollTrigger: {
        trigger: img.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      },
      y: -40,
      ease: 'none'
    });
  });


  // ========== COLOR STRIP — ENTRANCE ANIMATION ==========
  const colorStrip = document.querySelector('.color-strip');
  if (colorStrip) {
    ScrollTrigger.create({
      trigger: colorStrip,
      start: 'top 95%',
      once: true,
      onEnter: () => {
        gsap.from('.strip-color', {
          scaleX: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          transformOrigin: 'left center'
        });
      }
    });
  }

});