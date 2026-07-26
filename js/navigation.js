/**
 * ALLURITE LUXURY DESIGN SYSTEM — NAVIGATION CONTROLLER
 * Handles sticky glass header, progress bar, and seamless header expansion menu.
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {

    /* ------------------------------------------------------------------------
       1. STICKY GLASS HEADER ON SCROLL
       ------------------------------------------------------------------------ */
    const header = document.querySelector('.site-header');
    
    if (header) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      });
    }

    /* ------------------------------------------------------------------------
       2. SEAMLESS EXPANDABLE HEADER MENU CONTROLLER
       ------------------------------------------------------------------------ */
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const mobileBackdrop = document.querySelector('.mobile-drawer-backdrop');
    const mobileClose = document.querySelector('.mobile-drawer-close');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function openMobileMenu() {
      if (header) header.classList.add('menu-open');
      if (mobileDrawer) mobileDrawer.classList.add('is-active');
      if (mobileBackdrop) mobileBackdrop.classList.add('is-active');
      document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
      if (header) header.classList.remove('menu-open');
      if (mobileDrawer) mobileDrawer.classList.remove('is-active');
      if (mobileBackdrop) mobileBackdrop.classList.remove('is-active');
      document.body.style.overflow = '';
    }

    if (mobileToggle) {
      mobileToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (mobileDrawer && mobileDrawer.classList.contains('is-active')) {
          closeMobileMenu();
        } else {
          openMobileMenu();
        }
      });
    }

    if (mobileClose) {
      mobileClose.addEventListener('click', closeMobileMenu);
    }

    if (mobileBackdrop) {
      mobileBackdrop.addEventListener('click', closeMobileMenu);
    }

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

  });

})();
