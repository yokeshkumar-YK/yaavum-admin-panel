/* ==========================================================================
   YAAVUM Admin Panel — Reviews & Trust Moderation (js/admin/reviews.js)
   Handles rating distribution, verified booking tags, flagged reviews
   and approve/hide moderation actions (Blueprint Section 9).
   ========================================================================== */

(function () {
  'use strict';

  const u = YAAVUMUtils;
  let activeTab = 'all';

  function renderSummary(reviews) {
    const avg = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : '0.0';
    document.getElementById('avg-rating-score').textContent = avg;
    document.getElementById('total-reviews-count').textContent = `Based on ${reviews.length} submitted reviews`;

    const bars = [5, 4, 3, 2, 1].map((star) => {
      const count = reviews.filter((r) => r.rating === star).length;
      const pct = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
      return `
        <div class="rating-bar-row">
          <span>${star} ★</span>
          <div class="progress"><div class="progress__fill ${star <= 2 ? 'danger' : ''}" style="width:${pct}%"></div></div>
          <span class="tabular-nums" style="text-align:right;">${count}</span>
        </div>
      `;
    }).join('');
    document.getElementById('rating-bars-container').innerHTML = bars;
  }

  function renderReviews() {
    const state = YAAVUMStore.getState();
    renderSummary(state.reviews);

    document.getElementById('rev-tab-all').textContent = state.reviews.length;
    document.getElementById('rev-tab-pending').textContent = state.reviews.filter((r) => r.status === 'Pending').length;
    document.getElementById('rev-tab-flagged').textContent = state.reviews.filter((r) => r.status === 'Flagged').length;
    document.getElementById('rev-tab-approved').textContent = state.reviews.filter((r) => r.status === 'Approved').length;

    const q = (document.getElementById('review-search')?.value || '').trim().toLowerCase();
    const list = state.reviews.filter((r) => {
      if (activeTab !== 'all' && r.status.toLowerCase() !== activeTab) return false;
      if (q && !`${r.vendor} ${r.customer} ${r.comment} ${r.flagReason || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const wrap = document.getElementById('reviews-list');
    if (!list.length) {
      wrap.innerHTML = `<div class="empty-state"><h3>No reviews in this queue</h3></div>`;
      return;
    }

    wrap.innerHTML = list.map((r) => `
      <div class="review-row">
        <div class="review-row__head">
          <div>
            <strong>${u.escapeHtml(r.vendor)}</strong>
            <div class="text-xs text-muted">by ${u.escapeHtml(r.customer)} • ${u.escapeHtml(r.date)}</div>
          </div>
          <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
            <span class="stars" aria-label="${r.rating} out of 5 stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
            ${r.verified ? '<span class="badge badge-teal no-dot">Verified Booking</span>' : '<span class="badge badge-neutral no-dot">Unverified</span>'}
            <span class="badge ${u.badgeClass(r.status)}">${u.escapeHtml(r.status)}</span>
          </div>
        </div>
        <p class="review-row__comment">${u.escapeHtml(r.comment)}</p>
        <div class="review-row__foot">
          <div>
            ${r.flagReason ? `<span class="badge badge-danger no-dot">Flag: ${u.escapeHtml(r.flagReason)}</span>` : '<span class="text-xs text-muted">No moderation flags</span>'}
          </div>
          <div class="action-group">
            ${r.status !== 'Approved' ? `<button class="btn btn-sm btn-success" data-rev-act="Approved" data-rev-id="${r.id}">Approve</button>` : ''}
            ${r.status !== 'Hidden' ? `<button class="btn btn-sm btn-danger-outline" data-rev-act="Hidden" data-rev-id="${r.id}">Hide</button>` : ''}
            ${r.status !== 'Flagged' ? `<button class="btn btn-sm btn-warning-outline" data-rev-act="Flagged" data-rev-id="${r.id}">Flag</button>` : ''}
          </div>
        </div>
      </div>
    `).join('');

    wrap.querySelectorAll('[data-rev-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-rev-id');
        const nextStatus = btn.getAttribute('data-rev-act');
        YAAVUMStore.update((s) => {
          const rev = s.reviews.find((x) => x.id === id);
          if (rev) rev.status = nextStatus;
        });
        YAAVUMStore.logAudit(`Review moderation → ${nextStatus}`, id, nextStatus === 'Hidden' ? 'danger' : 'info');
        u.showToast(`Review ${id} marked ${nextStatus}.`, 'success');
        if (window.YAAVUMSidebar) YAAVUMSidebar.render();
        renderReviews();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderReviews();
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeTab = btn.getAttribute('data-tab');
        renderReviews();
      });
    });
    document.getElementById('review-search')?.addEventListener('input', renderReviews);
  });
})();
