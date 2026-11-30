// Small page effects, adapted from the "Digital Serenity" idea and kept quiet:
// word-by-word headings, self-drawing grid lines with corner marks, a faint light that
// follows the mouse over dark sections, and a thin ring where you click.
(() => {
  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ── Word-by-word reveal: [data-words] ──
  const splitWords = (el) => {
    let i = 0;
    [...el.childNodes].forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (!part.trim()) { frag.append(part); return; }
          const w = document.createElement('span');
          w.className = 'wd';
          w.style.setProperty('--wi', i++);
          w.textContent = part;
          frag.append(w);
        });
        node.replaceWith(frag);
      } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR' && !node.classList.contains('sr-only')) {
        // an inline element (like a live number) moves as one word
        node.classList.add('wd');
        node.style.setProperty('--wi', i++);
      }
    });
  };
  document.querySelectorAll('[data-words]').forEach(splitWords);
  const words = [...document.querySelectorAll('[data-words]')];
  const show = (el) => el.classList.add('words-in');
  if (reduceMotion) words.forEach(show);
  else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        // The hero headline waits for the intro to clear.
        if (root.classList.contains('intro-playing')) addEventListener('intro:reveal', () => show(e.target), { once: true });
        else show(e.target);
      });
    }, { threshold: 0.3 });
    words.forEach((el) => io.observe(el));
  }

  // ── Grid lines and corner marks: [data-frame] ──
  const LINES = [['0', '20%', '100%', '20%'], ['0', '80%', '100%', '80%'], ['20%', '0', '20%', '100%'], ['80%', '0', '80%', '100%']];
  const frames = [...document.querySelectorAll('[data-frame]')];
  frames.forEach((el) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'frame-lines');
    svg.setAttribute('aria-hidden', 'true');
    // data-frame="corners" keeps only the corner marks (the hero, where lines would compete).
    if (el.dataset.frame !== 'corners') {
      LINES.forEach(([x1, y1, x2, y2], k) => {
        const l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        Object.entries({ x1, y1, x2, y2, pathLength: '1' }).forEach(([a, v]) => l.setAttribute(a, v));
        l.style.setProperty('--li', k);
        svg.append(l);
      });
      el.prepend(svg);
    }
    ['tl', 'tr', 'bl', 'br'].forEach((c) => {
      const s = document.createElement('span');
      s.className = `frame-corner ${c}`;
      s.setAttribute('aria-hidden', 'true');
      el.append(s);
    });
  });
  if (reduceMotion) frames.forEach((el) => el.classList.add('frame-in'));
  else {
    const fio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        fio.unobserve(e.target);
        e.target.classList.add('frame-in');
      });
    }, { threshold: 0.2 });
    frames.forEach((el) => fio.observe(el));
  }

  if (reduceMotion || !finePointer) return;

  // ── A thin ring where you click ──
  addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const r = document.createElement('span');
    r.className = 'click-ring';
    r.setAttribute('aria-hidden', 'true');
    r.style.left = `${e.clientX}px`;
    r.style.top = `${e.clientY}px`;
    document.body.append(r);
    r.addEventListener('animationend', () => r.remove(), { once: true });
  });
})();
