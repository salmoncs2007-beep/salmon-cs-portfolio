(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.header');
  const menu = document.querySelector('.menu');
  const links = document.querySelector('.nav-links');
  function closeMenu() {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  }
  menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  document.querySelector('#year').textContent = new Date().getFullYear();
  if ('IntersectionObserver' in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), {threshold: .08});
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
    document.documentElement.classList.add('js');
  }
  const sections = [...document.querySelectorAll('main > section')];
  const hero = document.querySelector('.hero-sculpture');
  const photo = document.querySelector('.about-photo');
  const drift = [...document.querySelectorAll('[data-drift]')];
  function sizePanels() {
    const headerHeight = header.getBoundingClientRect().height;
    sections.forEach(section => {
      // Tall panels remain scrollable until their bottom reaches the viewport.
      section.style.setProperty('--pin-top', Math.min(headerHeight, innerHeight - section.offsetHeight) + 'px');
    });
  }
  sizePanels();
  if (!reduced.matches && CSS.supports('position', 'sticky')) {
    document.documentElement.classList.add('curtains');
  }
  if ('ResizeObserver' in window) {
    const sizes = new ResizeObserver(sizePanels);
    sections.forEach(section => sizes.observe(section));
  }
  reduced.addEventListener('change', () => {
    document.documentElement.classList.toggle('curtains', !reduced.matches && CSS.supports('position', 'sticky'));
    sizePanels();
  });
  let scheduled = false;
  function update() {
    scheduled = false;
    const headerBottom = header.getBoundingClientRect().bottom;
    const section = [...sections].reverse().find(s => {
      const r = s.getBoundingClientRect();
      return r.top <= headerBottom + 30 && r.bottom > headerBottom + 30;
    });
    header.classList.toggle('on-light', Boolean(section?.classList.contains('light')));
    if (!reduced.matches) {
      hero.style.setProperty('--hero-shift', Math.min(scrollY * .12, 80) + 'px');
      const r = photo.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) {
        const shift = Math.max(-8, Math.min(8, (r.top - innerHeight / 2) * -.025));
        photo.style.setProperty('--photo-shift', shift + 'px');
      }
      drift.forEach((element, index) => {
        const x = Math.sin(scrollY * .003 + index * 1.7) * 65 * Number(element.dataset.drift);
        element.style.setProperty('--drift-x', x.toFixed(2) + 'px');
      });
    }
  }
  function schedule() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }
  addEventListener('scroll', schedule, {passive: true});
  addEventListener('resize', () => { sizePanels(); schedule(); }, {passive: true});
  update();
})();
