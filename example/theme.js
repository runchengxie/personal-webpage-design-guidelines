(() => {
  const KEY = 'editorial-guide.theme';
  const MODES = ['system', 'light', 'dark'];
  const root = document.documentElement;
  const mq = matchMedia('(prefers-color-scheme: dark)');
  let mode = 'system';

  const storedMode = () => {
    try {
      const value = localStorage.getItem(KEY);
      if (value === 'light' || value === 'dark') return value;
      if (value !== null) localStorage.removeItem(KEY);
      return 'system';
    } catch {
      return null;
    }
  };

  const labels = () => {
    const zh = (root.lang || '').toLowerCase().startsWith('zh');
    return zh
      ? {
          text: { system: '跟随系统', light: '浅色', dark: '深色' },
          next: { system: '切换到跟随系统', light: '切换到浅色', dark: '切换到深色' },
        }
      : {
          text: { system: 'System', light: 'Light', dark: 'Dark' },
          next: { system: 'Use system theme', light: 'Switch to light mode', dark: 'Switch to dark mode' },
        };
  };

  const sync = () => {
    const button = document.getElementById('theme-toggle');
    if (!button) return;
    const copy = labels();
    const nextMode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
    const nextLabel = copy.next[nextMode];
    button.textContent = copy.text[mode];
    button.title = nextLabel;
    button.setAttribute('aria-label', `${copy.text[mode]} · ${nextLabel}`);
    button.hidden = false;
  };

  const apply = () => {
    root.dataset.themeMode = mode;
    root.dataset.theme = mode === 'system' ? (mq.matches ? 'dark' : 'light') : mode;
    sync();
  };

  const persist = () => {
    try {
      if (mode === 'system') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, mode);
    } catch {}
  };

  const readStored = () => {
    const stored = storedMode();
    if (stored !== null) mode = stored;
  };

  readStored();
  apply();

  mq.addEventListener('change', () => {
    if (mode === 'system') apply();
  });

  addEventListener('storage', (event) => {
    if (event.key !== KEY && event.key !== null) return;
    readStored();
    apply();
  });

  addEventListener('pageshow', () => {
    readStored();
    apply();
  });

  const init = () => {
    let button = document.getElementById('theme-toggle');
    if (!button) {
      button = document.createElement('button');
      button.id = 'theme-toggle';
      button.className = 'theme-toggle';
      button.type = 'button';
      document.querySelector('.language, .masthead a')?.after(button);
    }
    sync();
    button.addEventListener('click', () => {
      mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
      persist();
      apply();
    });
  };

  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', init);
  else init();
})();
