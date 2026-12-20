/* ==========================================================================
   YAAVUM Admin Panel — Shared Sidebar Component (js/common/sidebar.js)
   Renders consistent navigation matching Appendix A & Section 11 of Blueprint.
   ========================================================================== */

(function (global) {
  'use strict';

  const ICONS = {
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    vendors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    customers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    events: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    services: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
    enquiries: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    bookings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    reviews: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    reports: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    collapse: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="15 18 9 12 15 6"/></svg>'
  };

  function renderSidebar() {
    const mount = document.getElementById('sidebar-mount');
    if (!mount) return;

    const current = document.body.dataset.page || 'dashboard';
    const rootBase = global.YAAVUMUtils.getRootBase();
    const pageBase = global.YAAVUMUtils.getPageBase();
    const counts = global.YAAVUMStore.getLiveCounts();
    const settings = global.YAAVUMStore.getState().settings;

    const sections = [
      {
        label: 'Overview',
        items: [
          { key: 'dashboard', label: 'Dashboard', href: 'dashboard.html', icon: ICONS.dashboard }
        ]
      },
      {
        label: 'Marketplace Supply',
        items: [
          { key: 'vendors', label: 'Vendors', href: 'manage-vendors.html', icon: ICONS.vendors, badge: counts.pendingVendors, badgeClass: 'warn' },
          { key: 'customers', label: 'Customers', href: 'manage-customers.html', icon: ICONS.customers },
          { key: 'events', label: 'Event Categories', href: 'manage-events.html', icon: ICONS.events },
          { key: 'services', label: 'Service Groups', href: 'manage-services.html', icon: ICONS.services }
        ]
      },
      {
        label: 'Operations & Trust',
        items: [
          { key: 'enquiries', label: 'Enquiries', href: 'manage-enquiries.html', icon: ICONS.enquiries, badge: counts.openEnquiries, badgeClass: counts.urgentEnquiries ? 'urgent' : 'warn' },
          { key: 'bookings', label: 'Bookings & Quotes', href: 'manage-bookings.html', icon: ICONS.bookings },
          { key: 'reviews', label: 'Reviews & Moderation', href: 'manage-reviews.html', icon: ICONS.reviews, badge: counts.flaggedReviews, badgeClass: 'warn' }
        ]
      },
      {
        label: 'Insights & Admin',
        items: [
          { key: 'reports', label: 'Analytics & Reports', href: 'reports.html', icon: ICONS.reports },
          { key: 'settings', label: 'Settings & Policies', href: 'settings.html', icon: ICONS.settings }
        ]
      }
    ];

    const navHtml = sections.map((sec) => `
      <div class="sidebar__section">
        <div class="sidebar__section-label">${sec.label}</div>
        <ul>
          ${sec.items.map((it) => `
            <li class="nav-item">
              <a class="nav-link ${current === it.key ? 'active' : ''}" href="${pageBase}${it.href}" title="${it.label}">
                ${it.icon}
                <span class="nav-label">${it.label}</span>
                ${it.badge ? `<span class="nav-badge ${it.badgeClass || ''}">${it.badge}</span>` : ''}
              </a>
            </li>
          `).join('')}
        </ul>
      </div>
    `).join('');

    mount.innerHTML = `
      <aside class="sidebar" id="app-sidebar" aria-label="Main navigation">
        <div class="sidebar__brand">
          <a href="${pageBase}dashboard.html" class="sidebar__logo">
            <img src="${rootBase}assets/icons/favicon.svg" alt="YAAVUM" class="sidebar__logo-mark" />
            <div class="sidebar__logo-text">
              <span class="sidebar__logo-name">YAAVUM</span>
              <span class="sidebar__logo-sub">Admin Console</span>
            </div>
          </a>
          <button type="button" class="sidebar__collapse-btn" id="sidebar-collapse-btn" title="Collapse sidebar" aria-label="Toggle sidebar">
            ${ICONS.collapse}
          </button>
        </div>
        <nav class="sidebar__nav">${navHtml}</nav>
        <div class="sidebar__footer">
          <div class="sidebar__pilot-pill">TN</div>
          <div class="sidebar__footer-info">
            <div class="sidebar__footer-title">Tamil Nadu Pilot</div>
            <div class="sidebar__footer-meta">${settings.activeDistricts.length} active districts • EN/TA</div>
          </div>
        </div>
      </aside>
      <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
    `;

    if (localStorage.getItem('yaavum_sidebar_collapsed') === '1') {
      document.body.classList.add('sidebar-collapsed');
    }

    const collapseBtn = document.getElementById('sidebar-collapse-btn');
    if (collapseBtn) {
      collapseBtn.addEventListener('click', () => {
        document.body.classList.toggle('sidebar-collapsed');
        localStorage.setItem('yaavum_sidebar_collapsed', document.body.classList.contains('sidebar-collapsed') ? '1' : '0');
      });
    }

    const backdrop = document.getElementById('sidebar-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', () => document.body.classList.remove('sidebar-mobile-open'));
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (global.YAAVUMAuth) global.YAAVUMAuth.ensureDemoSession();
    renderSidebar();
  });

  global.YAAVUMSidebar = { render: renderSidebar };
})(window);
