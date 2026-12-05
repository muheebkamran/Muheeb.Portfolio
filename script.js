(() => {
  'use strict';

  const normalize = (value) => String(value || '').trim().toLowerCase();

  function enhanceRepositories(browser) {
    const controls = browser.querySelector('[data-repository-controls]');
    const search = browser.querySelector('[data-repository-search]');
    const buttons = Array.from(browser.querySelectorAll('[data-filter]'));
    const results = browser.querySelector('[data-results-count]');
    const empty = browser.querySelector('[data-no-results]');
    const cards = Array.from(browser.querySelectorAll('[data-repo-card]')).map((element) => ({
      element,
      categories: normalize(element.dataset.category).split(/\s+/),
      searchText: normalize(element.dataset.search || element.textContent),
    }));

    // An incomplete enhancement must leave the original directory usable.
    if (!controls || !search || !buttons.length || !cards.length || !results || !empty) return;

    const selected = buttons.find((button) => button.getAttribute('aria-pressed') === 'true');
    let category = selected ? normalize(selected.dataset.filter) : 'all';

    function render() {
      const terms = normalize(search.value).split(/\s+/).filter(Boolean);
      let visible = 0;

      cards.forEach((card) => {
        const matchesCategory = category === 'all' || card.categories.includes(category);
        const matchesSearch = terms.every((term) => card.searchText.includes(term));
        card.element.hidden = !matchesCategory || !matchesSearch;
        if (!card.element.hidden) visible += 1;
      });

      buttons.forEach((button) => {
        button.setAttribute('aria-pressed', String(normalize(button.dataset.filter) === category));
      });
      results.textContent = `${visible} ${visible === 1 ? 'repository' : 'repositories'} shown`;
      empty.hidden = visible !== 0;
    }

    search.addEventListener('input', render);
    search.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && search.value) {
        search.value = '';
        render();
      }
    });

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        category = normalize(button.dataset.filter) || 'all';
        render();
      });
    });

    browser.querySelectorAll('[data-reset-filters]').forEach((button) => {
      button.addEventListener('click', () => {
        search.value = '';
        category = 'all';
        render();
        search.focus({ preventScroll: true });
      });
    });

    render();
    controls.hidden = false;
  }

  function copyWithSelection(text) {
    if (typeof document.execCommand !== 'function') return false;

    const previousFocus = document.activeElement;
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.setAttribute('aria-label', 'Email address to copy');
    field.style.cssText = 'position:fixed;left:-9999px;top:0;font-size:16px;';

    try {
      document.body.appendChild(field);
      field.focus({ preventScroll: true });
      field.select();
      return document.execCommand('copy') === true;
    } catch {
      return false;
    } finally {
      field.remove();
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus({ preventScroll: true });
      }
    }
  }

  function enhanceEmailCopy(button) {
    const area = button.closest('[data-copy-area]') || button.parentElement;
    const status = (area && area.querySelector('[data-copy-status]')) || document.querySelector('[data-copy-status]');
    const email = button.dataset.copyEmail || 'muheebkamran53@gmail.com';
    if (!status) return;

    let copying = false;
    button.addEventListener('click', async () => {
      if (copying) return;
      copying = true;
      button.setAttribute('aria-busy', 'true');
      status.textContent = 'Copying email address…';
      let copied = false;

      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          try {
            await navigator.clipboard.writeText(email);
            copied = true;
          } catch {
            copied = copyWithSelection(email);
          }
        } else {
          copied = copyWithSelection(email);
        }
      } catch {
        copied = false;
      } finally {
        status.textContent = copied
          ? 'Email address copied.'
          : `Copy could not complete. Select ${email} or use the email link.`;
        copying = false;
        button.removeAttribute('aria-busy');
      }
    });
    button.hidden = false;
  }

  function initialize() {
    document.querySelectorAll('[data-repository-browser]').forEach(enhanceRepositories);
    document.querySelectorAll('[data-copy-email]').forEach(enhanceEmailCopy);
    if (typeof window.print === 'function') {
      document.querySelectorAll('[data-print-resume]').forEach((button) => {
        button.addEventListener('click', () => window.print());
        button.hidden = false;
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
