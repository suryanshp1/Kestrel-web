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

  const tabs = Array.from(document.querySelectorAll('[data-example-tab]'));
  const panels = Array.from(document.querySelectorAll('[data-example-panel]'));
  if (tabs.length > 0 && panels.length > 0) {
    const activate = (targetId) => {
      for (const tab of tabs) {
        const active = tab.getAttribute('data-example-tab') === targetId;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
        tab.classList.toggle('is-active', active);
        tab.tabIndex = active ? 0 : -1;
      }
      for (const panel of panels) {
        const active = panel.getAttribute('data-example-panel') === targetId;
        panel.hidden = !active;
      }
    };

    for (let i = 0; i < tabs.length; i++) {
      const tab = tabs[i];
      tab.addEventListener('click', () => {
        const id = tab.getAttribute('data-example-tab');
        if (id) activate(id);
      });
      tab.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
          return;
        }
        event.preventDefault();
        const delta = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1 : -1;
        const next = tabs[(i + delta + tabs.length) % tabs.length];
        next.focus();
        const id = next.getAttribute('data-example-tab');
        if (id) activate(id);
      });
    }
  }
})();
