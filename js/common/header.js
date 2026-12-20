/* ==========================================================================
   YAAVUM Admin Panel — Shared Header Bar & Footer (js/common/header.js)
   Handles global search jump, live notification dropdown, role switcher,
   mobile drawer button, and sign-out action.
   ========================================================================== */

(function (global) {
  'use strict';

  function renderHeader() {
    const mount = document.getElementById('header-mount');
    if (!mount) return;

    const title = document.body.dataset.title || 'Dashboard';
    const session = global.YAAVUMAuth.ensureDemoSession();
    const state = global.YAAVUMStore.getState();
    const pageBase = global.YAAVUMUtils.getPageBase();

    const alerts = [];
    state.enquiries.filter((e) => e.urgent).forEach((e) => {
      alerts.push({ dot: 'urgent', text: `Urgent funeral request ${e.id} (${e.district})`, time: e.createdAt, href: `${pageBase}manage-enquiries.html` });
    });
    state.vendors.filter((v) => v.status === 'Pending Review').slice(0, 2).forEach((v) => {
      alerts.push({ dot: 'warn', text: `Vendor pending review: ${v.businessName}`, time: v.joinedAt, href: `${pageBase}manage-vendors.html` });
    });
    state.reviews.filter((r) => r.status === 'Flagged').slice(0, 2).forEach((r) => {
      alerts.push({ dot: 'warn', text: `Flagged review on ${r.vendor}`, time: r.date, href: `${pageBase}manage-reviews.html` });
    });

    const notifHtml = alerts.length
      ? alerts.map((a) => `
          <a href="${a.href}" class="notif-item">
            <span class="notif-item__dot ${a.dot}"></span>
            <div>
              <div style="color:var(--yv-text-primary);font-weight:500;">${global.YAAVUMUtils.escapeHtml(a.text)}</div>
              <div class="notif-item__time">${global.YAAVUMUtils.escapeHtml(a.time)}</div>
            </div>
          </a>
        `).join('')
      : `<div style="padding:18px;text-align:center;font-size:0.82rem;color:var(--yv-text-muted);">All caught up!</div>`;

    mount.innerHTML = `
      <header class="top-header">
        <div class="top-header__left">
          <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <div class="breadcrumb">
            <span>YAAVUM</span>
            <span>/</span>
            <strong>${global.YAAVUMUtils.escapeHtml(title)}</strong>
          </div>
          <form class="header-search" id="global-search-form">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="search" id="global-search-input" placeholder="Search vendors, events, ENQ ID..." aria-label="Global search" />
          </form>
        </div>

        <div class="top-header__right">
          <div class="region-pill" title="Initial Pilot Geography (Section 15)">
            <span class="dot"></span>
            <span>Tamil Nadu • ${state.settings.bookingMode}</span>
          </div>

          <div class="dropdown">
            <button type="button" class="notif-btn" id="notif-toggle-btn" aria-label="Notifications" aria-expanded="false">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              ${alerts.length ? `<span class="notif-dot">${alerts.length}</span>` : ''}
            </button>
            <div class="dropdown-menu wide" id="notif-menu">
              <div class="dropdown-header">
                <span>Operations Alerts</span>
                <span class="badge badge-teal no-dot">${alerts.length} active</span>
              </div>
              ${notifHtml}
            </div>
          </div>

          <div class="dropdown">
            <button type="button" class="profile-btn" id="profile-toggle-btn" aria-expanded="false">
              <span class="profile-btn__avatar">${global.YAAVUMUtils.escapeHtml(session.initials || 'KR')}</span>
              <div class="profile-btn__info">
                <div class="profile-btn__name">${global.YAAVUMUtils.escapeHtml(session.name)}</div>
                <div class="profile-btn__role">${global.YAAVUMUtils.escapeHtml(session.role)}</div>
              </div>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="color:var(--yv-text-muted);"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div class="dropdown-menu" id="profile-menu">
              <div class="dropdown-header">
                <span>Demo Role Switcher</span>
              </div>
              <button type="button" class="dropdown-item" data-switch-role="admin@yaavum.in">Administrator</button>
              <button type="button" class="dropdown-item" data-switch-role="moderator@yaavum.in">Content Moderator</button>
              <button type="button" class="dropdown-item" data-switch-role="support@yaavum.in">Support Agent</button>
              <div class="dropdown-divider"></div>
              <a href="${pageBase}settings.html" class="dropdown-item">Platform Settings</a>
              <button type="button" class="dropdown-item danger" id="header-logout-btn">Sign Out</button>
            </div>
          </div>
        </div>
      </header>
    `;

    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => document.body.classList.toggle('sidebar-mobile-open'));
    }

    const setupDropdown = (btnId, menuId) => {
      const btn = document.getElementById(btnId);
      const menu = document.getElementById(menuId);
      if (!btn || !menu) return;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = menu.classList.contains('open');
        document.querySelectorAll('.dropdown-menu.open').forEach((m) => m.classList.remove('open'));
        if (!isOpen) menu.classList.add('open');
        btn.setAttribute('aria-expanded', String(!isOpen));
      });
    };

    setupDropdown('notif-toggle-btn', 'notif-menu');
    setupDropdown('profile-toggle-btn', 'profile-menu');

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown-menu.open').forEach((m) => m.classList.remove('open'));
      }
    });

    mount.querySelectorAll('[data-switch-role]').forEach((btn) => {
      btn.addEventListener('click', () => global.YAAVUMAuth.switchRole(btn.getAttribute('data-switch-role')));
    });

    const logoutBtn = document.getElementById('header-logout-btn');
    if (logoutBtn) logoutBtn.addEventListener('click', () => global.YAAVUMAuth.logout());

    const searchForm = document.getElementById('global-search-form');
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = document.getElementById('global-search-input').value.trim();
        if (!q) return;
        const upper = q.toUpperCase();
        if (upper.startsWith('ENQ')) window.location.href = `${pageBase}manage-enquiries.html?q=${encodeURIComponent(q)}`;
        else if (upper.startsWith('BKG')) window.location.href = `${pageBase}manage-bookings.html?q=${encodeURIComponent(q)}`;
        else if (upper.startsWith('CUS')) window.location.href = `${pageBase}manage-customers.html?q=${encodeURIComponent(q)}`;
        else window.location.href = `${pageBase}manage-vendors.html?q=${encodeURIComponent(q)}`;
      });
    }

    const footerMount = document.getElementById('footer-mount');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="app-footer">
          <span><strong>YAAVUM</strong> — Event &amp; Vendor Marketplace Admin Console (Blueprint v1.0)</span>
          <span>Demo data persisted in browser localStorage • Tamil Nadu-first • Enquiry-led MVP</span>
        </footer>
      `;
    }
  }

  document.addEventListener('DOMContentLoaded', renderHeader);
  global.YAAVUMHeader = { render: renderHeader };
})(window);
