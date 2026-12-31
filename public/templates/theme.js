  (() => {
    const root = document.documentElement, mq = matchMedia('(prefers-color-scheme: dark)');
    let pref = null;
    try { const v = localStorage.getItem('editorial-guide.theme'); pref = v === 'light' || v === 'dark' ? v : null; } catch {}
    const btn = () => document.getElementById('theme-toggle');
    const sync = () => {
      const b = btn(); if (!b) return;
      const label = b.dataset[root.dataset.theme === 'dark' ? 'toLight' : 'toDark'];
      b.setAttribute('aria-label', label); b.title = label;
    };
    const apply = (mode) => {
      root.dataset.theme = mode || (mq.matches ? 'dark' : 'light');
      sync();
    };
    apply(pref);
    mq.addEventListener('change', () => { if (!pref) apply(null); });
    addEventListener('DOMContentLoaded', () => {
      if (!btn()) {
        const zh = root.lang.startsWith('zh');
        const toggle = document.createElement('button');
        toggle.id = 'theme-toggle';
        toggle.dataset.toLight = zh ? '切换到浅色' : 'Switch to light mode';
        toggle.dataset.toDark = zh ? '切换到深色' : 'Switch to dark mode';
        toggle.textContent = '◐';
        toggle.style.cssText = 'font:1.2rem sans-serif;background:none;color:inherit;border:0;cursor:pointer;margin-inline:.4rem';
        const language = document.querySelector('.language, .masthead a');
        language?.after(toggle);
      }
      const b = btn(); if (!b) return;
      sync();
      b.addEventListener('click', () => {
        pref = root.dataset.theme === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('editorial-guide.theme', pref); } catch {}
        apply(pref);
      });
    });
  })();
