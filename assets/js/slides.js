/* LIN201 slide pages: navigation, present mode, image zoom, and a hook for interactive activities. */
(function () {
  const slides = Array.from(document.querySelectorAll('section.slide'));
  const tocLinks = new Map(Array.from(document.querySelectorAll('nav.toc a')).map(a => [a.hash.slice(1), a]));
  const bar = document.querySelector('.progress');
  let current = 0;

  function setCurrent(i, scroll) {
    current = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, k) => s.classList.toggle('current', k === current));
    tocLinks.forEach(a => a.classList.remove('active'));
    const a = tocLinks.get(slides[current].id); if (a) a.classList.add('active');
    if (bar) bar.style.width = ((current + 1) / slides.length * 100) + '%';
    if (scroll && !document.body.classList.contains('present')) slides[current].scrollIntoView({ block: 'start' });
    const h = location.hash.slice(1), el = h && document.getElementById(h);
    if (!(el && slides[current].contains(el))) history.replaceState(null, '', '#' + slides[current].id);
  }

  // Track the slide in view while scrolling.
  const io = new IntersectionObserver(entries => {
    if (document.body.classList.contains('present')) return;
    entries.forEach(e => { if (e.isIntersecting) setCurrent(slides.indexOf(e.target), false); });
  }, { rootMargin: '-40% 0px -55% 0px' });
  slides.forEach(s => io.observe(s));

  // Present mode.
  const presentBtn = document.getElementById('present');
  function togglePresent(on) {
    const want = on === undefined ? !document.body.classList.contains('present') : on;
    document.body.classList.toggle('present', want);
    if (presentBtn) presentBtn.textContent = want ? 'Exit present' : 'Present';
    if (want && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    if (!want && document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setCurrent(current, !want);
  }
  if (presentBtn) presentBtn.addEventListener('click', () => togglePresent());
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('present')) togglePresent(false); });

  document.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, select, [contenteditable]')) return;
    const present = document.body.classList.contains('present');
    if (e.key === 'p' || e.key === 'P') { togglePresent(); e.preventDefault(); }
    else if (e.key === 'Escape' && lb.classList.contains('open')) { lb.classList.remove('open'); }
    else if (e.key === 'Escape' && present) { togglePresent(false); }
    else if (['ArrowRight', 'PageDown', ' ', 'ArrowDown'].includes(e.key) && present) { setCurrent(current + 1, true); e.preventDefault(); }
    else if (['ArrowLeft', 'PageUp', 'ArrowUp'].includes(e.key) && present) { setCurrent(current - 1, true); e.preventDefault(); }
    else if (e.key === 'Home' && present) { setCurrent(0, true); e.preventDefault(); }
    else if (e.key === 'End' && present) { setCurrent(slides.length - 1, true); e.preventDefault(); }
  });
  document.addEventListener('click', e => {
    if (!document.body.classList.contains('present')) return;
    if (e.target.closest('a, button, img, input, textarea, select, .activity-slot')) return;
    if (e.target.closest('section.slide')) setCurrent(current + 1, true);
  });

  // Menu toggle for small screens.
  const menu = document.getElementById('menu');
  if (menu) menu.addEventListener('click', () => document.querySelector('nav.toc').classList.toggle('open'));

  // Image zoom.
  const lb = document.createElement('div'); lb.className = 'lightbox'; lb.innerHTML = '<img alt="">';
  document.body.appendChild(lb);
  lb.addEventListener('click', () => lb.classList.remove('open'));
  document.querySelectorAll('figure img').forEach(img => img.addEventListener('click', () => {
    lb.firstChild.src = img.src; lb.firstChild.alt = img.alt; lb.classList.add('open');
  }));

  // Activity hook: activities/*.js call LIN201.activity('02-morphology-s05', el => {...})
  // to fill the hidden slot under that slide.
  window.LIN201 = Object.assign(window.LIN201 || {}, {
    activity(id, build) {
      const slot = document.querySelector(`.activity-slot[data-activity="${id}"]`);
      if (!slot) { console.warn('No slot for activity', id); return; }
      slot.hidden = false; build(slot);
    }
  });

  const target = location.hash && document.getElementById(location.hash.slice(1));
  const start = target ? slides.indexOf(target.closest('section.slide')) : -1;
  setCurrent(start < 0 ? 0 : start, start >= 0);
})();
