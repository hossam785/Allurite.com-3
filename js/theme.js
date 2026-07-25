/**
 * ALLURITE LUXURY DESIGN SYSTEM — THEME MANAGER (PURE DARK MODE ONLY)
 * Enforces high-contrast Midnight Navy Dark Mode across all pages.
 */

(function () {
  'use strict';

  // Force dark theme permanently on root element
  document.documentElement.setAttribute('data-theme', 'dark');

  document.addEventListener('DOMContentLoaded', () => {
    // Hide or disable theme toggle buttons since site is exclusively luxury Dark Mode
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach((btn) => {
      btn.style.display = 'none';
    });
  });
})();
