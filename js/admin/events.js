/* ==========================================================================
   YAAVUM Admin Panel — Event Categories Taxonomy (js/admin/events.js)
   Manages all 16 Main Explore Events categories (Section 4.1 & Appendix B)
   with bilingual Tamil/English labels, overlapping tags & sensitive flag.
   ========================================================================== */

(function () {
  'use strict';

  const u = YAAVUMUtils;
  let viewMode = 'grid';

  function renderEvents() {
    const state = YAAVUMStore.getState();
    const q = (document.getElementById('event-search')?.value || '').trim().toLowerCase();
    const filter = document.getElementById('event-filter')?.value || '';

    const items = state.events.filter((e) => {
      if (filter === 'active' && !e.active) return false;
      if (filter === 'inactive' && e.active) return false;
      if (filter === 'sensitive' && !e.sensitive) return false;
      if (q) {
        const hay = `${e.name} ${e.tamil} ${e.examples} ${e.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    document.getElementById('events-count-label').textContent = `${items.length} of ${state.events.length} occasion categories`;

    const gridWrap = document.getElementById('events-grid-view');
    const tableWrap = document.getElementById('events-table-view');
    gridWrap.style.display = viewMode === 'grid' ? 'grid' : 'none';
    tableWrap.style.display = viewMode === 'table' ? 'block' : 'none';

    if (viewMode === 'grid') {
      gridWrap.innerHTML = items.map((e) => `
        <article class="event-card ${e.sensitive ? 'sensitive' : ''} ${!e.active ? 'inactive' : ''}">
          <div class="event-card__head">
            <div>
              <div class="event-card__title">${u.escapeHtml(e.name)}</div>
              <div class="tamil-label">${u.escapeHtml(e.tamil)}</div>
            </div>
            <label class="switch" title="Toggle category visibility">
              <input type="checkbox" data-toggle-event="${e.id}" ${e.active ? 'checked' : ''} />
              <span class="switch-slider"></span>
            </label>
          </div>
          <p class="event-card__examples">${u.escapeHtml(e.examples)}</p>
          <div class="chip-list">
            ${e.sensitive ? '<span class="badge badge-urgent no-dot">Sensitive / Urgent Workflow</span>' : ''}
            ${e.tags.map((t) => `<span class="chip">#${u.escapeHtml(t)}</span>`).join('')}
          </div>
          <div class="event-card__meta">
            <span><strong>${e.services.length}</strong> mapped services • <strong>${e.enquiriesCount}</strong> enquiries</span>
            <button class="btn btn-sm btn-secondary" data-edit-event="${e.id}">Edit</button>
          </div>
        </article>
      `).join('') || `<div class="empty-state" style="grid-column:1/-1;"><h3>No matching categories</h3></div>`;
    } else {
      document.getElementById('events-tbody').innerHTML = items.map((e) => `
        <tr>
          <td><strong>${u.escapeHtml(e.name)}</strong><div class="tamil-label">${u.escapeHtml(e.tamil)}</div></td>
          <td class="text-sm text-secondary" style="max-width:300px;">${u.escapeHtml(e.examples)}</td>
          <td class="tabular-nums">${e.services.length} services</td>
          <td class="tabular-nums">${e.enquiriesCount}</td>
          <td>${e.sensitive ? '<span class="badge badge-urgent">Sensitive</span>' : '<span class="badge badge-teal">Standard</span>'}</td>
          <td><span class="badge ${e.active ? 'badge-success' : 'badge-neutral'}">${e.active ? 'Active' : 'Hidden'}</span></td>
          <td><button class="btn btn-sm btn-secondary" data-edit-event="${e.id}">Edit</button></td>
        </tr>
      `).join('');
    }

    document.querySelectorAll('[data-toggle-event]').forEach((chk) => {
      chk.addEventListener('change', () => {
        const id = chk.getAttribute('data-toggle-event');
        YAAVUMStore.update((s) => {
          const ev = s.events.find((x) => x.id === id);
          if (ev) ev.active = chk.checked;
        });
        YAAVUMStore.logAudit(`Toggled event category ${chk.checked ? 'Active' : 'Hidden'}`, id, 'info');
        u.showToast(`Category visibility updated.`, 'success');
        renderEvents();
      });
    });

    document.querySelectorAll('[data-edit-event]').forEach((btn) => {
      btn.addEventListener('click', () => openEventModal(btn.getAttribute('data-edit-event')));
    });
  }

  function openEventModal(eventId = null) {
    const state = YAAVUMStore.getState();
    const existing = eventId ? state.events.find((x) => x.id === eventId) : null;
    const modal = document.getElementById('event-modal');
    const form = document.getElementById('event-form');
    YAAVUMValidate.clearFormErrors(form);
    form.reset();

    document.getElementById('event-modal-title').textContent = existing ? 'Edit Event Category' : 'Add Event Category';
    form.elements.id.value = existing?.id || '';
    form.elements.name.value = existing?.name || '';
    form.elements.tamil.value = existing?.tamil || '';
    form.elements.examples.value = existing?.examples || '';
    form.elements.tags.value = existing ? existing.tags.join(', ') : '';
    form.elements.sensitive.checked = Boolean(existing?.sensitive);

    const svcWrap = document.getElementById('event-services-checks');
    svcWrap.innerHTML = state.services.map((s) => `
      <label class="checkbox-label">
        <input type="checkbox" name="mappedServices" value="${u.escapeHtml(s.name)}" ${existing?.services?.includes(s.name) ? 'checked' : ''} />
        <span>${u.escapeHtml(s.name)}</span>
      </label>
    `).join('');

    YAAVUMModal.open(modal);
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderEvents();
    document.getElementById('event-search')?.addEventListener('input', renderEvents);
    document.getElementById('event-filter')?.addEventListener('change', renderEvents);

    document.querySelectorAll('[data-view-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-view-mode]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        viewMode = btn.getAttribute('data-view-mode');
        renderEvents();
      });
    });

    document.getElementById('add-event-btn')?.addEventListener('click', () => openEventModal(null));

    document.getElementById('event-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      if (!YAAVUMValidate.requireFields(form, [{ name: 'name', required: true }, { name: 'tamil', required: true }, { name: 'examples', required: true }])) return;
      const id = form.elements.id.value;
      const payload = {
        name: form.elements.name.value.trim(),
        tamil: form.elements.tamil.value.trim(),
        examples: form.elements.examples.value.trim(),
        tags: form.elements.tags.value.split(',').map((t) => t.trim()).filter(Boolean),
        services: Array.from(form.querySelectorAll('input[name="mappedServices"]:checked')).map((el) => el.value),
        sensitive: form.elements.sensitive.checked
      };

      YAAVUMStore.update((s) => {
        if (id) {
          const ev = s.events.find((x) => x.id === id);
          if (ev) Object.assign(ev, payload);
        } else {
          s.events.push({
            id: 'evt-' + String(s.events.length + 1).padStart(2, '0'),
            slug: payload.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            enquiriesCount: 0,
            active: true,
            ...payload
          });
        }
      });
      YAAVUMStore.logAudit(id ? 'Updated event category' : 'Added event category', payload.name, 'info');
      YAAVUMModal.close('event-modal');
      u.showToast(`Saved "${payload.name}".`, 'success');
      renderEvents();
    });
  });
})();
