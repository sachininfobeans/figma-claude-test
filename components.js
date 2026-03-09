/* ============================================================
   ENTERPRISE DESIGN SYSTEM — Component Interactions
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Dark Mode Toggle ── */
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeToggle.checked = true;
    }
    themeToggle.addEventListener('change', () => {
      const isDark = themeToggle.checked;
      document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  /* ── Tabs ── */
  document.querySelectorAll('[data-tabs]').forEach(tabGroup => {
    const tabs = tabGroup.querySelectorAll('.tab');
    const panelContainer = document.querySelector(`[data-tab-panels="${tabGroup.dataset.tabs}"]`);
    if (!panelContainer) return;
    const panels = panelContainer.querySelectorAll('.tab-panel');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('is-active'));
        panels.forEach(p => p.classList.remove('is-active'));
        tab.classList.add('is-active');
        const target = panelContainer.querySelector(`[data-panel="${tab.dataset.tab}"]`);
        if (target) target.classList.add('is-active');
      });
    });
  });

  /* ── Dropdowns ── */
  document.querySelectorAll('.dropdown').forEach(dropdown => {
    const trigger = dropdown.querySelector('[data-dropdown-trigger]');
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      document.querySelectorAll('.dropdown.is-open').forEach(d => {
        if (d !== dropdown) d.classList.remove('is-open');
      });
      dropdown.classList.toggle('is-open');
    });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown.is-open').forEach(d => d.classList.remove('is-open'));
  });

  /* ── Modal ── */
  document.querySelectorAll('[data-modal-open]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const modal = document.getElementById(trigger.dataset.modalOpen);
      if (modal) modal.classList.add('is-active');
    });
  });
  document.querySelectorAll('[data-modal-close]').forEach(closeBtn => {
    closeBtn.addEventListener('click', () => {
      closeBtn.closest('.modal-overlay').classList.remove('is-active');
    });
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('is-active');
    });
  });

  /* ── Alert Dismiss ── */
  document.querySelectorAll('.alert-close').forEach(btn => {
    btn.addEventListener('click', () => {
      const alert = btn.closest('.alert');
      alert.style.opacity = '0';
      alert.style.transform = 'translateY(-4px)';
      setTimeout(() => alert.remove(), 200);
    });
  });

  /* ── Toast System ── */
  window.showToast = function(message, type = 'info', duration = 4000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const icons = {
      success: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 18a8 8 0 100-16 8 8 0 000 16z" fill="#10b981"/><path d="M6.5 10l2.5 2.5L13.5 8" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      danger:  `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 18a8 8 0 100-16 8 8 0 000 16z" fill="#ef4444"/><path d="M12.5 7.5l-5 5M7.5 7.5l5 5" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>`,
      warning: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 18a8 8 0 100-16 8 8 0 000 16z" fill="#f59e0b"/><path d="M10 7v3M10 13h.01" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>`,
      info:    `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 18a8 8 0 100-16 8 8 0 000 16z" fill="#3b82f6"/><path d="M10 9v4M10 7h.01" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>`
    };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span>${icons[type] || icons.info}</span>
      <span style="flex:1;font-size:var(--font-size-base);color:var(--color-neutral-800)">${message}</span>
      <button onclick="this.closest('.toast').remove()" style="background:none;border:none;cursor:pointer;color:var(--color-neutral-400);padding:2px">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M12 4L4 12M4 4l8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      </button>
    `;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  };

  /* ── Accordion ── */
  document.querySelectorAll('.accordion').forEach(accordion => {
    const isExclusive = accordion.dataset.exclusive !== undefined;
    accordion.querySelectorAll('.accordion-trigger').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const isOpen = item.classList.contains('is-open');
        if (isExclusive) {
          accordion.querySelectorAll('.accordion-item.is-open').forEach(openItem => {
            openItem.classList.remove('is-open');
          });
        }
        if (!isOpen) {
          item.classList.add('is-open');
        } else {
          item.classList.remove('is-open');
        }
      });
    });
  });

  /* ── Expandable Panels ── */
  document.querySelectorAll('.expand-panel-header').forEach(header => {
    header.addEventListener('click', () => {
      const panel = header.closest('.expand-panel');
      panel.classList.toggle('is-open');
    });
  });

  /* ── Sidebar active state ── */
  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('is-active'));
      link.classList.add('is-active');
    });
  });

});
