/* ==========================================================================
   YAAVUM Admin Panel — Vendor Onboarding & Verification (js/admin/vendors.js)
   Supports multi-service mapping, tiered verification badges (Section 9),
   urgent funeral opt-in tracking (Section 10), search/filter/sort & CRUD.
   ========================================================================== */

(function () {
  'use strict';

  const u = YAAVUMUtils;
  let sortKey = 'joinedAt';
  let sortDir = 'desc';

  function renderTierSummary(vendors) {
    const counts = {
      partner: vendors.filter((v) => v.verificationTier === 'Platform Partner').length,
      reviewed: vendors.filter((v) => v.verificationTier === 'Documents Reviewed').length,
      pending: vendors.filter((v) => v.status === 'Pending Review').length,
      urgent: vendors.filter((v) => v.urgentOptIn).length
    };
    document.getElementById('tier-partner').textContent = counts.partner;
    document.getElementById('tier-reviewed').textContent = counts.reviewed;
    document.getElementById('tier-pending').textContent = counts.pending;
    document.getElementById('tier-urgent').textContent = counts.urgent;
  }

  function populateFilters(state) {
    const districtSel = document.getElementById('filter-district');
    if (districtSel && districtSel.options.length <= 1) {
      YAAVUMStore.TN_DISTRICTS.forEach((d) => districtSel.add(new Option(d, d)));
    }
    const serviceSel = document.getElementById('filter-service');
    if (serviceSel && serviceSel.options.length <= 1) {
      state.services.forEach((s) => serviceSel.add(new Option(s.name, s.name)));
    }
    const addDistrictSel = document.getElementById('vendor-district-input');
    if (addDistrictSel && addDistrictSel.options.length === 0) {
      YAAVUMStore.TN_DISTRICTS.forEach((d) => addDistrictSel.add(new Option(d, d)));
    }
    const checksWrap = document.getElementById('vendor-services-checks');
    if (checksWrap && !checksWrap.children.length) {
      checksWrap.innerHTML = state.services.map((s) => `
        <label class="checkbox-label">
          <input type="checkbox" name="vendorServices" value="${u.escapeHtml(s.name)}" />
          <span>${u.escapeHtml(s.name)}</span>
        </label>
      `).join('');
    }
  }

  function getFilteredVendors(state) {
    const q = (document.getElementById('vendor-search')?.value || '').trim().toLowerCase();
    const status = document.getElementById('filter-status')?.value || '';
    const district = document.getElementById('filter-district')?.value || '';
    const service = document.getElementById('filter-service')?.value || '';

    return state.vendors
      .filter((v) => {
        if (status && v.status !== status) return false;
        if (district && v.district !== district) return false;
        if (service && !v.services.includes(service)) return false;
        if (q) {
          const hay = `${v.id} ${v.businessName} ${v.owner} ${v.district} ${v.locality} ${v.services.join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const av = a[sortKey] ?? '';
        const bv = b[sortKey] ?? '';
        if (typeof av === 'number' && typeof bv === 'number') return sortDir === 'asc' ? av - bv : bv - av;
        return sortDir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
      });
  }

  function renderTable() {
    const state = YAAVUMStore.getState();
    populateFilters(state);
    renderTierSummary(state.vendors);

    const rows = getFilteredVendors(state);
    const tbody = document.getElementById('vendors-tbody');
    document.getElementById('vendors-count-label').textContent = `Showing ${rows.length} of ${state.vendors.length} vendors`;

    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><h3>No matching vendors</h3><p class="text-sm">Try adjusting your search or filter criteria.</p></div></td></tr>`;
      return;
    }

    tbody.innerHTML = rows.map((v) => `
      <tr>
        <td>
          <div class="entity-cell">
            <div class="avatar-circle ${v.urgentOptIn ? 'urgent' : ''}">${u.initials(v.businessName)}</div>
            <div>
              <div class="entity-cell__name">${u.escapeHtml(v.businessName)}</div>
              <div class="entity-cell__meta">${u.escapeHtml(v.id)} • ${u.escapeHtml(v.owner)}</div>
              ${v.urgentOptIn ? `<span class="urgent-flag">Urgent Opt-in</span>` : ''}
            </div>
          </div>
        </td>
        <td>
          <div class="chip-list">
            ${v.services.map((s) => `<span class="chip teal">${u.escapeHtml(s)}</span>`).join('')}
          </div>
        </td>
        <td>${u.escapeHtml(v.district)}<div class="text-xs text-muted">${u.escapeHtml(v.locality)}</div></td>
        <td>
          <span class="badge ${u.badgeClass(v.verificationTier)}">${u.escapeHtml(v.verificationTier)}</span>
          <div class="text-xs text-muted" style="margin-top:4px;">Profile: ${v.profileComplete}%</div>
        </td>
        <td>
          <div class="response-meter">
            <div class="response-meter__val">${v.responseRate ? `${v.responseRate}%` : '—'} <span class="text-xs text-muted" style="font-weight:500;">${v.avgResponseMins ? `(${v.avgResponseMins}m)` : ''}</span></div>
            <div class="progress"><div class="progress__fill ${v.responseRate < 60 && v.responseRate > 0 ? 'danger' : ''}" style="width:${v.responseRate}%"></div></div>
          </div>
        </td>
        <td><span class="badge ${u.badgeClass(v.status)}">${u.escapeHtml(v.status)}</span></td>
        <td>
          <div class="action-group">
            <button class="btn btn-sm btn-secondary" data-view-vendor="${v.id}">Inspect</button>
            ${v.status === 'Pending Review' ? `<button class="btn btn-sm btn-success" data-approve-vendor="${v.id}">Approve</button>` : ''}
          </div>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-view-vendor]').forEach((btn) => {
      btn.addEventListener('click', () => openVendorDetail(btn.getAttribute('data-view-vendor')));
    });
    tbody.querySelectorAll('[data-approve-vendor]').forEach((btn) => {
      btn.addEventListener('click', () => updateVendorStatus(btn.getAttribute('data-approve-vendor'), 'Approved', 'Documents Reviewed'));
    });
  }

  function updateVendorStatus(id, status, tier) {
    YAAVUMStore.update((s) => {
      const v = s.vendors.find((x) => x.id === id);
      if (v) {
        v.status = status;
        if (tier) v.verificationTier = tier;
      }
    });
    YAAVUMStore.logAudit(`Updated vendor status → ${status}${tier ? ` (${tier})` : ''}`, id, status === 'Suspended' ? 'danger' : 'info');
    u.showToast(`Vendor ${id} marked as ${status}.`, status === 'Suspended' ? 'warning' : 'success');
    if (window.YAAVUMSidebar) YAAVUMSidebar.render();
    renderTable();
  }

  function openVendorDetail(id) {
    const v = YAAVUMStore.getState().vendors.find((x) => x.id === id);
    if (!v) return;

    const docItem = (label, ok) => `
      <div class="doc-row">
        <span>${label}</span>
        <span class="badge ${ok ? 'badge-success' : 'badge-warning'}">${ok ? 'Verified' : 'Pending'}</span>
      </div>
    `;

    const modal = YAAVUMModal.show({
      title: `${v.businessName} (${v.id})`,
      size: 'modal-lg',
      bodyHtml: `
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
          <span class="badge ${u.badgeClass(v.status)}">${u.escapeHtml(v.status)}</span>
          <span class="badge ${u.badgeClass(v.verificationTier)}">${u.escapeHtml(v.verificationTier)}</span>
          ${v.urgentOptIn ? '<span class="badge badge-urgent">Urgent Funeral Opt-in Verified</span>' : ''}
          ${v.rating ? `<span class="rating-pill">★ ${v.rating} (${v.reviewsCount} reviews)</span>` : ''}
        </div>
        <div class="detail-grid">
          <div><div class="detail-item__label">Owner / Contact</div><div class="detail-item__value">${u.escapeHtml(v.owner)}</div></div>
          <div><div class="detail-item__label">Phone & Email</div><div class="detail-item__value">${u.escapeHtml(v.phone)} • ${u.escapeHtml(v.email)}</div></div>
          <div><div class="detail-item__label">Service Area</div><div class="detail-item__value">${u.escapeHtml(v.locality)}, ${u.escapeHtml(v.district)}</div></div>
          <div><div class="detail-item__label">Pricing Guidance</div><div class="detail-item__value">${u.escapeHtml(v.pricingModel)} — ${u.formatINR(v.startingPrice)}</div></div>
          <div><div class="detail-item__label">Leads / Response</div><div class="detail-item__value">${v.leadsReceived} leads • ${v.responseRate}% rate • ${v.avgResponseMins || '—'} min avg</div></div>
          <div><div class="detail-item__label">Joined Date</div><div class="detail-item__value">${u.formatDate(v.joinedAt)}</div></div>
        </div>
        <div class="detail-item__label">Assigned Service Groups</div>
        <div class="chip-list" style="margin:6px 0 16px;">${v.services.map((s) => `<span class="chip teal">${u.escapeHtml(s)}</span>`).join('')}</div>
        <div class="detail-item__label">Verification Checklist (Blueprint Section 9)</div>
        <div class="doc-checklist" style="margin-bottom:16px;">
          ${docItem('Mobile OTP Verification', v.docs.phoneOtp)}
          ${docItem('Email Contact Verification', v.docs.emailVerified)}
          ${docItem('Business Registration (GST / Udyam)', v.docs.gstOrUdyam)}
          ${docItem('Address Proof Checked', v.docs.addressProof)}
          ${docItem('Portfolio Ownership & Content Review', v.docs.portfolioReviewed)}
        </div>
        <div class="detail-item__label">Operations Notes</div>
        <div class="notes-box" style="margin-top:6px;">${u.escapeHtml(v.notes || 'No notes recorded.')}</div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-danger-outline" data-act-suspend>Suspend</button>
        <button type="button" class="btn btn-secondary" data-act-partner>Promote to Partner</button>
        <button type="button" class="btn btn-success" data-act-approve>Approve Listing</button>
      `
    });

    const closeIt = () => {
      YAAVUMModal.close(modal);
      setTimeout(() => modal.remove(), 220);
    };
    modal.querySelector('[data-act-approve]').addEventListener('click', () => {
      updateVendorStatus(v.id, 'Approved', 'Documents Reviewed');
      closeIt();
    });
    modal.querySelector('[data-act-partner]').addEventListener('click', () => {
      updateVendorStatus(v.id, 'Approved', 'Platform Partner');
      closeIt();
    });
    modal.querySelector('[data-act-suspend]').addEventListener('click', async () => {
      const ok = await YAAVUMModal.confirm({
        title: 'Suspend vendor listing?',
        message: `This will hide ${v.businessName} from customer discovery until reactivated.`,
        confirmText: 'Suspend Vendor',
        danger: true
      });
      if (ok) {
        updateVendorStatus(v.id, 'Suspended', v.verificationTier);
        closeIt();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('q')) document.getElementById('vendor-search').value = params.get('q');

    renderTable();

    ['vendor-search', 'filter-status', 'filter-district', 'filter-service'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', renderTable);
      document.getElementById(id)?.addEventListener('change', renderTable);
    });

    document.querySelectorAll('th.sortable').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.getAttribute('data-sort');
        if (sortKey === key) sortDir = sortDir === 'asc' ? 'desc' : 'asc';
        else { sortKey = key; sortDir = 'asc'; }
        renderTable();
      });
    });

    document.getElementById('open-add-vendor-btn')?.addEventListener('click', () => {
      YAAVUMValidate.clearFormErrors(document.getElementById('add-vendor-form'));
      YAAVUMModal.open('add-vendor-modal');
    });

    document.getElementById('add-vendor-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const valid = YAAVUMValidate.requireFields(form, [
        { name: 'businessName', required: true, minLength: 3 },
        { name: 'owner', required: true },
        { name: 'phone', required: true, type: 'phone' },
        { name: 'email', required: true, type: 'email' },
        { name: 'locality', required: true }
      ]);
      if (!valid) return;

      const checkedServices = Array.from(form.querySelectorAll('input[name="vendorServices"]:checked')).map((el) => el.value);
      if (!checkedServices.length) {
        u.showToast('Select at least one service group for the vendor.', 'warning');
        return;
      }

      const fd = new FormData(form);
      const id = 'VND-' + (1013 + Math.floor(Math.random() * 880));
      const newVendor = {
        id,
        businessName: fd.get('businessName').trim(),
        owner: fd.get('owner').trim(),
        phone: fd.get('phone').trim(),
        email: fd.get('email').trim(),
        district: fd.get('district'),
        locality: fd.get('locality').trim(),
        services: checkedServices,
        pricingModel: fd.get('pricingModel'),
        startingPrice: Number(fd.get('startingPrice') || 0),
        status: 'Pending Review',
        verificationTier: 'Contact Verified',
        rating: 0,
        reviewsCount: 0,
        leadsReceived: 0,
        responseRate: 0,
        avgResponseMins: 0,
        profileComplete: 75,
        urgentOptIn: fd.get('urgentOptIn') === 'on',
        joinedAt: new Date().toISOString().slice(0, 10),
        docs: { phoneOtp: true, emailVerified: false, gstOrUdyam: false, addressProof: false, portfolioReviewed: false },
        notes: fd.get('notes').trim() || 'Added manually by admin onboarding desk.'
      };

      YAAVUMStore.update((s) => s.vendors.unshift(newVendor));
      YAAVUMStore.logAudit('Onboarded new vendor listing', `${newVendor.businessName} (${id})`, 'info');
      form.reset();
      YAAVUMModal.close('add-vendor-modal');
      u.showToast(`${newVendor.businessName} added to verification queue.`, 'success');
      if (window.YAAVUMSidebar) YAAVUMSidebar.render();
      renderTable();
    });

    document.getElementById('export-vendors-btn')?.addEventListener('click', () => {
      const rows = getFilteredVendors(YAAVUMStore.getState());
      u.exportCSV(
        'yaavum-vendors.csv',
        ['ID', 'Business Name', 'Owner', 'District', 'Services', 'Tier', 'Status', 'Response %'],
        rows.map((v) => [v.id, v.businessName, v.owner, v.district, v.services.join(' | '), v.verificationTier, v.status, v.responseRate])
      );
    });
  });
})();
