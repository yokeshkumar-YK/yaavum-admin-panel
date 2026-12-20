/* ==========================================================================
   YAAVUM Admin Panel — Role-Based Demo Authentication (js/common/auth.js)
   Mirrors Blueprint Section 14 (Roles & Permissions):
   - Administrator (full marketplace governance)
   - Content Moderator (vendor submissions, portfolio, reviews)
   - Support Agent (assigned cases & enquiry assistance)
   ========================================================================== */

(function (global) {
  'use strict';

  const SESSION_KEY = 'yaavum_admin_session_v1';

  const DEMO_ACCOUNTS = {
    'admin@yaavum.in': {
      name: 'Karthik Raj',
      email: 'admin@yaavum.in',
      role: 'Administrator',
      initials: 'KR'
    },
    'moderator@yaavum.in': {
      name: 'Priya S.',
      email: 'moderator@yaavum.in',
      role: 'Content Moderator',
      initials: 'PS'
    },
    'support@yaavum.in': {
      name: 'Deepa V.',
      email: 'support@yaavum.in',
      role: 'Support Agent',
      initials: 'DV'
    }
  };

  const ROLE_PERMISSIONS = {
    'Administrator': ['*'],
    'Content Moderator': ['approve_vendor', 'moderate_review', 'edit_taxonomy', 'view_all'],
    'Support Agent': ['view_all', 'manage_enquiry', 'manage_ticket']
  };

  const YAAVUMAuth = {
    DEMO_ACCOUNTS,

    getSession() {
      try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (raw) return JSON.parse(raw);
      } catch (err) {
        console.warn('YAAVUMAuth read error', err);
      }
      return null;
    },

    ensureDemoSession() {
      let session = this.getSession();
      if (!session) {
        session = { ...DEMO_ACCOUNTS['admin@yaavum.in'], loggedInAt: new Date().toISOString() };
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      }
      return session;
    },

    login(email, password) {
      const normalized = String(email || '').trim().toLowerCase();
      if (!normalized || !password || String(password).length < 4) {
        return { ok: false, error: 'Please enter a valid email and password (min 4 characters).' };
      }
      const matched = DEMO_ACCOUNTS[normalized];
      const session = matched
        ? { ...matched, loggedInAt: new Date().toISOString() }
        : {
            name: normalized.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
            email: normalized,
            role: 'Administrator',
            initials: normalized.slice(0, 2).toUpperCase(),
            loggedInAt: new Date().toISOString()
          };
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      return { ok: true, session };
    },

    switchRole(email) {
      const account = DEMO_ACCOUNTS[email];
      if (!account) return;
      const session = { ...account, loggedInAt: new Date().toISOString() };
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      window.location.reload();
    },

    logout() {
      localStorage.removeItem(SESSION_KEY);
      const base = global.YAAVUMUtils ? global.YAAVUMUtils.getPageBase() : '';
      window.location.href = `${base}admin-login.html`;
    },

    can(permission) {
      const session = this.getSession();
      if (!session) return false;
      const perms = ROLE_PERMISSIONS[session.role] || [];
      return perms.includes('*') || perms.includes(permission);
    }
  };

  global.YAAVUMAuth = YAAVUMAuth;
})(window);
