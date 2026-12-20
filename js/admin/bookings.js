/* ==========================================================================
   YAAVUM Admin Panel — Bookings & Quotations (js/admin/bookings.js)
   Tracks Phase 2/3 structured quotations & pilot booking records (Section 7).
   ========================================================================== */

(function () {
  "use strict";

  const u = YAAVUMUtils;

  function renderBookings() {
    const state = YAAVUMStore.getState();
    const q = (document.getElementById("booking-search")?.value || "")
      .trim()
      .toLowerCase();
    const status =
      document.getElementById("booking-status-filter")?.value || "";

    const confirmedVal = state.bookings
      .filter((b) => b.status === "Confirmed" || b.status === "Completed")
      .reduce((s, b) => s + b.amount, 0);
    document.getElementById("bkg-stat-total").textContent =
      state.bookings.length;
    document.getElementById("bkg-stat-confirmed").textContent =
      state.bookings.filter(
        (b) => b.status === "Confirmed" || b.status === "Completed",
      ).length;
    document.getElementById("bkg-stat-value").textContent =
      u.formatINR(confirmedVal);
    document.getElementById("bkg-stat-disputed").textContent =
      state.bookings.filter((b) => b.status === "Disputed").length;

    const rows = state.bookings.filter((b) => {
      if (status && b.status !== status) return false;
      if (q) {
        const hay =
          `${b.id} ${b.enquiryId} ${b.quoteRef} ${b.customer} ${b.vendor} ${b.district}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const tbody = document.getElementById("bookings-tbody");
    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><h3>No matching booking records</h3></div></td></tr>`;
      return;
    }

    tbody.innerHTML = rows
      .map(
        (b) => `
      <tr>
        <td>
          <strong>${u.escapeHtml(b.id)}</strong>
          <div class="text-xs text-muted">${u.escapeHtml(b.quoteRef)} • ${u.escapeHtml(b.enquiryId)}</div>
        </td>
        <td>
          <div class="font-semibold">${u.escapeHtml(b.customer)}</div>
          <div class="text-xs text-muted">→ ${u.escapeHtml(b.vendor)}</div>
        </td>
        <td>${u.escapeHtml(b.eventType)}<div class="text-xs text-muted">${u.escapeHtml(b.district)}</div></td>
        <td class="tabular-nums">${u.escapeHtml(b.eventDate)}</td>
        <td class="tabular-nums font-semibold">${u.formatINR(b.amount)}<div class="text-xs text-muted" style="font-weight:500;">${u.escapeHtml(b.paymentStatus)}</div></td>
        <td><span class="badge ${u.badgeClass(b.status)}">${u.escapeHtml(b.status)}</span></td>
        <td><button class="btn btn-sm btn-secondary" data-view-bkg="${b.id}">Timeline</button></td>
      </tr>
    `,
      )
      .join("");

    tbody.querySelectorAll("[data-view-bkg]").forEach((btn) => {
      btn.addEventListener("click", () =>
        openBookingModal(btn.getAttribute("data-view-bkg")),
      );
    });
  }

  function openBookingModal(id) {
    const b = YAAVUMStore.getState().bookings.find((x) => x.id === id);
    if (!b) return;

    const modal = YAAVUMModal.show({
      title: `Booking Record ${b.id}`,
      bodyHtml: `
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <span class="badge ${u.badgeClass(b.status)}">${u.escapeHtml(b.status)}</span>
          <span class="badge badge-neutral no-dot">${u.escapeHtml(b.quoteRef)}</span>
        </div>
        <div class="detail-grid">
          <div><div class="detail-item__label">Customer</div><div class="detail-item__value">${u.escapeHtml(b.customer)}</div></div>
          <div><div class="detail-item__label">Vendor</div><div class="detail-item__value">${u.escapeHtml(b.vendor)}</div></div>
          <div><div class="detail-item__label">Agreed Amount</div><div class="detail-item__value">${u.formatINR(b.amount)}</div></div>
          <div><div class="detail-item__label">Settlement Mode</div><div class="detail-item__value">${u.escapeHtml(b.paymentStatus)}</div></div>
        </div>
        <div class="detail-item__label" style="margin-bottom:10px;">Status & Timestamp History</div>
        <div class="timeline" style="margin-bottom:18px;">
          ${b.timeline.map((t) => `<div class="timeline-item"><div><strong>${u.escapeHtml(t.step)}</strong></div><div class="timeline-item__time">${u.escapeHtml(t.time)}</div></div>`).join("")}
        </div>
        <div class="form-group">
          <label class="form-label" for="modal-bkg-status">Update Status</label>
          <select id="modal-bkg-status" class="form-select">
            ${[
              "Quotation Sent",
              "Change Requested",
              "Confirmed",
              "Completed",
              "Disputed",
              "Cancelled",
            ]
              .map(
                (s) =>
                  `<option value="${s}" ${b.status === s ? "selected" : ""}>${s}</option>`,
              )
              .join("")}
          </select>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-secondary" data-bkg-close>Close</button>
        <button type="button" class="btn btn-primary" data-bkg-save>Update Status</button>
      `,
    });

    const closeIt = () => {
      YAAVUMModal.close(modal);
      setTimeout(() => modal.remove(), 220);
    };
    modal.querySelector("[data-bkg-close]").addEventListener("click", closeIt);
    modal.querySelector("[data-bkg-save]").addEventListener("click", () => {
      const next = modal.querySelector("#modal-bkg-status").value;
      const now = new Date().toISOString().slice(0, 16).replace("T", " ");
      YAAVUMStore.update((s) => {
        const target = s.bookings.find((x) => x.id === id);
        if (target) {
          target.status = next;
          target.timeline.push({
            step: `Status updated to ${next} by Admin`,
            time: now,
          });
        }
      });
      YAAVUMStore.logAudit(
        `Booking status → ${next}`,
        id,
        next === "Disputed" ? "danger" : "info",
      );
      u.showToast(`Booking ${id} updated to ${next}.`, "success");
      closeIt();
      renderBookings();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("q"))
      document.getElementById("booking-search").value = params.get("q");
    renderBookings();
    document
      .getElementById("booking-search")
      ?.addEventListener("input", renderBookings);
    document
      .getElementById("booking-status-filter")
      ?.addEventListener("change", renderBookings);
  });
})();
