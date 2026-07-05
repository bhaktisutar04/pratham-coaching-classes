/* ============================================================
   PRATHAM COACHING CLASSES — JavaScript
   ============================================================ */

(function () {
  'use strict';

  /* ──────────────────────────────────────────────────────────
     1. NAVBAR — scroll effect & active link
  ────────────────────────────────────────────────────────── */
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  function onScroll() {
    // Scrolled class
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link via IntersectionObserver fallback
    updateActiveNavLink();
  }

  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top <= 120) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
        // Close mobile menu if open
        closeMobileMenu();
      }
    });
  });

  /* ──────────────────────────────────────────────────────────
     2. MOBILE HAMBURGER MENU
  ────────────────────────────────────────────────────────── */
  const hamburger  = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('navLinks');

  function openMobileMenu() {
    hamburger.classList.add('open');
    navLinksEl.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    if (hamburger.classList.contains('open')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileMenu();
  });

  /* ──────────────────────────────────────────────────────────
     3. SCROLL REVEAL ANIMATION
  ────────────────────────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Don't unobserve — keeps it visible permanently
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => revealObserver.observe(el));

  /* ──────────────────────────────────────────────────────────
     4. ANIMATED COUNTERS
  ────────────────────────────────────────────────────────── */
  const counters = document.querySelectorAll('.counter[data-target]');
  const counterDone = new Set();

  function animateCounter(el) {
    if (counterDone.has(el)) return;
    counterDone.add(el);
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '+';
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
        el.textContent = target + suffix;
      } else {
        el.textContent = Math.floor(current) + suffix;
      }
    }, step);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(c => counterObserver.observe(c));

  /* ──────────────────────────────────────────────────────────
     5. PROGRESS BAR ANIMATION (Results Section)
  ────────────────────────────────────────────────────────── */
  const progressBars = document.querySelectorAll('.rc-fill[data-width]');

  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const width = bar.dataset.width;
          setTimeout(() => {
            bar.style.width = width + '%';
          }, 300);
          barObserver.unobserve(bar);
        }
      });
    },
    { threshold: 0.4 }
  );

  progressBars.forEach(bar => barObserver.observe(bar));

  /* ──────────────────────────────────────────────────────────
     6. TESTIMONIALS CAROUSEL
  ────────────────────────────────────────────────────────── */
  const track    = document.getElementById('tcTrack');
  const prevBtn  = document.getElementById('tcPrev');
  const nextBtn  = document.getElementById('tcNext');
  const dotsEl   = document.getElementById('tcDots');
  const dots     = dotsEl ? Array.from(dotsEl.querySelectorAll('.tc-dot')) : [];
  const cards    = track ? Array.from(track.querySelectorAll('.testimonial-card')) : [];

  let currentSlide = 0;
  let autoPlayTimer = null;
  let slidesPerView = getSlidesPerView();

  function getSlidesPerView() {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }

  function getMaxSlide() {
    return Math.max(0, cards.length - slidesPerView);
  }

  function goToSlide(index) {
    const max = getMaxSlide();
    currentSlide = Math.max(0, Math.min(index, max));
    const cardWidth = cards[0] ? cards[0].offsetWidth + 24 : 0; // 24 = gap
    track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;

    // Update dots
    dots.forEach((dot, i) => {
      const isActive = i === currentSlide;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
  }

  function nextSlide() {
    const max = getMaxSlide();
    goToSlide(currentSlide >= max ? 0 : currentSlide + 1);
  }

  function prevSlide() {
    const max = getMaxSlide();
    goToSlide(currentSlide <= 0 ? max : currentSlide - 1);
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(nextSlide, 4500);
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoPlay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoPlay(); });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      startAutoPlay();
    });
  });

  // Pause on hover
  if (track) {
    track.addEventListener('mouseenter', stopAutoPlay);
    track.addEventListener('mouseleave', startAutoPlay);
  }

  // Touch swipe
  let touchStartX = 0;
  let touchEndX   = 0;

  if (track) {
    track.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? nextSlide() : prevSlide();
        startAutoPlay();
      }
    }, { passive: true });
  }

  // Resize handler
  window.addEventListener('resize', () => {
    const newSpv = getSlidesPerView();
    if (newSpv !== slidesPerView) {
      slidesPerView = newSpv;
      currentSlide = 0;
      goToSlide(0);
    }
  });

  startAutoPlay();

  /* ──────────────────────────────────────────────────────────
     7. KEYBOARD NAVIGATION FOR CAROUSEL
  ────────────────────────────────────────────────────────── */
  document.querySelector('.testimonials-carousel')?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { prevSlide(); startAutoPlay(); }
    if (e.key === 'ArrowRight') { nextSlide(); startAutoPlay(); }
  });

  /* ──────────────────────────────────────────────────────────
     8. HERO ILLUSTRATION PARALLAX (subtle)
  ────────────────────────────────────────────────────────── */
  const heroBg = document.querySelector('.hero-bg');

  if (heroBg && window.innerWidth > 768) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
    }, { passive: true });
  }

  /* ──────────────────────────────────────────────────────────
     9. COURSE CARDS — keyboard accessibility
  ────────────────────────────────────────────────────────── */
  document.querySelectorAll('.course-card[tabindex]').forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const link = card.querySelector('a');
        if (link) link.click();
      }
    });
  });

  /* ──────────────────────────────────────────────────────────
     10. LOADING ANIMATION on page ready
  ────────────────────────────────────────────────────────── */
  document.body.classList.add('page-loaded');

  /* ──────────────────────────────────────────────────────────
     11. MICRO-INTERACTION: Button ripple effect
  ────────────────────────────────────────────────────────── */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      const rect   = this.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      const x      = e.clientX - rect.left - size / 2;
      const y      = e.clientY - rect.top  - size / 2;

      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255,255,255,0.25);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleAnim 0.6s ease-out forwards;
        pointer-events: none;
      `;

      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // Inject ripple keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleAnim {
      to { transform: scale(2.5); opacity: 0; }
    }
    body.page-loaded .hero-content > * {
      animation-play-state: running;
    }
  `;
  document.head.appendChild(style);

})();
