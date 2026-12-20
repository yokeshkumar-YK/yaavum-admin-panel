/* ==========================================================================
   YAAVUM Admin Panel — Form Validation Utilities (js/common/validation.js)
   ========================================================================== */

(function (global) {
  'use strict';

  const YAAVUMValidate = {
    isEmail(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());
    },

    isPhone(value) {
      const digits = String(value || '').replace(/\D/g, '');
      return digits.length >= 10 && digits.length <= 13;
    },

    setError(inputEl, message) {
      if (!inputEl) return;
      inputEl.classList.add('invalid');
      const errEl = inputEl.closest('.form-group')?.querySelector('.form-error');
      if (errEl) errEl.textContent = message;
    },

    clearError(inputEl) {
      if (!inputEl) return;
      inputEl.classList.remove('invalid');
      const errEl = inputEl.closest('.form-group')?.querySelector('.form-error');
      if (errEl) errEl.textContent = '';
    },

    clearFormErrors(formEl) {
      if (!formEl) return;
      formEl.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
      formEl.querySelectorAll('.form-error').forEach((el) => { el.textContent = ''; });
    },

    requireFields(formEl, rules) {
      this.clearFormErrors(formEl);
      let valid = true;
      rules.forEach((rule) => {
        const input = formEl.querySelector(`[name="${rule.name}"]`);
        if (!input) return;
        const val = String(input.value || '').trim();
        if (rule.required && !val) {
          this.setError(input, rule.message || 'This field is required.');
          valid = false;
        } else if (rule.type === 'email' && val && !this.isEmail(val)) {
          this.setError(input, 'Enter a valid email address.');
          valid = false;
        } else if (rule.type === 'phone' && val && !this.isPhone(val)) {
          this.setError(input, 'Enter a valid 10–13 digit phone number.');
          valid = false;
        } else if (rule.minLength && val.length < rule.minLength) {
          this.setError(input, `Must be at least ${rule.minLength} characters.`);
          valid = false;
        }
      });
      return valid;
    }
  };

  global.YAAVUMValidate = YAAVUMValidate;
})(window);
