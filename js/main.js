/**
 * ALLURITE LUXURY DESIGN SYSTEM — CORE APPLICATION & TERMINAL TYPEWRITER
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. LUCIDE ICONS INITIALIZATION
     ------------------------------------------------------------------------ */
  /* ------------------------------------------------------------------------
     1. LUCIDE ICONS INITIALIZATION (Robust fallback for cached / slow CDN)
     ------------------------------------------------------------------------ */
  function initLucideIcons() {
    if (typeof lucide !== 'undefined' && lucide.createIcons) {
      lucide.createIcons();
    }
  }

  initLucideIcons();
  window.addEventListener('load', initLucideIcons);
  window.addEventListener('resize', initLucideIcons);
  window.addEventListener('orientationchange', initLucideIcons);
  setTimeout(initLucideIcons, 300);
  setTimeout(initLucideIcons, 1000);

  /* ------------------------------------------------------------------------
     2. ACCORDION CONTROLLER
     ------------------------------------------------------------------------ */
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach((header) => {
    header.addEventListener('click', () => {
      const currentItem = header.parentElement;
      const isOpen = currentItem.classList.contains('is-open');

      // Close all other accordion items
      document.querySelectorAll('.accordion-item').forEach((item) => {
        item.classList.remove('is-open');
        const content = item.querySelector('.accordion-content');
        if (content) content.style.maxHeight = null;
      });

      // Toggle current item
      if (!isOpen) {
        currentItem.classList.add('is-open');
        const content = currentItem.querySelector('.accordion-content');
        if (content) {
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. TABS CONTROLLER
     ------------------------------------------------------------------------ */
  const tabContainers = document.querySelectorAll('.tabs-wrapper');

  tabContainers.forEach((wrapper) => {
    const tabBtns = wrapper.querySelectorAll('.tab-btn');
    const tabContents = wrapper.querySelectorAll('.tab-content');

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-tab');

        tabBtns.forEach((b) => b.classList.remove('is-active'));
        tabContents.forEach((c) => c.classList.remove('is-active'));

        btn.classList.add('is-active');
        const targetContent = wrapper.querySelector(`#${targetId}`);
        if (targetContent) {
          targetContent.classList.add('is-active');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. INTERACTIVE PROJECT ESTIMATOR CALCULATOR
     ------------------------------------------------------------------------ */
  const estimatorBtns = document.querySelectorAll('.estimator-option-btn');
  const costDisplay = document.querySelector('#estimated-cost-display');

  if (estimatorBtns.length > 0 && costDisplay) {
    estimatorBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        estimatorBtns.forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');

        const baseCost = parseInt(btn.getAttribute('data-service-cost') || '7500', 10);
        costDisplay.textContent = `$${baseCost.toLocaleString()}`;
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. HERO HIGH-TECH TERMINAL LIVE LOG TYPEWRITER
     ------------------------------------------------------------------------ */
  const terminalContainer = document.querySelector('#live-terminal-typewriter');
  if (terminalContainer) {
    const logs = [
      { text: '[0.012s] Initializing Allurite Engine v2.4.0...', type: 'info' },
      { text: '[0.048s] Connecting 1,420 AWS distributed cloud nodes...', type: 'info' },
      { text: '[0.092s] Fine-tuned RAG vector embeddings loaded.', type: 'info' },
      { text: '[0.125s] ✔ BUILD SUCCESSFUL — System Ready (SLA 99.99% Guaranteed).', type: 'success' }
    ];

    let logIndex = 0;

    function renderTerminalLogs() {
      terminalContainer.innerHTML = '';
      
      logs.forEach((log, idx) => {
        const lineEl = document.createElement('div');
        lineEl.className = log.type === 'success' ? 'terminal-log-line terminal-log-success' : 'terminal-log-line';
        lineEl.style.opacity = '0';
        lineEl.style.transform = 'translateY(5px)';
        lineEl.style.transition = 'all 0.3s ease';
        lineEl.textContent = log.text;

        if (idx === logs.length - 1) {
          const cursor = document.createElement('span');
          cursor.className = 'typewriter-cursor';
          lineEl.appendChild(cursor);
        }

        terminalContainer.appendChild(lineEl);

        setTimeout(() => {
          lineEl.style.opacity = '1';
          lineEl.style.transform = 'translateY(0)';
        }, idx * 450);
      });
    }

    renderTerminalLogs();
    setInterval(renderTerminalLogs, 8000);
  }

  /* ------------------------------------------------------------------------
     6. AJAX FORM SUBMISSION FEEDBACK
     ------------------------------------------------------------------------ */
  const ajaxForms = document.querySelectorAll('form[data-ajax="true"]');

  ajaxForms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'إرسال';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>جاري المعالجة وإرسال البيانات...</span>';
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.innerHTML = '<span>تم الإرسال بنجاح! سنتواصل معك خلال 4 ساعات</span>';
          submitBtn.style.background = '#10B981';
          submitBtn.style.color = '#FFFFFF';
        }
        form.reset();

        setTimeout(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.style.color = '';
          }
        }, 5000);
      }, 1500);
    });
  });

});
