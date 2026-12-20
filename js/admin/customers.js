/* ==========================================================================
   YAAVUM Admin Panel — Customer Accounts & Segments (js/admin/customers.js)
   Mirrors Blueprint Section 3 & Section 5.2 (consent & deletion requests).
   ========================================================================== */

(function () {
  'use strict';

  const u = YAAVUMUtils;
  let activeSegment = 'All';

  function renderSegmentPills(customers) {
    const wrap = document.getElementById('segment-pills');
    const segments = ['All', ...YAAVUMStore.CUSTOMER_SEGMENTS];
    wrap.innerHTML = segments.map((seg) => {
      const count = seg === 'All' ? customers.length : customers.filter((c) => c.segment === seg).length;
      return `<button type="button" class="segment-pill ${activeSegment === seg ? 'active' : ''}" data-seg="${u.escapeHtml(seg)}">${u.escapeHtml(seg)} <span>${count}</span></button>`;
    }).join('');
    wrap.querySelectorAll('[data-seg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSegment = btn.getAttribute('data-seg');
        renderCustomers();
      });
    });
  }

  function renderCustomers() {
    const state = YAAVUMStore.getState();
    renderSegmentPills(state.customers);

    const q = (document.getElementById('customer-search')?.value || '').trim().toLowerCase();
    const status = document.getElementById('customer-status-filter')?.value || '';
    const district = document.getElementById('customer-district-filter')?.value || '';

    const distSel = document.getElementById('customer-district-filter');
    if (distSel && distSel.options.length <= 1) {
      YAAVUMStore.TN_DISTRICTS.forEach((d) => distSel.add(new Option(d, d)));
    }

    const filtered = state.customers.filter((c) => {
      if (activeSegment !== 'All' && c.segment !== activeSegment) return false;
      if (status && c.status !== status) return false;
      if (district && c.district !== district) return false;
      if (q) {
        const hay = `${c.id} ${c.name} ${c.email} ${c.phone} ${c.district} ${c.segment}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById('customers-count-label').textContent = `Showing ${filtered.length} of ${state.customers.length} accounts`;

    const tbody = document.getElementById('customers-tbody');
    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><h3>No matching customer accounts</h3></div></td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map((c) => `
      <tr>
        <td>
          <div class="entity-cell">
            <div class="avatar-circle round soft">${u.initials(c.name)}</div>
            <div>
              <div class="entity-cell__name">${u.escapeHtml(c.name)}</div>
              <div class="entity-cell__meta">${u.escapeHtml(c.id)} • ${u.escapeHtml(c.email)}</div>
            </div>
          </div>
        </td>
        <td><span class="chip">${u.escapeHtml(c.segment)}</span></td>
        <td>${u.escapeHtml(c.district)}<div class="text-xs text-muted">Lang: ${u.escapeHtml(c.language)}</div></td>
        <td class="tabular-nums"><strong>${c.enquiries}</strong> enq / ${c.bookings} bkg</td>
        <td class="text-xs text-muted">${u.escapeHtml(c.consentAt)}</td>
        <td><span class="badge ${u.badgeClass(c.status)}">${u.escapeHtml(c.status)}</span></td>
        <td>
          <button class="btn btn-sm btn-secondary" data-view-cus="${c.id}">Profile</button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-view-cus]').forEach((btn) => {
      btn.addEventListener('click', () => openCustomerDetail(btn.getAttribute('data-view-cus')));
    });
  }

  function openCustomerDetail(id) {
    const c = YAAVUMStore.getState().customers.find((x) => x.id === id);
    if (!c) return;

    const modal = YAAVUMModal.show({
      title: `${c.name} (${c.id})`,
      bodyHtml: `
        <div style="margin-bottom:14px;"><span class="badge ${u.badgeClass(c.status)}">${u.escapeHtml(c.status)}</span></div>
        <div class="detail-grid">
          <div><div class="detail-item__label">Segment</div><div class="detail-item__value">${u.escapeHtml(c.segment)}</div></div>
          <div><div class="detail-item__label">District / Language</div><div class="detail-item__value">${u.escapeHtml(c.district)} • ${u.escapeHtml(c.language)}</div></div>
          <div><div class="detail-item__label">Phone</div><div class="detail-item__value">${u.escapeHtml(c.phone)}</div></div>
          <div><div class="detail-item__label">Email</div><div class="detail-item__value">${u.escapeHtml(c.email)}</div></div>
          <div><div class="detail-item__label">Data Consent Logged</div><div class="detail-item__value">${u.escapeHtml(c.consentAt)}</div></div>
          <div><div class="detail-item__label">Last Active</div><div class="detail-item__value">${u.formatDate(c.lastActive)}</div></div>
        </div>
        <div class="detail-item__label" style="margin-bottom:8px;">Enquiry & Support History</div>
        <div class="history-list">
          ${c.history.map((h) => `<div class="history-row"><span>${u.escapeHtml(h)}</span><span class="chip teal">Logged</span></div>`).join('')}
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-warning-outline" data-cus-flag>${c.status === 'Flagged' ? 'Clear Flag' : 'Flag Account'}</button>
        <button type="button" class="btn btn-primary" data-cus-active>Mark Active</button>
      `
    });

    const closeIt = () => { YAAVUMModal.close(modal); setTimeout(() => modal.remove(), 220); };
    modal.querySelector('[data-cus-flag]').addEventListener('click', () => {
      const next = c.status === 'Flagged' ? 'Active' : 'Flagged';
      YAAVUMStore.update((s) => { const x = s.customers.find((i) => i.id === id); if (x) x.status = next; });
      YAAVUMStore.logAudit(`Customer account status → ${next}`, id, next === 'Flagged' ? 'warn' : 'info');
      u.showToast(`Account ${id} set to ${next}.`, 'info');
      closeIt();
      renderCustomers();
    });
    modal.querySelector('[data-cus-active]').addEventListener('click', () => {
      YAAVUMStore.update((s) => { const x = s.customers.find((i) => i.id === id); if (x) x.status = 'Active'; });
      YAAVUMStore.logAudit('Customer account restored → Active', id, 'info');
      u.showToast(`Account ${id} is Active.`, 'success');
      closeIt();
      renderCustomers();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('q')) document.getElementById('customer-search').value = params.get('q');
    renderCustomers();

    ['customer-search', 'customer-status-filter', 'customer-district-filter'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', renderCustomers);
      document.getElementById(id)?.addEventListener('change', renderCustomers);
    });

    document.getElementById('export-customers-btn')?.addEventListener('click', () => {
      const rows = YAAVUMStore.getState().customers;
      u.exportCSV(
        'yaavum-customers.csv',
        ['ID', 'Name', 'Segment', 'District', 'Language', 'Enquiries', 'Bookings', 'Status', 'Consent Logged'],
        rows.map((c) => [c.id, c.name, c.segment, c.district, c.language, c.enquiries, c.bookings, c.status, c.consentAt])
      );
    });
  });
})();
