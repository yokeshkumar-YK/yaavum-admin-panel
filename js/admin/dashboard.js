/* ==========================================================================
   YAAVUM Admin Panel — Executive Dashboard Logic (js/admin/dashboard.js)
   Highlights Blueprint Section 17 North Star Metric:
   "Share of genuine customer enquiries receiving timely vendor responses."
   ========================================================================== */

(function () {
  'use strict';

  function renderDashboard() {
    const state = YAAVUMStore.getState();
    const range = document.getElementById('dashboard-range')?.value || '6m';
    const u = YAAVUMUtils;

    // North Star KPI calculations
    const totalEnq = state.enquiries.length;
    const respondedEnq = state.enquiries.filter((e) => e.responseMins !== null).length;
    const responseShare = totalEnq ? Math.round((respondedEnq / totalEnq) * 100) : 0;
    const times = state.enquiries.filter((e) => e.responseMins !== null).map((e) => e.responseMins).sort((a, b) => a - b);
    const medianResp = times.length ? times[Math.floor(times.length / 2)] : 0;

    document.getElementById('ns-response-share').textContent = `${responseShare}%`;
    document.getElementById('ns-median-time').textContent = `${medianResp} min`;

    // Main KPI cards
    const approvedVendors = state.vendors.filter((v) => v.status === 'Approved').length;
    const pendingVendors = state.vendors.filter((v) => v.status === 'Pending Review').length;
    const urgentActive = state.enquiries.filter((e) => e.urgent).length;
    const openReviews = state.reviews.filter((r) => r.status === 'Pending' || r.status === 'Flagged').length;

    document.getElementById('kpi-vendors').textContent = approvedVendors;
    document.getElementById('kpi-vendors-meta').textContent = `${pendingVendors} awaiting verification`;
    document.getElementById('kpi-customers').textContent = state.customers.length;
    document.getElementById('kpi-enquiries').textContent = state.trends.enquiries[state.trends.enquiries.length - 1];
    document.getElementById('kpi-enquiries-meta').textContent = `${totalEnq} live in pilot queue (${urgentActive} urgent)`;
    document.getElementById('kpi-moderation').textContent = pendingVendors + openReviews;
    document.getElementById('kpi-moderation-meta').textContent = `${pendingVendors} vendors • ${openReviews} reviews`;

    // Trend Line Chart
    const sliceCount = range === '3m' ? 3 : 6;
    const labels = state.trends.labels.slice(-sliceCount);
    u.renderLineChart(document.getElementById('enquiries-trend-chart'), labels, [
      { name: 'Completed Enquiries', data: state.trends.enquiries.slice(-sliceCount), color: '#0D3B38' },
      { name: 'Vendor Responses', data: state.trends.responded.slice(-sliceCount), color: '#119486' },
      { name: 'Quotations Sent', data: state.trends.quotations.slice(-sliceCount), color: '#D97706' }
    ]);

    // Vendor Verification Donut Chart
    const tiers = [
      { label: 'Platform Partner', value: state.vendors.filter((v) => v.verificationTier === 'Platform Partner').length, color: '#0D3B38' },
      { label: 'Documents Reviewed', value: state.vendors.filter((v) => v.verificationTier === 'Documents Reviewed').length, color: '#119486' },
      { label: 'Contact Verified', value: state.vendors.filter((v) => v.verificationTier === 'Contact Verified').length, color: '#D97706' },
      { label: 'Unverified', value: state.vendors.filter((v) => v.verificationTier === 'Unverified').length, color: '#DC2626' }
    ];
    u.renderDonutChart(document.getElementById('vendor-tier-chart'), tiers);

    // Urgent Funeral Alert Callout
    const urgentBox = document.getElementById('urgent-callout-container');
    const urgentList = state.enquiries.filter((e) => e.urgent);
    if (urgentBox && urgentList.length) {
      urgentBox.innerHTML = `
        <div class="callout urgent">
          <div class="callout__icon">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div class="callout__body">
            <div class="callout__title">Sensitive Urgent Funeral Workflow Active (${urgentList.length} case)</div>
            <div>Handled with dignity, minimum data collection, and opt-in verified vendors only (Blueprint Section 10). Automated marketing messages are disabled.</div>
          </div>
          <a href="manage-enquiries.html" class="btn btn-sm btn-secondary">Inspect Queue</a>
        </div>
      `;
    }

    // Pending Vendor Verification Queue
    const queueEl = document.getElementById('pending-vendors-queue');
    const pendingList = state.vendors.filter((v) => v.status === 'Pending Review');
    if (!pendingList.length) {
      queueEl.innerHTML = `<div class="empty-state" style="padding:28px;"><h3>Verification queue clear</h3><p class="text-sm">All submitted vendors have been reviewed.</p></div>`;
    } else {
      queueEl.innerHTML = pendingList.map((v) => `
        <div class="queue-item">
          <div class="queue-item__main">
            <div class="avatar-circle soft">${u.initials(v.businessName)}</div>
            <div class="queue-item__info">
              <div class="queue-item__title">${u.escapeHtml(v.businessName)}</div>
              <div class="queue-item__meta">${u.escapeHtml(v.district)} • ${u.escapeHtml(v.services[0])} ${v.urgentOptIn ? '• <strong style="color:var(--yv-urgent)">Urgent Opt-in</strong>' : ''}</div>
            </div>
          </div>
          <div class="action-group">
            <button class="btn btn-sm btn-success" data-quick-approve="${v.id}">Approve</button>
            <a class="btn btn-sm btn-secondary" href="manage-vendors.html">Review</a>
          </div>
        </div>
      `).join('');

      queueEl.querySelectorAll('[data-quick-approve]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-quick-approve');
          YAAVUMStore.update((s) => {
            const vendor = s.vendors.find((x) => x.id === id);
            if (vendor) {
              vendor.status = 'Approved';
              vendor.verificationTier = 'Documents Reviewed';
            }
          });
          YAAVUMStore.logAudit('Quick-approved vendor from Dashboard', id, 'info');
          u.showToast(`Vendor ${id} approved and published.`, 'success');
          if (window.YAAVUMSidebar) YAAVUMSidebar.render();
          renderDashboard();
        });
      });
    }

    // Tamil Nadu District Coverage
    const distCounts = {};
    state.vendors.forEach((v) => {
      distCounts[v.district] = (distCounts[v.district] || 0) + 1;
    });
    const maxDist = Math.max(1, ...Object.values(distCounts));
    document.getElementById('district-supply-bars').innerHTML = Object.entries(distCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([district, count]) => `
        <div>
          <div class="district-row__head">
            <strong>${u.escapeHtml(district)}</strong>
            <span>${count} vendor${count > 1 ? 's' : ''}</span>
          </div>
          <div class="progress"><div class="progress__fill" style="width:${Math.round((count / maxDist) * 100)}%"></div></div>
        </div>
      `).join('');

    // Recent Audit / Activity Feed
    document.getElementById('recent-activity-list').innerHTML = state.auditLog.slice(0, 6).map((a) => `
      <div class="activity-item">
        <span class="activity-dot ${a.type}"></span>
        <div>
          <div><strong>${u.escapeHtml(a.actor)}</strong> — ${u.escapeHtml(a.action)} <span class="text-accent font-semibold">${u.escapeHtml(a.entity)}</span></div>
          <div class="activity-item__time">${u.escapeHtml(a.time)}</div>
        </div>
      </div>
    `).join('');

    // Recent Enquiries Snapshot Table
    document.getElementById('recent-enquiries-body').innerHTML = state.enquiries.slice(0, 5).map((e) => `
      <tr class="${e.urgent ? 'enquiry-urgent-row' : ''}">
        <td><strong>${u.escapeHtml(e.id)}</strong></td>
        <td>${u.escapeHtml(e.eventType)}<div class="text-xs text-muted">${u.escapeHtml(e.service)}</div></td>
        <td>${u.escapeHtml(e.district)}<div class="text-xs text-muted">${u.escapeHtml(e.locality)}</div></td>
        <td>${u.escapeHtml(e.eventDate)}</td>
        <td><span class="badge ${u.badgeClass(e.status)}">${u.escapeHtml(e.status)}</span></td>
        <td class="tabular-nums">${e.responseMins !== null ? `${e.responseMins} min` : '—'}</td>
      </tr>
    `).join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderDashboard();
    document.getElementById('dashboard-range')?.addEventListener('change', renderDashboard);
    document.getElementById('export-snapshot-btn')?.addEventListener('click', () => {
      const state = YAAVUMStore.getState();
      YAAVUMUtils.exportCSV(
        'yaavum-dashboard-enquiries.csv',
        ['ID', 'Event Type', 'Service', 'District', 'Event Date', 'Status', 'Response Mins'],
        state.enquiries.map((e) => [e.id, e.eventType, e.service, e.district, e.eventDate, e.status, e.responseMins ?? 'Pending'])
      );
    });
  });
})();
