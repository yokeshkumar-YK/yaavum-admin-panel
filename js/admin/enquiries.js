/* ==========================================================================
   YAAVUM Admin Panel — Enquiries Management (js/admin/enquiries.js)
   Core MVP Enquiry-Led Marketplace Workflow (Blueprint Section 5.1, 7, 10).
   Clearly labels enquiries as enquiry — NOT confirmed booking.
   ========================================================================== */

(function () {
  'use strict';

  const u = YAAVUMUtils;
  let activeTab = 'all';

  function renderEnquiries() {
    const state = YAAVUMStore.getState();
    const q = (document.getElementById('enquiry-search')?.value || '').trim().toLowerCase();
    const district = document.getElementById('enquiry-district-filter')?.value || '';

    const distSel = document.getElementById('enquiry-district-filter');
    if (distSel && distSel.options.length <= 1) {
      YAAVUMStore.TN_DISTRICTS.forEach((d) => distSel.add(new Option(d, d)));
    }

    // Update tab counts
    document.getElementById('tab-count-all').textContent = state.enquiries.length;
    document.getElementById('tab-count-awaiting').textContent = state.enquiries.filter((e) => e.status === 'Awaiting Vendor' || e.status === 'Overdue SLA').length;
    document.getElementById('tab-count-responded').textContent = state.enquiries.filter((e) => e.status === 'Responded' || e.status === 'Quotation Sent').length;
    document.getElementById('tab-count-urgent').textContent = state.enquiries.filter((e) => e.urgent).length;

    const filtered = state.enquiries.filter((e) => {
      if (activeTab === 'awaiting' && !(e.status === 'Awaiting Vendor' || e.status === 'Overdue SLA')) return false;
      if (activeTab === 'responded' && !(e.status === 'Responded' || e.status === 'Quotation Sent')) return false;
      if (activeTab === 'urgent' && !e.urgent) return false;
      if (district && e.district !== district) return false;
      if (q) {
        const hay = `${e.id} ${e.customer} ${e.eventType} ${e.service} ${e.district} ${e.locality}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const tbody = document.getElementById('enquiries-tbody');
    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><h3>No enquiries in this queue</h3></div></td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map((e) => {
      const slaClass = e.responseMins === null ? (e.status === 'Overdue SLA' ? 'overdue' : 'slow') : (e.responseMins <= 45 ? 'fast' : 'slow');
      const slaText = e.responseMins !== null ? `${e.responseMins} min` : (e.status === 'Overdue SLA' ? 'SLA Breach' : 'Pending');
      return `
        <tr class="${e.urgent ? 'enquiry-urgent-row' : ''}">
          <td>
            <strong>${u.escapeHtml(e.id)}</strong>
            <div class="text-xs text-muted">${u.escapeHtml(e.createdAt)}</div>
            ${e.consentLogged ? '<span class="consent-tag">✓ Consent logged</span>' : ''}
          </td>
          <td>
            <div class="font-semibold">${u.escapeHtml(e.eventType)}</div>
            <div class="text-xs text-muted">${u.escapeHtml(e.service)}</div>
          </td>
          <td>
            <div>${u.escapeHtml(e.customer)}</div>
            <div class="text-xs text-muted">${u.escapeHtml(e.district)} • ${u.escapeHtml(e.locality)}</div>
          </td>
          <td class="tabular-nums">${u.escapeHtml(e.eventDate)}<div class="text-xs text-muted">${e.guests ? `${e.guests} guests` : 'Minimal data'}</div></td>
          <td><span class="sla-pill ${slaClass}">${slaText}</span></td>
          <td><span class="badge ${u.badgeClass(e.status)}">${u.escapeHtml(e.status)}</span></td>
          <td><button class="btn btn-sm btn-secondary" data-view-enq="${e.id}">Manage</button></td>
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('[data-view-enq]').forEach((btn) => {
      btn.addEventListener('click', () => openEnquiryModal(btn.getAttribute('data-view-enq')));
    });
  }

  function openEnquiryModal(id) {
    const state = YAAVUMStore.getState();
    const e = state.enquiries.find((x) => x.id === id);
    if (!e) return;

    const modal = YAAVUMModal.show({
      title: `Enquiry ${e.id} — ${e.eventType}`,
      size: 'modal-lg',
      bodyHtml: `
        ${e.urgent ? `<div class="callout urgent" style="margin-bottom:14px;"><div class="callout__body"><div class="callout__title">Sensitive Urgent Funeral Enquiry (Section 10)</div>Display only opt-in verified vendors. Zero automated promotional messages permitted.</div></div>` : ''}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <span class="badge ${u.badgeClass(e.status)}">${u.escapeHtml(e.status)}</span>
          <span class="badge badge-info no-dot">Enquiry Stage (Not Confirmed Booking)</span>
          ${e.consentLogged ? '<span class="badge badge-success no-dot">Customer Consent Recorded</span>' : ''}
        </div>
        <div class="detail-grid">
          <div><div class="detail-item__label">Customer / Contact</div><div class="detail-item__value">${u.escapeHtml(e.customer)} (${u.escapeHtml(e.customerPhone)})</div></div>
          <div><div class="detail-item__label">Service Required</div><div class="detail-item__value">${u.escapeHtml(e.service)}</div></div>
          <div><div class="detail-item__label">Location</div><div class="detail-item__value">${u.escapeHtml(e.locality)}, ${u.escapeHtml(e.district)}</div></div>
          <div><div class="detail-item__label">Event Date & Guest Count</div><div class="detail-item__value">${u.escapeHtml(e.eventDate)} • ${e.guests ? e.guests + ' guests' : 'N/A'}</div></div>
          <div><div class="detail-item__label">Indicative Budget</div><div class="detail-item__value">${u.escapeHtml(e.budget)}</div></div>
          <div><div class="detail-item__label">First Response SLA</div><div class="detail-item__value">${e.responseMins !== null ? e.responseMins + ' minutes' : 'Awaiting vendor reply'}</div></div>
        </div>
        <div class="detail-item__label" style="margin-bottom:6px;">Requirements / Notes</div>
        <div class="notes-box">${u.escapeHtml(e.notes)}</div>
        <div class="detail-item__label" style="margin-bottom:6px;">Dispatched Vendors</div>
        <div class="vendor-dispatch-list" style="margin-bottom:16px;">
          ${e.vendorsAssigned.map((vName) => `
            <div class="vendor-dispatch-row">
              <strong>${u.escapeHtml(vName)}</strong>
              <span class="badge badge-teal no-dot">${e.responseMins !== null ? 'Responded' : 'Notified'}</span>
            </div>
          `).join('')}
        </div>
        <div class="form-group">
          <label class="form-label" for="modal-enq-status">Update Enquiry Status</label>
          <select id="modal-enq-status" class="form-select">
            ${['Awaiting Vendor', 'Responded', 'Quotation Sent', 'Overdue SLA', 'Urgent — Vendor Confirmed', 'Closed'].map((st) =>
              `<option value="${st}" ${e.status === st ? 'selected' : ''}>${st}</option>`
            ).join('')}
          </select>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" data-enq-close>Cancel</button>
        <button type="button" class="btn btn-primary" data-enq-save>Save Update</button>
      `
    });

    const closeIt = () => { YAAVUMModal.close(modal); setTimeout(() => modal.remove(), 220); };
    modal.querySelector('[data-enq-close]').addEventListener('click', closeIt);
    modal.querySelector('[data-enq-save]').addEventListener('click', () => {
      const nextStatus = modal.querySelector('#modal-enq-status').value;
      YAAVUMStore.update((s) => {
        const target = s.enquiries.find((x) => x.id === id);
        if (target) {
          target.status = nextStatus;
          if ((nextStatus === 'Responded' || nextStatus === 'Quotation Sent') && target.responseMins === null) {
            target.responseMins = 38;
          }
        }
      });
      YAAVUMStore.logAudit(`Updated enquiry status → ${nextStatus}`, id, e.urgent ? 'urgent' : 'info');
      u.showToast(`Enquiry ${id} updated to ${nextStatus}.`, 'success');
      if (window.YAAVUMSidebar) YAAVUMSidebar.render();
      closeIt();
      renderEnquiries();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('q')) document.getElementById('enquiry-search').value = params.get('q');

    renderEnquiries();
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeTab = btn.getAttribute('data-tab');
        renderEnquiries();
      });
    });

    document.getElementById('enquiry-search')?.addEventListener('input', renderEnquiries);
    document.getElementById('enquiry-district-filter')?.addEventListener('change', renderEnquiries);

    document.getElementById('export-enquiries-btn')?.addEventListener('click', () => {
      const rows = YAAVUMStore.getState().enquiries;
      u.exportCSV(
        'yaavum-enquiries.csv',
        ['ID', 'Event Type', 'Service', 'District', 'Event Date', 'Budget', 'Status', 'Response Mins', 'Consent'],
        rows.map((e) => [e.id, e.eventType, e.service, e.district, e.eventDate, e.budget, e.status, e.responseMins ?? 'Pending', e.consentLogged ? 'Yes' : 'No'])
      );
    });
  });
})();
