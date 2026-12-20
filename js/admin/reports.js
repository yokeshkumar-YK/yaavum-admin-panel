/* ==========================================================================
   YAAVUM Admin Panel — Analytics, KPIs & Reports (js/admin/reports.js)
   Mirrors Blueprint Section 8 (Revenue), 16 (Roadmap), 17 (KPIs), 18 (Risks).
   ========================================================================== */

(function () {
  'use strict';

  const u = YAAVUMUtils;

  function renderReports() {
    const state = YAAVUMStore.getState();

    // Marketplace KPI Matrix (Section 17)
    const totalEnq = state.trends.enquiries[state.trends.enquiries.length - 1];
    const totalResp = state.trends.responded[state.trends.responded.length - 1];
    const totalQuotes = state.trends.quotations[state.trends.quotations.length - 1];
    const liqPct = Math.round((totalResp / totalEnq) * 100);
    const quotePct = Math.round((totalQuotes / totalEnq) * 100);
    const avgComplete = Math.round(state.vendors.reduce((s, v) => s + v.profileComplete, 0) / state.vendors.length);

    document.getElementById('kpi-liquidity').textContent = `${liqPct}%`;
    document.getElementById('kpi-quote-conv').textContent = `${quotePct}%`;
    document.getElementById('kpi-profile-avg').textContent = `${avgComplete}%`;
    document.getElementById('kpi-active-supply').textContent = state.vendors.filter((v) => v.status === 'Approved').length;
    document.getElementById('kpi-repeat-rate').textContent = '34%';
    document.getElementById('kpi-open-support').textContent = state.supportTickets.filter((t) => t.status !== 'Resolved').length;

    // District Supply vs Demand Bar Chart
    const distLabels = ['Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem', 'Thanjavur'];
    const demandData = [68, 49, 36, 22, 18, 21];
    const supplyData = [
      state.vendors.filter((v) => v.district === 'Chennai').length * 6,
      state.vendors.filter((v) => v.district === 'Coimbatore').length * 6,
      state.vendors.filter((v) => v.district === 'Madurai').length * 6,
      state.vendors.filter((v) => v.district === 'Tiruchirappalli').length * 6,
      state.vendors.filter((v) => v.district === 'Salem').length * 6,
      state.vendors.filter((v) => v.district === 'Thanjavur').length * 6
    ];
    u.renderBarChart(document.getElementById('district-compare-chart'), distLabels, [
      { name: 'Enquiry Demand', data: demandData, color: '#0D3B38' },
      { name: 'Supply Index', data: supplyData, color: '#119486' }
    ]);

    // Conversion Funnel
    const funnelSteps = [
      { label: 'Vendor Profile Views', val: 1480, pct: 100 },
      { label: 'Enquiry Started', val: 382, pct: 74 },
      { label: 'Completed Enquiries (Consent)', val: 214, pct: 56 },
      { label: 'Vendor Responses Received', val: 191, pct: 48 },
      { label: 'Quotations Shared (Phase 2)', val: 124, pct: 32 }
    ];
    document.getElementById('funnel-container').innerHTML = funnelSteps.map((f) => `
      <div class="funnel-row">
        <div class="funnel-row__head"><strong>${f.label}</strong><span class="tabular-nums">${f.val.toLocaleString('en-IN')}</span></div>
        <div class="funnel-bar-track"><div class="funnel-bar-fill" style="width:${f.pct}%">${f.pct}%</div></div>
      </div>
    `).join('');

    // Top Event Categories Chart
    const topEvents = [...state.events].sort((a, b) => b.enquiriesCount - a.enquiriesCount).slice(0, 6);
    u.renderBarChart(document.getElementById('top-events-chart'), topEvents.map((e) => e.name.split(' ')[0]), [
      { name: 'Enquiries', data: topEvents.map((e) => e.enquiriesCount), color: '#0D7A6E' }
    ]);

    // Revenue Readiness Table (Section 8)
    const streams = [
      { name: 'Freemium vendor listing', stage: 'Launch / MVP', status: 'Active', readiness: 100 },
      { name: 'Vendor subscription tiers', stage: 'Post-pilot', status: 'Planned', readiness: 60 },
      { name: 'Featured placement (disclosed)', stage: 'Traffic threshold', status: 'Planned', readiness: 40 },
      { name: 'Qualified lead fee', stage: 'Dispute rules defined', status: 'Research', readiness: 25 },
      { name: 'Booking commission', stage: 'Phase 3 Payments', status: 'Deferred', readiness: 15 }
    ];
    document.getElementById('revenue-streams-body').innerHTML = streams.map((s) => `
      <tr>
        <td><strong>${s.name}</strong></td>
        <td class="text-sm text-secondary">${s.stage}</td>
        <td><span class="badge ${s.status === 'Active' ? 'badge-success' : 'badge-neutral'}">${s.status}</span></td>
        <td style="width:160px;">
          <div style="display:flex;align-items:center;gap:8px;">
            <div class="progress"><div class="progress__fill" style="width:${s.readiness}%"></div></div>
            <span class="text-xs tabular-nums">${s.readiness}%</span>
          </div>
        </td>
      </tr>
    `).join('');

    // Support & Reported Cases Table
    const tBody = document.getElementById('support-tickets-body');
    tBody.innerHTML = state.supportTickets.map((t) => `
      <tr>
        <td><strong>${u.escapeHtml(t.id)}</strong></td>
        <td>${u.escapeHtml(t.type)}</td>
        <td>${u.escapeHtml(t.subject)}<div class="text-xs text-muted">${u.escapeHtml(t.party)} • ${u.escapeHtml(t.district)}</div></td>
        <td><span class="badge ${t.priority === 'High' ? 'badge-danger' : 'badge-warning'} no-dot">${u.escapeHtml(t.priority)}</span></td>
        <td><span class="badge ${u.badgeClass(t.status)}">${u.escapeHtml(t.status)}</span></td>
        <td>
          ${t.status !== 'Resolved' ? `<button class="btn btn-sm btn-success" data-resolve-tkt="${t.id}">Resolve</button>` : '<span class="text-xs text-muted">Done</span>'}
        </td>
      </tr>
    `).join('');

    tBody.querySelectorAll('[data-resolve-tkt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-resolve-tkt');
        YAAVUMStore.update((s) => {
          const tk = s.supportTickets.find((x) => x.id === id);
          if (tk) tk.status = 'Resolved';
        });
        YAAVUMStore.logAudit('Resolved support / report case', id, 'info');
        u.showToast(`Ticket ${id} marked Resolved.`, 'success');
        renderReports();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderReports();
    document.getElementById('print-report-btn')?.addEventListener('click', () => window.print());
    document.getElementById('export-kpi-btn')?.addEventListener('click', () => {
      const state = YAAVUMStore.getState();
      u.exportCSV(
        'yaavum-event-demand-report.csv',
        ['Event Category', 'Tamil Label', 'Mapped Services', 'Enquiries Count', 'Sensitive Workflow'],
        state.events.map((e) => [e.name, e.tamil, e.services.length, e.enquiriesCount, e.sensitive ? 'Yes' : 'No'])
      );
    });
  });
})();
