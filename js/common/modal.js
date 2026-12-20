/* ==========================================================================
   YAAVUM Admin Panel — Reusable Modal & Confirm Dialog (js/common/modal.js)
   ========================================================================== */

(function (global) {
  'use strict';

  function openModal(id) {
    const el = typeof id === 'string' ? document.getElementById(id) : id;
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = typeof id === 'string' ? document.getElementById(id) : id;
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal-backdrop.open')) {
      document.body.style.overflow = '';
    }
  }

  function createDynamicModal({ title, bodyHtml, footerHtml = '', size = '' }) {
    const existing = document.getElementById('yv-dynamic-modal');
    if (existing) existing.remove();

    const backdrop = document.createElement('div');
    backdrop.id = 'yv-dynamic-modal';
    backdrop.className = 'modal-backdrop';
    backdrop.innerHTML = `
      <div class="modal ${size}" role="dialog" aria-modal="true" aria-label="${global.YAAVUMUtils.escapeHtml(title)}">
        <div class="modal-header">
          <h3 class="modal-title">${global.YAAVUMUtils.escapeHtml(title)}</h3>
          <button type="button" class="btn-icon" data-close-modal aria-label="Close">&times;</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeModal(backdrop);
        setTimeout(() => backdrop.remove(), 220);
      });
    });

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop);
        setTimeout(() => backdrop.remove(), 220);
      }
    });

    requestAnimationFrame(() => openModal(backdrop));
    return backdrop;
  }

  function confirmDialog({ title = 'Confirm action', message = 'Are you sure?', confirmText = 'Confirm', danger = false }) {
    return new Promise((resolve) => {
      const modal = createDynamicModal({
        title,
        size: 'modal-sm',
        bodyHtml: `<p style="font-size:0.9rem;color:var(--yv-text-secondary);line-height:1.55;">${global.YAAVUMUtils.escapeHtml(message)}</p>`,
        footerHtml: `
          <button type="button" class="btn btn-secondary" data-dialog-cancel>Cancel</button>
          <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" data-dialog-ok>${global.YAAVUMUtils.escapeHtml(confirmText)}</button>
        `
      });

      const done = (result) => {
        closeModal(modal);
        setTimeout(() => modal.remove(), 220);
        resolve(result);
      };

      modal.querySelector('[data-dialog-cancel]').addEventListener('click', () => done(false));
      modal.querySelector('[data-dialog-ok]').addEventListener('click', () => done(true));
    });
  }

  document.addEventListener('click', (e) => {
    const closer = e.target.closest('[data-modal-close]');
    if (closer) {
      const targetId = closer.getAttribute('data-modal-close');
      if (targetId) closeModal(targetId);
      else {
        const bd = closer.closest('.modal-backdrop');
        if (bd) closeModal(bd);
      }
    }
    if (e.target.classList.contains('modal-backdrop') && e.target.id !== 'yv-dynamic-modal') {
      closeModal(e.target);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const openModals = document.querySelectorAll('.modal-backdrop.open');
      const last = openModals[openModals.length - 1];
      if (last) {
        closeModal(last);
        if (last.id === 'yv-dynamic-modal') setTimeout(() => last.remove(), 220);
      }
    }
  });

  global.YAAVUMModal = { open: openModal, close: closeModal, show: createDynamicModal, confirm: confirmDialog };
})(window);
