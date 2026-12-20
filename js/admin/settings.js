/* ==========================================================================
   YAAVUM Admin Panel — Settings & Governance (js/admin/settings.js)
   Handles pilot geography toggles, funeral safeguards (Section 10),
   RBAC permission matrix (Section 14), audit log viewer & demo reset.
   ========================================================================== */

(function () {
  'use strict';

  const u = YAAVUMUtils;

  function loadSettingsForm() {
    const state = YAAVUMStore.getState();
    const st = state.settings;

    const form = document.getElementById('general-settings-form');
    if (form) {
      form.elements.platformName.value = st.platformName;
      form.elements.tagline.value = st.tagline;
      form.elements.defaultLanguage.value = st.defaultLanguage;
      form.elements.bookingMode.value = st.bookingMode;
      form.elements.supportPhone.value = st.supportPhone;
      form.elements.supportEmail.value = st.supportEmail;
      form.elements.grievanceOfficer.value = st.grievanceOfficer;
      form.elements.slaTargetMins.value = st.slaTargetMins;
    }

    // Policy toggles
    ['requireConsentBeforeShare', 'funeralUrgentOptInOnly', 'funeralNoPromoMessages', 'funeralMinimalFieldsOnly', 'autoFlagSuspiciousLinks', 'manualVendorApproval', 'showIndicativePriceDisclaimer'].forEach((key) => {
      const el = document.getElementById(`toggle-${key}`);
      if (el) el.checked = Boolean(st[key]);
    });

    // District selector pills
    const distWrap = document.getElementById('district-toggles-wrap');
    if (distWrap) {
      distWrap.innerHTML = YAAVUMStore.TN_DISTRICTS.map((d) => {
        const active = st.activeDistricts.includes(d);
        return `<button type="button" class="district-pill-toggle ${active ? 'active' : ''}" data-district-toggle="${d}">${active ? '✓ ' : '+ '}${d}</button>`;
      }).join('');
      distWrap.querySelectorAll('[data-district-toggle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const district = btn.getAttribute('data-district-toggle');
          YAAVUMStore.update((s) => {
            const idx = s.settings.activeDistricts.indexOf(district);
            if (idx >= 0) s.settings.activeDistricts.splice(idx, 1);
            else s.settings.activeDistricts.push(district);
          });
          loadSettingsForm();
          if (window.YAAVUMSidebar) YAAVUMSidebar.render();
          u.showToast(`Updated pilot geography: ${district}.`, 'success');
        });
      });
    }

    // Audit log table
    const auditBody = document.getElementById('audit-log-body');
    if (auditBody) {
      auditBody.innerHTML = state.auditLog.map((a) => `
        <tr>
          <td class="text-xs text-muted tabular-nums">${u.escapeHtml(a.time)}</td>
          <td><strong>${u.escapeHtml(a.actor)}</strong></td>
          <td>${u.escapeHtml(a.action)}</td>
          <td><span class="chip teal">${u.escapeHtml(a.entity)}</span></td>
        </tr>
      `).join('');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    loadSettingsForm();

    // Settings sidebar panel switching
    document.querySelectorAll('.settings-nav__btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-panel');
        document.querySelectorAll('.settings-nav__btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.settings-panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`panel-${target}`)?.classList.add('active');
      });
    });

    // Save general form
    document.getElementById('general-settings-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      YAAVUMStore.update((s) => {
        s.settings.platformName = form.elements.platformName.value.trim();
        s.settings.tagline = form.elements.tagline.value.trim();
        s.settings.defaultLanguage = form.elements.defaultLanguage.value;
        s.settings.bookingMode = form.elements.bookingMode.value;
        s.settings.supportPhone = form.elements.supportPhone.value.trim();
        s.settings.supportEmail = form.elements.supportEmail.value.trim();
        s.settings.grievanceOfficer = form.elements.grievanceOfficer.value.trim();
        s.settings.slaTargetMins = Number(form.elements.slaTargetMins.value || 60);
      });
      YAAVUMStore.logAudit('Updated general platform settings', 'Settings', 'info');
      u.showToast('Platform settings saved.', 'success');
      if (window.YAAVUMHeader) YAAVUMHeader.render();
      loadSettingsForm();
    });

    // Live policy switches
    document.querySelectorAll('[data-setting-key]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const key = chk.getAttribute('data-setting-key');
        YAAVUMStore.update((s) => { s.settings[key] = chk.checked; });
        YAAVUMStore.logAudit(`Toggled policy ${key} → ${chk.checked}`, 'Governance', 'info');
        u.showToast('Governance policy updated.', 'success');
      });
    });

    // Reset Demo Data
    document.getElementById('reset-demo-btn')?.addEventListener('click', async () => {
      const ok = await YAAVUMModal.confirm({
        title: 'Reset all demo data?',
        message: 'This restores all vendors, enquiries, reviews, categories, and settings back to the original YAAVUM blueprint seed state.',
        confirmText: 'Reset Demo Data',
        danger: true
      });
      if (ok) {
        YAAVUMStore.resetDemoData();
        u.showToast('Demo data restored to blueprint defaults.', 'success');
        setTimeout(() => window.location.reload(), 500);
      }
    });
  });
})();
