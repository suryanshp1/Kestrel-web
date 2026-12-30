(() => {
  const buttons = document.querySelectorAll('[data-copy]');
  for (const button of buttons) {
    button.addEventListener('click', async () => {
      const value = button.getAttribute('data-copy');
      if (!value) return;
      const label = button.querySelector('[data-copy-label]');
      const original = label ? label.textContent : 'Copy';
      try {
        await navigator.clipboard.writeText(value);
        button.setAttribute('data-copied', 'true');
        if (label) label.textContent = 'Copied';
      } catch {
        const area = document.createElement('textarea');
        area.value = value;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
        button.setAttribute('data-copied', 'true');
        if (label) label.textContent = 'Copied';
      }
      window.setTimeout(() => {
        button.removeAttribute('data-copied');
        if (label) label.textContent = original;
      }, 1600);
    });
  }

  const wireTabs = (tabAttr, panelAttr) => {
    const tabs = Array.from(document.querySelectorAll(`[${tabAttr}]`));
    const panels = Array.from(document.querySelectorAll(`[${panelAttr}]`));
    if (tabs.length === 0 || panels.length === 0) return;

    const activate = (targetId) => {
      for (const tab of tabs) {
        const active = tab.getAttribute(tabAttr) === targetId;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.classList.toggle('is-active', active);
        tab.tabIndex = active ? 0 : -1;
      }
      for (const panel of panels) {
        const active = panel.getAttribute(panelAttr) === targetId;
        panel.hidden = !active;
        if (active) {
          panel.classList.remove('is-entering');
          void panel.offsetWidth;
          panel.classList.add('is-entering');
        }
      }
    };

    for (let i = 0; i < tabs.length; i++) {
      const tab = tabs[i];
      tab.addEventListener('click', () => {
        const id = tab.getAttribute(tabAttr);
        if (id) activate(id);
      });
      tab.addEventListener('keydown', (event) => {
        if (
          event.key !== 'ArrowDown' &&
          event.key !== 'ArrowUp' &&
          event.key !== 'ArrowRight' &&
          event.key !== 'ArrowLeft'
        ) {
          return;
        }
        event.preventDefault();
        const delta = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
        const next = tabs[(i + delta + tabs.length) % tabs.length];
        next.focus();
        const id = next.getAttribute(tabAttr);
        if (id) activate(id);
      });
    }
  };

  wireTabs('data-example-tab', 'data-example-panel');
  wireTabs('data-tour-tab', 'data-tour-panel');

  const dialog = document.getElementById('screenshot-lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    let items = [];
    try {
      items = JSON.parse(dialog.getAttribute('data-lightbox-items') || '[]');
    } catch {
      items = [];
    }
    const imgEl = dialog.querySelector('[data-lightbox-img]');
    const urlEl = dialog.querySelector('[data-lightbox-url]');
    const titleEl = dialog.querySelector('[data-lightbox-title]');
    const captionEl = dialog.querySelector('[data-lightbox-caption]');
    const counterEl = dialog.querySelector('[data-lightbox-counter]');
    const prevBtn = dialog.querySelector('[data-lightbox-prev]');
    const nextBtn = dialog.querySelector('[data-lightbox-next]');
    const closeBtn = dialog.querySelector('[data-lightbox-close]');
    let index = 0;
    let lastTrigger = null;

    const render = (i) => {
      if (!items.length) return;
      index = ((i % items.length) + items.length) % items.length;
      const item = items[index];
      if (imgEl) {
        imgEl.setAttribute('src', item.src);
        imgEl.setAttribute('alt', item.alt || item.title || '');
      }
      if (urlEl) urlEl.textContent = item.url || '';
      if (titleEl) titleEl.textContent = item.title || '';
      if (captionEl) captionEl.textContent = item.caption || '';
      if (counterEl) counterEl.textContent = `${index + 1} / ${items.length}`;
    };

    const triggers = document.querySelectorAll('[data-lightbox-open]');
    for (const trigger of triggers) {
      trigger.addEventListener('click', () => {
        const raw = Number(trigger.getAttribute('data-lightbox-open') || '0');
        lastTrigger = trigger;
        render(Number.isFinite(raw) ? raw : 0);
        dialog.showModal();
        closeBtn?.focus();
      });
    }

    prevBtn?.addEventListener('click', () => render(index - 1));
    nextBtn?.addEventListener('click', () => render(index + 1));
    closeBtn?.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        render(index - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        render(index + 1);
      }
    });

    dialog.addEventListener('close', () => {
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    });
  }
})();
