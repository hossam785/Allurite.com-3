/**
 * ALLURITE LUXURY DESIGN SYSTEM — 60FPS LUXURY CURSOR & CARD SPOTLIGHT ANIMATIONS
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {

    /* ------------------------------------------------------------------------
       1. 60FPS HARDWARE ACCELERATED LUXURY CUSTOM CURSOR
       ------------------------------------------------------------------------ */
    if (window.innerWidth > 992) {
      let cursorDot = document.querySelector('.custom-cursor-dot');
      let cursorOutline = document.querySelector('.custom-cursor-outline');

      if (!cursorDot) {
        cursorDot = document.createElement('div');
        cursorDot.className = 'custom-cursor-dot';
        document.body.appendChild(cursorDot);
      }

      if (!cursorOutline) {
        cursorOutline = document.createElement('div');
        cursorOutline.className = 'custom-cursor-outline';
        document.body.appendChild(cursorOutline);
      }

      let mouseX = -100, mouseY = -100;
      let dotX = -100, dotY = -100;
      let ringX = -100, ringY = -100;

      window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      });

      function renderCursorLoop() {
        dotX += (mouseX - dotX) * 0.45;
        dotY += (mouseY - dotY) * 0.45;

        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;

        cursorDot.style.transform = `translate3d(${dotX - 4}px, ${dotY - 4}px, 0)`;
        cursorOutline.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0)`;

        requestAnimationFrame(renderCursorLoop);
      }
      requestAnimationFrame(renderCursorLoop);

      // Expand cursor when hovering over any interactive elements or cards
      const hoverTargets = document.querySelectorAll(
        'a, button, input, select, textarea, .glass-card, .service-card, .portfolio-card, .stat-card, .process-card, .blog-card, .tab-btn, .accordion-header, .estimator-option-btn'
      );

      hoverTargets.forEach((target) => {
        target.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        target.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
      });
    }

    /* ------------------------------------------------------------------------
       2. MOUSE SPOTLIGHT TRACKING ON EVERY SINGLE CARD CLASS
       ------------------------------------------------------------------------ */
    const allCards = document.querySelectorAll(
      '.glass-card, .service-card, .portfolio-card, .stat-card, .process-card, .blog-card, .estimator-option-btn, .accordion-item, .mockup-card-item'
    );

    allCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });

    /* ------------------------------------------------------------------------
       3. SCROLL REVEAL OBSERVER WITH STAGGER DELAYS
       ------------------------------------------------------------------------ */
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-fade, .reveal-scale');

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const parent = entry.target.parentElement;
            if (parent && (parent.classList.contains('grid') || parent.classList.contains('portfolio-grid') || parent.classList.contains('process-grid'))) {
              const children = Array.from(parent.children);
              const childIndex = children.indexOf(entry.target);
              entry.target.style.transitionDelay = `${(childIndex % 4) * 0.12}s`;
            }

            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px'
      });

      revealElements.forEach((el) => revealObserver.observe(el));
    } else {
      revealElements.forEach((el) => el.classList.add('is-revealed'));
    }

    /* ------------------------------------------------------------------------
       4. NUMERIC STAT COUNT-UP ANIMATION
       ------------------------------------------------------------------------ */
    const statCounters = document.querySelectorAll('[data-count]');

    if ('IntersectionObserver' in window && statCounters.length > 0) {
      const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const targetNum = parseInt(el.getAttribute('data-count'), 10);
            if (!isNaN(targetNum)) {
              animateCountUp(el, targetNum);
            }
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.5 });

      statCounters.forEach((stat) => statsObserver.observe(stat));
    }

    function animateCountUp(element, target) {
      let current = 0;
      const duration = 1600;
      const stepTime = 20;
      const steps = duration / stepTime;
      const increment = target / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          element.textContent = target;
          clearInterval(timer);
        } else {
          element.textContent = Math.floor(current);
        }
      }, stepTime);
    }

  });

})();
