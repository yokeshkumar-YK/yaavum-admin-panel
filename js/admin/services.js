/* ==========================================================================
   YAAVUM Admin Panel — Service Groups Taxonomy (js/admin/services.js)
   Manages all 12 Explore Services groups (Blueprint Section 4.2),
   sub-services, display ordering, and clear pricing units.
   ========================================================================== */

(function () {
  'use strict';

  const u = YAAVUMUtils;

  function renderServices() {
    const state = YAAVUMStore.getState();
    const q = (document.getElementById('service-search')?.value || '').trim().toLowerCase();
    const pricing = document.getElementById('service-pricing-filter')?.value || '';

    const items = [...state.services]
      .sort((a, b) => a.order - b.order)
      .filter((s) => {
        if (pricing && s.pricingModel !== pricing) return false;
        if (q) {
          const hay = `${s.name} ${s.tamil} ${s.subServices.join(' ')} ${s.pricingModel}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

    document.getElementById('services-count-label').textContent = `${items.length} of ${state.services.length} service groups`;

    document.getElementById('services-grid').innerHTML = items.map((s) => `
      <article class="service-card ${s.urgentCapable && s.id === 'srv-12' ? 'urgent' : ''}">
        <div class="service-card__top">
          <div>
            <span class="service-order">#${String(s.order).padStart(2, '0')}</span>
            <h3 style="margin-top:8px;">${u.escapeHtml(s.name)}</h3>
            <div class="tamil-label">${u.escapeHtml(s.tamil)}</div>
          </div>
          <label class="switch" title="Toggle service group">
            <input type="checkbox" data-toggle-service="${s.id}" ${s.active ? 'checked' : ''} />
            <span class="switch-slider"></span>
          </label>
        </div>
        <div class="chip-list">
          ${s.subServices.map((sub) => `<span class="chip">${u.escapeHtml(sub)}</span>`).join('')}
        </div>
        <div class="service-card__metrics">
          <div><strong>${s.activeVendors}</strong><span>Active Vendors</span></div>
          <div><strong>${s.enquiriesCount}</strong><span>Enquiries</span></div>
        </div>
        <div class="service-card__footer">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <span class="badge badge-teal no-dot">${u.escapeHtml(s.pricingModel)}</span>
            ${s.urgentCapable ? '<span class="badge badge-urgent no-dot">Urgent-Capable</span>' : ''}
          </div>
          <button class="btn btn-sm btn-secondary" data-edit-service="${s.id}">Edit</button>
        </div>
      </article>
    `).join('') || `<div class="empty-state" style="grid-column:1/-1;"><h3>No matching service groups</h3></div>`;

    document.querySelectorAll('[data-toggle-service]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const id = chk.getAttribute('data-toggle-service');
        YAAVUMStore.update((st) => {
          const sv = st.services.find((x) => x.id === id);
          if (sv) sv.active = chk.checked;
        });
        u.showToast('Service group status updated.', 'success');
      });
    });

    document.querySelectorAll('[data-edit-service]').forEach((btn) => {
      btn.addEventListener('click', () => openServiceModal(btn.getAttribute('data-edit-service')));
    });
  }

  function openServiceModal(id = null) {
    const state = YAAVUMStore.getState();
    const existing = id ? state.services.find((x) => x.id === id) : null;
    const form = document.getElementById('service-form');
    YAAVUMValidate.clearFormErrors(form);
    form.reset();

    document.getElementById('service-modal-title').textContent = existing ? 'Edit Service Group' : 'Add Service Group';
    form.elements.id.value = existing?.id || '';
    form.elements.name.value = existing?.name || '';
    form.elements.tamil.value = existing?.tamil || '';
    form.elements.order.value = existing?.order ?? state.services.length + 1;
    form.elements.pricingModel.value = existing?.pricingModel || 'Starting Price';
    form.elements.subServices.value = existing ? existing.subServices.join(', ') : '';
    form.elements.urgentCapable.checked = Boolean(existing?.urgentCapable);
    YAAVUMModal.open('service-modal');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const filterSel = document.getElementById('service-pricing-filter');
    const modalSel = document.getElementById('service-pricing-select');
    YAAVUMStore.PRICING_MODELS.forEach((m) => {
      filterSel?.add(new Option(m, m));
      modalSel?.add(new Option(m, m));
    });

    renderServices();
    document.getElementById('service-search')?.addEventListener('input', renderServices);
    filterSel?.addEventListener('change', renderServices);
    document.getElementById('add-service-btn')?.addEventListener('click', () => openServiceModal(null));

    document.getElementById('service-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      if (!YAAVUMValidate.requireFields(form, [{ name: 'name', required: true }, { name: 'tamil', required: true }, { name: 'subServices', required: true }])) return;
      const id = form.elements.id.value;
      const payload = {
        name: form.elements.name.value.trim(),
        tamil: form.elements.tamil.value.trim(),
        order: Number(form.elements.order.value || 1),
        pricingModel: form.elements.pricingModel.value,
        subServices: form.elements.subServices.value.split(',').map((s) => s.trim()).filter(Boolean),
        urgentCapable: form.elements.urgentCapable.checked
      };

      YAAVUMStore.update((st) => {
        if (id) {
          const sv = st.services.find((x) => x.id === id);
          if (sv) Object.assign(sv, payload);
        } else {
          st.services.push({
            id: 'srv-' + String(st.services.length + 1).padStart(2, '0'),
            activeVendors: 0,
            enquiriesCount: 0,
            active: true,
            ...payload
          });
        }
      });
      YAAVUMStore.logAudit(id ? 'Updated service group' : 'Added service group', payload.name, 'info');
      YAAVUMModal.close('service-modal');
      u.showToast(`Saved "${payload.name}".`, 'success');
      renderServices();
    });
  });
})();
