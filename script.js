(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dialog = document.querySelector('.portrait-dialog');
  const portraits = [
    {src: 'studio-tones.jpg', title: 'Cool & warm tones', alt: 'Paired studio portraits in cool blue and warm tones'},
    {src: 'studio-suit.jpg', title: 'Studio & suit', alt: 'Paired professional studio and suit portraits'},
    {src: 'portrait-tech.jpg', title: 'Futuristic portrait', alt: 'Salmon CS in a black suit against a dark blue background'}
  ];
  let portraitIndex = 0;
  let portraitTrigger;
  const showPortrait = index => {
    portraitIndex = (index + portraits.length) % portraits.length;
    const portrait = portraits[portraitIndex];
    dialog.querySelector('#portrait-title').textContent = portrait.title;
    const image = dialog.querySelector('.dialog-image');
    image.src = portrait.src;
    image.alt = portrait.alt;
    dialog.querySelector('.dialog-count').textContent = (portraitIndex + 1) + ' / ' + portraits.length;
  };
  document.querySelectorAll('[data-portrait]').forEach(button => {
    button.addEventListener('click', () => {
      portraitTrigger = button;
      showPortrait(Number(button.dataset.portrait));
      dialog.showModal();
    });
  });
  dialog?.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog?.querySelector('.dialog-prev').addEventListener('click', () => showPortrait(portraitIndex - 1));
  dialog?.querySelector('.dialog-next').addEventListener('click', () => showPortrait(portraitIndex + 1));
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog?.addEventListener('close', () => portraitTrigger?.focus());
  dialog?.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPortrait(portraitIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  const ns = 'http://www.w3.org/2000/svg';
  const svg = (view, body) => '<svg xmlns="' + ns + '" viewBox="' + view + '" fill="none" aria-hidden="true">' + body + '</svg>';
  const line = (x1, y1, x2, y2, extra = '') => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" ' + extra + '/>';
  const circle = (x, y, r, extra = '') => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" ' + extra + '/>';
  const text = (x, y, value, extra = '') => '<text x="' + x + '" y="' + y + '" fill="#a8c5ed" font-family="monospace" font-size="11" ' + extra + '>' + value + '</text>';
  const path = (d, extra = '') => '<path d="' + d + '" ' + extra + '/>';
  const orbital = document.querySelector('#orbital-art');
  if (orbital) {
    let ticks = '', nodes = '', links = '';
    for (let i = 0; i < 84; i++) {
      const a = i * Math.PI * 2 / 84;
      const r = i % 7 === 0 ? 251 : 255;
      ticks += line(280 + Math.cos(a) * r, 265 + Math.sin(a) * r,
        280 + Math.cos(a) * 260, 265 + Math.sin(a) * 260,
        'stroke="#75a9f0" stroke-opacity="' + (i % 7 === 0 ? '.65' : '.23') + '"');
    }
    const points = Array.from({length: 25}, (_, i) => {
      const a = i * 2.39996, r = 165 + (i % 4) * 24;
      return [280 + Math.cos(a) * r, 265 + Math.sin(a) * r];
    });
    points.forEach(([x, y], i) => {
      nodes += circle(x, y, i % 4 === 0 ? 3.4 : 2, 'fill="#86caff" class="orbit-point"');
      points.slice(i + 1).forEach(([u, v]) => {
        if (Math.hypot(x - u, y - v) < 88) links += line(x, y, u, v, 'stroke="#78aaff" stroke-opacity=".25"');
      });
    });
    orbital.innerHTML = svg('0 0 560 560',
      '<defs><radialGradient id="heroGlow"><stop stop-color="#579cff" stop-opacity=".27"/><stop offset="1" stop-color="#579cff" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="heroRing" x2="1" y2="1"><stop stop-color="#6ed7ff"/><stop offset=".55" stop-color="#537ce8"/><stop offset="1" stop-color="#b18bff"/></linearGradient>' +
      '<filter id="heroBlur"><feGaussianBlur stdDeviation="4"/></filter></defs>' +
      circle(280, 265, 250, 'fill="url(#heroGlow)"') +
      circle(280, 265, 244, 'stroke="#5686cf" stroke-opacity=".25" stroke-dasharray="2 6"') +
      '<g class="orbit-line orbit-spin">' + ticks +
      '<circle cx="280" cy="265" r="232" stroke="url(#heroRing)" stroke-opacity=".45" stroke-dasharray="80 65 12 45 105 55"/>' +
      circle(512, 265, 4, 'fill="#83dcff"') + '</g>' +
      '<g class="orbit-line orbit-spin-reverse">' +
      '<ellipse cx="280" cy="265" rx="217" ry="195" transform="rotate(-28 280 265)" stroke="#8a83f0" stroke-opacity=".42" stroke-dasharray="4 8"/>' +
      circle(474, 190, 3.5, 'fill="#b99cff"') + '</g>' +
      links + nodes +
      '<ellipse cx="280" cy="265" rx="250" ry="115" transform="rotate(-24 280 265)" stroke="url(#heroRing)" stroke-opacity=".46"/>' +
      '<ellipse cx="280" cy="265" rx="243" ry="126" transform="rotate(32 280 265)" stroke="#8b8cff" stroke-opacity=".3"/>' +
      '<g fill="#9bc8ff" opacity=".8">' + text(45, 145, 'N-01') + text(468, 396, 'N-02') + '</g>');
  }

  const art = {
    traffic: () =>
      '<g transform="translate(92 20) skewX(-15)">' +
      '<path d="M80 0H340L395 245H25Z" fill="#152b40" stroke="#497693"/>' +
      '<path d="M145 0L125 245M215 0L215 245M280 0L307 245" stroke="#7895af" stroke-width="2" stroke-dasharray="16 12" opacity=".7"/>' +
      '<g fill="#b7d7e4" opacity=".75">' + Array.from({length: 9}, (_, i) => '<rect x="' + (66 + i * 32) + '" y="183" width="18" height="30" rx="2"/>').join('') + '</g>' +
      '<g transform="translate(155 36)"><rect width="39" height="67" rx="11" fill="#3679a4" stroke="#79d7ff"/><rect x="6" y="12" width="27" height="19" rx="4" fill="#122c47"/><rect x="6" y="45" width="27" height="10" rx="3" fill="#183d58"/></g>' +
      '<g transform="translate(248 105)"><rect width="42" height="68" rx="10" fill="#705daa" stroke="#c1aaff"/><rect x="6" y="12" width="30" height="19" rx="4" fill="#282647"/><rect x="6" y="46" width="30" height="10" rx="3" fill="#362e56"/></g>' +
      '<g stroke="#6ae7b9" stroke-width="1.5"><rect x="147" y="28" width="55" height="84" rx="3"/><rect x="240" y="97" width="58" height="85" rx="3"/></g>' +
      '</g><g class="art-scan"><path d="M110 74H481" stroke="#70d5ff" stroke-width="2" opacity=".7"/></g>' +
      text(22, 235, 'CV / TRACKING') + text(492, 235, '0.94'),
    agent: () =>
      '<g stroke="#778dff" stroke-width="1.7" opacity=".8" class="art-flow"><path d="M300 144L130 80M300 144L470 80M300 144L300 235"/></g>' +
      '<g fill="#1b2848" stroke="#788eff"><rect x="75" y="51" width="110" height="57" rx="13"/><rect x="415" y="51" width="110" height="57" rx="13"/><rect x="245" y="213" width="110" height="45" rx="12"/></g>' +
      text(105, 85, 'PLAN') + text(444, 85, 'TOOLS') + text(278, 241, 'ACT') +
      '<g stroke="#a2b6ff" stroke-width="1.5"><path d="M300 78L357 111L300 145L243 111Z" fill="#4d67b5"/><path d="M243 111L300 145V208L243 173Z" fill="#2b417e"/><path d="M357 111L300 145V208L357 173Z" fill="#373c86"/></g>' +
      text(277, 132, 'AI', 'font-size="17" fill="#fff"') + circle(300, 78, 5, 'fill="#a5d4ff" class="art-pulse"'),
    rag: () =>
      '<g stroke="#4fadb8" stroke-width="1.5"><path d="M158 96L251 139M159 187L251 150M351 143L437 143" class="art-flow"/></g>' +
      '<g transform="translate(91 52) rotate(-8 42 54)"><rect width="80" height="105" rx="8" fill="#163b4b" stroke="#68cad1"/><path d="M14 23H65M14 37H60M14 51H53M14 65H61" stroke="#76a8b6" stroke-width="3"/></g>' +
      '<g transform="translate(100 153) rotate(7 36 36)"><rect width="72" height="75" rx="7" fill="#184354" stroke="#70ccd5"/><path d="M12 20H59M12 33H51M12 46H58" stroke="#78adb8" stroke-width="3"/></g>' +
      '<g class="art-pulse"><circle cx="300" cy="145" r="54" fill="#1b4c60" stroke="#71d6e3" stroke-width="2"/><circle cx="300" cy="145" r="43" stroke="#76cdd7" stroke-dasharray="3 5"/>' + text(279, 150, 'RAG', 'font-size="16" fill="#d2f8ff"') + '</g>' +
      '<rect x="425" y="107" width="123" height="71" rx="12" fill="#173947" stroke="#5db1bf"/>' + text(441, 136, 'CONTEXT') + '<path d="M442 151H529M442 161H510" stroke="#70aab8" stroke-width="3"/>',
    marketing: () =>
      '<g stroke="#5d4d8e" stroke-opacity=".55">' + [88, 126, 164, 202, 240].map(y => line(78, y, 521, y)).join('') + '</g>' +
      '<g fill="url(#artGrad)">' + [56, 84, 70, 114, 100, 145, 166].map((h, i) => '<rect class="art-bar" x="' + (104 + i * 51) + '" y="' + (236 - h) + '" width="31" height="' + h + '" rx="5" style="animation-delay:-' + i * .3 + 's"/>').join('') + '</g>' +
      '<path d="M118 167L170 143L218 153L273 105L322 116L373 77L427 85L490 43" stroke="#d6baff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      circle(490, 43, 6, 'fill="#d6baff" class="art-pulse"') + text(83, 260, 'CAMPAIGN / SIGNALS'),
    creative: () =>
      '<g transform="translate(110 63) rotate(-8 160 80)"><rect width="305" height="160" rx="13" fill="#192b49" stroke="#668ad0"/>' +
      '<rect x="14" y="13" width="277" height="134" rx="8" fill="url(#artGrad)"/><circle cx="220" cy="45" r="21" fill="#9ddcff" opacity=".8"/>' +
      '<path d="M15 122L83 53L143 108L190 66L292 133V146H14Z" fill="#334f85"/><path d="M14 140L95 102L154 130L216 99L291 133V146H14Z" fill="#20365c"/>' +
      '<g fill="#a7c9fa">' + Array.from({length: 11}, (_, i) => '<rect x="' + (18 + i * 25) + '" y="3" width="12" height="5" rx="2"/><rect x="' + (18 + i * 25) + '" y="152" width="12" height="5" rx="2"/>').join('') + '</g></g>' +
      '<g class="art-pulse"><circle cx="296" cy="143" r="25" fill="#122443" stroke="#9ec7ff"/><path d="M289 131L307 143L289 155Z" fill="#b6dbff"/></g>',
    web: () =>
      '<g transform="translate(104 45)"><rect x="13" y="13" width="360" height="183" rx="14" fill="#111d35" stroke="#4b67a5"/>' +
      '<rect width="360" height="183" rx="14" fill="#162943" stroke="#739ad3"/><path d="M0 32H360" stroke="#49698c"/>' +
      '<g fill="#7eb4ed"><circle cx="17" cy="16" r="4"/><circle cx="31" cy="16" r="4"/><circle cx="45" cy="16" r="4"/></g>' +
      '<rect x="83" y="10" width="180" height="12" rx="6" fill="#253e5b"/>' +
      '<rect x="20" y="52" width="150" height="13" rx="5" fill="#83bfff"/><rect x="20" y="76" width="112" height="8" rx="4" fill="#51779f"/>' +
      '<rect x="20" y="94" width="130" height="8" rx="4" fill="#51779f"/><rect x="20" y="123" width="71" height="25" rx="7" fill="#537dc4"/>' +
      '<rect x="205" y="50" width="133" height="111" rx="10" fill="url(#artGrad)"/><path d="M221 132L252 89L280 112L315 73" stroke="#c4c5ff" stroke-width="3" class="art-flow"/></g>'
  };
  document.querySelectorAll('[data-art]').forEach((el, i) => {
    const key = el.dataset.art;
    const colors = {traffic:['#65caff','#6189de'], agent:['#728eff','#aa83ff'], rag:['#53d0cc','#4486b5'], marketing:['#b497ff','#607ee8'], creative:['#72baff','#9b83ed'], web:['#69baff','#a493ff']}[key];
    if (!art[key] || !colors) return;
    const id = 'artGrad';
    const grid = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop stop-color="' + colors[0] + '" stop-opacity=".8"/><stop offset="1" stop-color="' + colors[1] + '" stop-opacity=".65"/></linearGradient>' +
      '<pattern id="grid' + i + '" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" stroke="#8daee3" stroke-opacity=".12"/></pattern></defs>' +
      '<rect width="600" height="292" fill="#101c30"/><rect width="600" height="292" fill="url(#grid' + i + ')"/>';
    // Give each SVG its own gradient identifier for browsers that share SVG IDs.
    el.innerHTML = svg('0 0 600 292', grid + art[key]()).replaceAll('artGrad', 'artGrad' + i);
  });

  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  const closeMenu = () => { links?.classList.remove('open'); toggle?.setAttribute('aria-expanded', 'false'); };
  toggle?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  document.querySelector('#year').textContent = new Date().getFullYear();
  if ('IntersectionObserver' in window && !reduced) {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); reveal.unobserve(entry.target); }
    }), {threshold: .08});
    document.documentElement.classList.add('js-ready');
    document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));
  }
  const sections = document.querySelectorAll('main section[id]:not(#home)');
  if ('IntersectionObserver' in window) {
    const active = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links?.querySelectorAll('a').forEach(a => {
        if (a.hash === '#' + entry.target.id) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }), {rootMargin: '-20% 0px -55% 0px'});
    sections.forEach(section => active.observe(section));
  }

  const canvas = document.querySelector('#network');
  const ctx = canvas?.getContext('2d');
  if (!ctx || reduced) return;
  let w = 0, h = 0, points = [], frame = 0, last = 0;
  const resize = () => {
    w = innerWidth; h = innerHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    points = Array.from({length: Math.min(65, Math.floor(w / 24))}, () => ({
      x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22
    }));
  };
  const draw = time => {
    frame = requestAnimationFrame(draw);
    if (time - last < 32) return;
    last = time;
    ctx.clearRect(0, 0, w, h);
    points.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      for (let j = i + 1; j < points.length; j++) {
        const q = points[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 125) {
          ctx.strokeStyle = 'rgba(110,164,255,' + ((1 - d / 125) * .22) + ')';
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      ctx.fillStyle = '#86bdff88'; ctx.fillRect(p.x, p.y, 2, 2);
    });
  };
  resize(); addEventListener('resize', resize, {passive: true});
  frame = requestAnimationFrame(draw);
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(frame);
    if (!document.hidden) frame = requestAnimationFrame(draw);
  });
  const hero = document.querySelector('.hero-visual');
  if (matchMedia('(pointer: fine)').matches) {
    hero?.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--parallax-x', ((e.clientX - r.left - r.width / 2) / 32) + 'px');
      hero.style.setProperty('--parallax-y', ((e.clientY - r.top - r.height / 2) / 32) + 'px');
    });
    hero?.addEventListener('pointerleave', () => {
      hero.style.removeProperty('--parallax-x'); hero.style.removeProperty('--parallax-y');
    });
  }
})();
