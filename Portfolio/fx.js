(() => {
  const hero = document.querySelector('.hero-section');
  if (!hero) return;
  const block = document.createElement('div');
  block.className = 'fx';
  block.innerHTML = '<div class="fx-perf"><strong>1.49s</strong><p>Initial load time, cut from 2.8s</p></div>';
  hero.after(block);
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !('IntersectionObserver' in window)) return;
  const number = block.querySelector('strong');
  block.classList.add('fx-ready');
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    block.classList.add('fx-in');
    let start;
    const tick = now => {
      start ??= now;
      const p = Math.min((now - start) / 1800, 1);
      number.textContent = (2.8 - 1.31 * (1 - Math.pow(1 - p, 3))).toFixed(2) + 's';
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.3 }).observe(block);
})();

// Chat: typing dots, then the reply types itself out
(() => {
  const list = document.querySelector('.chat-messages');
  const plain = window.addChatMessage;
  if (!list || !plain) return;
  let queue = Promise.resolve();
  const wait = ms => new Promise(done => setTimeout(done, ms));
  window.addChatMessage = (message, sender) => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('motion-paused');
    if (sender !== 'bot' || still) return plain(message, sender);
    queue = queue.then(async () => {
      plain('', sender);
      const bubble = list.lastElementChild;
      bubble.innerHTML = '<span class="fx-typing"><i></i><i></i><i></i></span>';
      list.scrollTop = list.scrollHeight;
      await wait(700);
      bubble.textContent = '';
      for (let i = 0; i < message.length; i += 3) {
        bubble.textContent += message.slice(i, i + 3);
        list.scrollTop = list.scrollHeight;
        await wait(18);
      }
    });
  };
})();

// Flying skills, each shown once
(() => {
  const hero = document.querySelector('.hero-section');
  if (!hero) return;
  const skills = ['React', 'Angular', 'JavaScript', 'TypeScript', 'HTML & CSS', 'SCSS & Bootstrap', 'Redux & Context', 'RxJS & Material', 'Storybook', 'REST APIs', 'Jest & Testing Library', 'Git & CI/CD', 'WCAG accessibility', 'Performance'];
  const list = document.createElement('ul');
  list.className = 'fly';
  list.setAttribute('aria-label', 'Skills');
  list.innerHTML = skills.map((s, i) =>
    `<li style="--i:${i};--x:${i % 2 ? 60 : -60}vw;--y:${(i % 3 - 1) * 160}px"><span>${s}</span></li>`).join('');
  hero.after(list);
  if (!('IntersectionObserver' in window)) return;
  list.classList.add('fly-ready');
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    list.classList.add('fly-in');
    observer.disconnect();
  }, { threshold: 0.2 }).observe(list);
})();

// Swinging ID badge and changing headline word
(() => {
  const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.classList.contains('motion-paused');
  const word = document.querySelector('#hero-heading .hero-line:last-child em');
  if (word && !still()) {
    const words = ['function.', 'perform.', 'include.', 'scale.'];
    let n = 0, length = words[0].length, step = -1;
    word.classList.add('typed');
    const type = () => {
      let delay = step > 0 ? 110 : 60;
      if (!still()) {
        length += step;
        word.textContent = words[n].slice(0, length);
        if (length === 0) { step = 1; n = (n + 1) % words.length; }
        if (step === 1 && length === words[n].length) { step = -1; delay = 1800; }
      }
      setTimeout(type, delay);
    };
    setTimeout(type, 2000);
  }
  const holder = document.querySelector('.hero-portrait');
  if (!holder) return;
  holder.classList.add('has-badge');
  holder.innerHTML = '<div class="hang"><div class="strap"></div><button type="button" class="badge" aria-label="ID card of Saman Rashid. Press to flip." aria-pressed="false">' +
    '<span class="face"><b>Saman Rashid</b><img src="images/saman-portrait.png" alt="" draggable="false"><strong>Frontend<br>Engineer</strong></span>' +
    '<span class="face back"></span></button></div>';
  const hang = holder.firstChild;
  const badge = holder.querySelector('.badge');
  let angle = still() ? 0 : 18, speed = 0, dragging = false, startX = 0, moved = false;
  const swing = () => {
    if (!dragging) {
      speed = (speed - (angle - Math.sin(performance.now() / 850) * (badge.classList.contains('flipped') ? 0 : 4)) * 0.012) * 0.985;
      angle = still() ? 0 : angle + speed;
    }
    hang.style.rotate = angle + 'deg';
    requestAnimationFrame(swing);
  };
  requestAnimationFrame(swing);
  badge.addEventListener('pointerdown', e => {
    dragging = true; moved = false; startX = e.clientX + angle * 6;
    badge.setPointerCapture(e.pointerId);
  });
  badge.addEventListener('pointermove', e => {
    if (!dragging) return;
    const next = Math.max(-40, Math.min(40, (startX - e.clientX) / 6));
    if (Math.abs(next - angle) > 1) moved = true;
    angle = next; speed = 0;
  });
  const release = () => { if (dragging) { dragging = false; } };
  badge.addEventListener('pointerup', release);
  badge.addEventListener('pointercancel', release);
  badge.addEventListener('click', () => {
    if (moved) return;
    badge.setAttribute('aria-pressed', String(badge.classList.toggle('flipped')));
  });
})();

// Pull the ID card down to switch theme
(() => {
  const badge = document.querySelector('.badge');
  const strap = document.querySelector('.strap');
  const toggle = document.querySelector('.theme-toggle');
  if (!badge || !strap || !toggle) return;
  const hint = document.createElement('p');
  hint.className = 'pull-hint';
  hint.textContent = 'Tap the card to unlock my summary';
  badge.after(hint);
  let startY = null, pull = 0;
  badge.addEventListener('pointerdown', e => { startY = e.clientY; pull = 0; strap.style.transition = 'none'; });
  badge.addEventListener('pointermove', e => {
    if (startY === null) return;
    pull = Math.max(0, Math.min(110, e.clientY - startY));
    strap.style.height = 200 + pull + 'px';
  });
  const release = () => {
    if (startY === null) return;
    startY = null;
    strap.style.transition = 'height .5s cubic-bezier(.3,2,.4,1)';
    strap.style.height = '';
    if (pull > 70) toggle.click();
  };
  badge.addEventListener('pointerup', release);
  badge.addEventListener('pointercancel', () => { pull = 0; release(); });
  // a pull is not a tap, so don't flip the card
  badge.addEventListener('click', e => {
    if (pull > 8) e.stopImmediatePropagation();
    pull = 0;
  }, true);
})();

// JavaScript playground: code runs in a Web Worker, so loops can't freeze the page
(() => {
  const contact = document.querySelector('#contact');
  if (!contact) return;
  const examples = {
    Hello: "const name = 'visitor';\nconsole.log(`Hello, ${name}!`);",
    Debounce: "const debounce = (fn, ms) => {\n  let t;\n  return x => { clearTimeout(t); t = setTimeout(() => fn(x), ms); };\n};\nconst search = debounce(q => console.log('Searching', q), 300);\n['r', 're', 'react'].forEach(search);",
    'Event loop': "console.log('1 sync');\nsetTimeout(() => console.log('4 timeout'), 0);\nPromise.resolve().then(() => console.log('3 promise'));\nconsole.log('2 sync');"
  };
  const section = document.createElement('section');
  section.className = 'play';
  section.id = 'playground';
  section.innerHTML = '<h2>JavaScript playground</h2><p>Edit the code, then press Run or Ctrl + Enter.</p><div class="play-tabs">' +
    Object.keys(examples).map(k => `<button type="button">${k}</button>`).join('') +
    '</div><div class="play-grid"><textarea aria-label="JavaScript code" spellcheck="false"></textarea><pre role="log" aria-label="Output"></pre></div><button type="button" class="play-run">▶ Run code</button>';
  contact.before(section);
  const code = section.querySelector('textarea');
  const out = section.querySelector('pre');
  let worker, timer;
  const run = () => {
    worker?.terminate();
    clearTimeout(timer);
    out.textContent = '';
    const source = `
      const show = v => { if (typeof v === 'string') return v; try { return JSON.stringify(v) ?? String(v); } catch { return String(v); } };
      console.log = console.info = console.warn = console.error = (...a) => postMessage(a.map(show).join(' '));
      self.onmessage = async e => {
        try { await new (Object.getPrototypeOf(async () => {}).constructor)(e.data)(); }
        catch (err) { postMessage(err.name + ': ' + err.message); }
      };`;
    const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
    worker = new Worker(url);
    let lines = 0;
    worker.onmessage = e => {
      out.textContent += e.data + '\n';
      if (++lines >= 200) { worker.terminate(); out.textContent += 'Stopped after 200 lines.'; }
    };
    worker.postMessage(code.value);
    timer = setTimeout(() => {
      worker.terminate();
      URL.revokeObjectURL(url);
      if (!lines) out.textContent = 'No output. Add a console.log, or check for an endless loop.';
    }, 3000);
  };
  section.querySelectorAll('.play-tabs button').forEach(b => b.addEventListener('click', () => {
    code.value = examples[b.textContent];
    run();
  }));
  section.querySelector('.play-run').addEventListener('click', run);
  code.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) run(); });
  code.value = examples.Hello;
})();
// Cursor spotlight, 3D project cards and scroll reveal
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const paused = () => document.documentElement.classList.contains('motion-paused');

  if (window.matchMedia('(pointer: fine)').matches) {
    const glow = document.createElement('div');
    glow.className = 'spot';
    glow.setAttribute('aria-hidden', 'true');
    document.body.append(glow);
    addEventListener('pointermove', e => {
      if (!paused()) glow.style.translate = `${e.clientX}px ${e.clientY}px`;
    });
    document.querySelectorAll('.project-card, .team-feedback-card').forEach(card => {
      card.classList.add('tilt');
      card.addEventListener('pointermove', e => {
        if (paused()) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.rotate = `${-y} ${x} 0 ${Math.hypot(x, y) * 14}deg`;
        card.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
        card.style.setProperty('--my', `${(y + 0.5) * 100}%`);
      });
      card.addEventListener('pointerleave', () => { card.style.rotate = ''; });
    });
  }

  if (!('IntersectionObserver' in window)) return;
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    reveal.unobserve(entry.target);
    if (!paused()) entry.target.animate(
      [{ opacity: 0, translate: '0 60px', filter: 'blur(8px)' }, { opacity: 1, translate: '0 0', filter: 'blur(0)' }],
      { duration: 800, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }), { threshold: 0.08 });
  document.querySelectorAll('main h2, .project-card, .play-grid').forEach(el => reveal.observe(el));
})();

// X-ray mode: show how each part of the site was built
(() => {
  const notes = [
    ['.badge', 'ID card', 'Spring-like swing with requestAnimationFrame. Pointer events tell a click, a swing and a pull apart.'],
    ['.fly', 'Flying skills', 'Staggered CSS animations, started by IntersectionObserver only when visible.'],
    ['.project-card', 'Project card', 'Pointer position drives a CSS 3D rotation. Skipped on touch and reduced motion.'],
    ['.play', 'Playground', 'Code runs in a Web Worker, stopped after 3 seconds or 200 lines, so loops cannot freeze the page.'],
    ['.chat-launcher', 'Chat guide', 'Replies are queued so the typing animations never overlap.'],
  ];
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'xray-btn';
  button.textContent = 'X-ray';
  button.setAttribute('aria-pressed', 'false');
  const panel = document.createElement('div');
  panel.className = 'xray-panel';
  panel.setAttribute('role', 'status');
  panel.hidden = true;
  document.body.append(panel);
  const themeButton = document.querySelector('.theme-toggle');
  if (themeButton) themeButton.before(button); else document.body.append(button);
  const say = (title, text) => {
    panel.innerHTML = `<b>${title}</b><span>${text}</span>`;
  };
  button.addEventListener('click', () => {
    const on = document.body.classList.toggle('xray');
    button.setAttribute('aria-pressed', String(on));
    button.textContent = on ? 'Exit X-ray' : 'X-ray';
    panel.hidden = !on;
    notes.forEach(([selector]) => document.querySelectorAll(selector).forEach(el => el.classList.toggle('xray-part', on)));
    if (!on) return;
    const nav = performance.getEntriesByType('navigation')[0];
    const ready = nav ? `DOM ready in ${Math.round(nav.domContentLoadedEventEnd)} ms on this visit. ` : '';
    say('X-ray on', `${ready}${document.getElementsByTagName('*').length} elements on the page. Hover over or tab to a dashed outline.`);
  });
  const explain = event => {
    if (!document.body.classList.contains('xray')) return;
    const found = notes.find(([selector]) => event.target.closest(selector));
    if (found) say(found[1], found[2]);
  };
  document.addEventListener('pointerover', explain);
  document.addEventListener('focusin', explain);
})();

// Particle morph: dots re-form into words and flee the cursor
(() => {
  const hero = document.querySelector('.hero-section');
  if (!hero) return;
  document.querySelector('.fx')?.remove();
  const words = ['SAMAN', 'BUILDS', 'DELIGHT'];
  const canvas = document.createElement('canvas');
  canvas.className = 'morph';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Animated words: Saman builds delight');
  hero.after(canvas);
  const ctx = canvas.getContext('2d');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, targets = [], dots = [], word = 0, visible = false, frame;
  const mouse = { x: -999, y: -999 };
  const shape = () => {
    const off = document.createElement('canvas');
    off.width = w; off.height = h;
    const o = off.getContext('2d');
    o.font = `italic 700 ${Math.min(w / 4.6, h * 0.72)}px "Playfair Display", Georgia, serif`;
    o.textAlign = 'center'; o.textBaseline = 'middle';
    o.fillText(words[word], w / 2, h / 2);
    const data = o.getImageData(0, 0, w, h).data;
    const gap = w < 600 ? 4 : 6;
    targets = [];
    for (let y = 0; y < h; y += gap)
      for (let x = 0; x < w; x += gap)
        if (data[(y * w + x) * 4 + 3] > 128) targets.push({ x, y });
    while (dots.length < targets.length)
      dots.push({ x: Math.random() * w, y: Math.random() * h, vx: 0, vy: 0 });
    dots.length = targets.length;
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    dots.forEach((d, i) => {
      const t = targets[i];
      if (still) { d.x = t.x; d.y = t.y; }
      const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy) || 1;
      const push = !still && dist < 90 ? (90 - dist) / 14 : 0;
      d.vx = (d.vx + (t.x - d.x) * (0.008 + (i % 9) * 0.0012) + dx / dist * push * 0.6) * 0.88;
      d.vy = (d.vy + (t.y - d.y) * (0.008 + (i % 9) * 0.0012) + dy / dist * push * 0.6) * 0.88;
      d.x += d.vx; d.y += d.vy;
      ctx.fillStyle = `hsl(${325 + (d.x / w) * 30} 55% 40%)`;
      ctx.beginPath(); ctx.arc(d.x, d.y, 1.9, 0, 7); ctx.fill();
    });
    if (visible && !still && !document.documentElement.classList.contains('motion-paused'))
      frame = requestAnimationFrame(draw);
  };
  const start = () => { cancelAnimationFrame(frame); draw(); };
  const size = () => {
    w = canvas.width = canvas.clientWidth;
    h = canvas.height = canvas.clientHeight;
    shape(); start();
  };
  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  canvas.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
  const next = () => { word = (word + 1) % words.length; shape(); start(); };
  canvas.addEventListener('click', next);
  setInterval(() => {
    if (visible && !still && !document.documentElement.classList.contains('motion-paused')) next();
  }, 3500);
  addEventListener('resize', size);
  size();
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); }).observe(canvas);
})();

// Opening screen: the particle canvas greets visitors, then moves back into the page
(() => {
  const canvas = document.querySelector('.morph');
  if (!canvas || location.hash || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const intro = document.createElement('dialog');
  intro.className = 'intro';
  intro.setAttribute('aria-label', 'Welcome');
  intro.innerHTML = '<p>Move to scatter the dots. Click to change the word.</p><button type="button">Enter portfolio →</button>';
  const home = document.createComment('morph');
  canvas.replaceWith(home);
  intro.prepend(canvas);
  document.body.append(intro);
  intro.showModal();
  dispatchEvent(new Event('resize'));
  intro.querySelector('button').addEventListener('click', () => intro.close());
  intro.addEventListener('close', () => {
    home.remove();
    intro.remove();
    dispatchEvent(new Event('resize'));
  });
})();

// Load the display font, then redraw the particle words with it
(() => {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700&display=swap';
  link.onload = () => document.fonts.load('italic 700 100px "Playfair Display"')
    .then(() => dispatchEvent(new Event('resize')));
  document.head.append(link);
})();

// Fonts, magnetic buttons, cursor ring and a circular theme wipe
(() => {
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Space+Grotesk:wght@400;600&display=swap';
  document.head.append(font);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const toggle = document.querySelector('.theme-toggle');
  if (toggle && document.startViewTransition) {
    let replay = false;
    toggle.addEventListener('click', event => {
      if (replay) return;
      event.stopImmediatePropagation();
      const r = toggle.getBoundingClientRect();
      document.documentElement.style.setProperty('--wx', `${r.left + r.width / 2}px`);
      document.documentElement.style.setProperty('--wy', `${r.top + r.height / 2}px`);
      document.startViewTransition(() => { replay = true; toggle.click(); replay = false; });
    }, true);
  }

  if (!window.matchMedia('(pointer: fine)').matches) return;
  const ring = document.createElement('div');
  ring.className = 'ring';
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(ring);
  let x = -99, y = -99, rx = -99, ry = -99;
  addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY;
    ring.classList.toggle('over', !!e.target.closest('a, button, .project-card'));
  });
  const follow = () => {
    rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
    ring.style.translate = `${rx}px ${ry}px`;
    requestAnimationFrame(follow);
  };
  follow();
  document.querySelectorAll('.hero-section a').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
})();

// Photo card: drops in on arrival, then tilts with a moving sheen
(() => {
  const hang = document.querySelector('.hang');
  const badge = document.querySelector('.badge');
  if (!hang || !badge || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const drop = () => hang.animate(
    [{ translate: '0 -520px', opacity: 0 }, { translate: '0 26px', opacity: 1, offset: 0.7 }, { translate: '0 -8px', offset: 0.86 }, { translate: '0 0' }],
    { duration: 1300, easing: 'cubic-bezier(.3,.7,.3,1)' });
  const intro = document.querySelector('.intro');
  if (intro) intro.addEventListener('close', drop); else drop();
  badge.addEventListener('pointermove', e => {
    const r = badge.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    badge.style.rotate = `${-y} ${x} 0 ${Math.hypot(x, y) * 16}deg`;
    badge.style.setProperty('--sx', `${(x + 0.5) * 100}%`);
    badge.style.setProperty('--sy', `${(y + 0.5) * 100}%`);
  });
  badge.addEventListener('pointerleave', () => { badge.style.rotate = ''; });
})();

// 3D depth: headline lines swing in, then headline and card lean with the pointer
(() => {
  const hero = document.querySelector('.hero-section');
  const heading = document.querySelector('#hero-heading');
  const holder = document.querySelector('.hero-portrait');
  if (!hero || !heading || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const enter = () => heading.querySelectorAll('.hero-line').forEach((line, i) => line.animate(
    [{ opacity: 0, transform: 'perspective(700px) rotateX(-85deg) translateY(50px)' }, { opacity: 1, transform: 'perspective(700px) rotateX(0) translateY(0)' }],
    { duration: 1100, delay: i * 140, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
  const intro = document.querySelector('.intro');
  if (intro) intro.addEventListener('close', enter); else enter();
  if (!window.matchMedia('(pointer: fine)').matches) return;
  let tx = 0, ty = 0, x = 0, y = 0, last = 0;
  hero.addEventListener('pointermove', e => {
    tx = e.clientX / innerWidth - 0.5;
    ty = e.clientY / innerHeight - 0.5;
  });
  hero.addEventListener('pointerleave', () => { tx = ty = 0; });
  const tick = now => {
    const ease = 1 - Math.exp(-Math.min(now - last, 50) / 160);
    last = now;
    if (!document.documentElement.classList.contains('motion-paused')) {
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      const angle = Math.hypot(x, y) * 10;
      heading.style.rotate = `${-y} ${x} 0 ${angle}deg`;
      if (holder) holder.style.translate = `${x * -24}px ${y * -16}px`;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();

// Summary: words rise in one by one, key skills get a highlight
(() => {
  const summary = document.querySelector('.hero-text > p:not(.hero-greeting)');
  if (!summary) return;
  const words = summary.textContent.trim().split(/\s+/);
  summary.classList.add('summary');
  summary.innerHTML = words.map((w, i) =>
    `<span style="--i:${i}"${/React|Angular/.test(w) ? ' class="key"' : ''}>${w}</span>`).join(' ');
  const play = () => summary.classList.add('play');
  const intro = document.querySelector('.intro');
  if (intro) intro.addEventListener('close', play); else play();
})();


// Fabric lanyard, and a swing kick when the page scrolls
(() => {
  const strap = document.querySelector('.strap');
  if (!strap) return;
  const name = 'SAMAN RASHID  ·  SAMAN RASHID  ·  SAMAN RASHID';
  strap.innerHTML = '<svg viewBox="0 0 160 200" preserveAspectRatio="none" aria-hidden="true">' +
    '<path id="band" d="M80 0 L80 172" />' +
    `<text dy="3"><textPath href="#band" startOffset="50%" text-anchor="middle">SAMAN RASHID</textPath></text>` +
    '<rect x="68" y="166" width="24" height="16" rx="4"/><circle cx="80" cy="189" r="9"/></svg>';
})();

// Lock: the first tap opens it, then the card flips to an animated summary
(() => {
  const badge = document.querySelector('.badge');
  if (!badge) return;
  const lines = [
    ['3.8+ years', 'building React and Angular products'],
    ['Now', 'a no-code Business OS at Estrel'],
    ['Impact', 'load time cut from 2.8s to 1.49s'],
    ['Team', 'mentoring through code reviews'],
    ['Next', 'growing into full-stack with Node.js']
  ];
  badge.querySelector('.back').innerHTML = '<span class="title">Professional summary</span>' +
    lines.map(([k, v], i) => `<span class="line" style="--i:${i}"><em>${k}</em>${v}</span>`).join('');
  const lock = document.createElement('span');
  lock.className = 'seal';
  lock.setAttribute('aria-hidden', 'true');
  lock.innerHTML = '<svg viewBox="0 0 24 24"><path class="shackle" d="M7 11V7a5 5 0 0 1 10 0v4"/><rect x="4" y="11" width="16" height="10" rx="3"/></svg>';
  badge.querySelector('.face').append(lock);
  badge.setAttribute('aria-label', 'Unlock my professional summary');
  let x = 0, y = 0, open = false, busy = false;
  badge.addEventListener('pointerdown', e => { x = e.clientX; y = e.clientY; });
  badge.addEventListener('click', e => {
    const tapped = e.detail === 0 || Math.hypot(e.clientX - x, e.clientY - y) < 6;
    if (!tapped) return;
    if (!open) {
      e.stopImmediatePropagation();
      if (busy) return;
      busy = true;
      lock.classList.add('open');
      setTimeout(() => { open = true; badge.click(); }, 650);
      return;
    }
    const showing = !badge.classList.contains('flipped');
    setTimeout(() => badge.setAttribute('aria-label', showing
      ? 'Professional summary. ' + lines.map(l => l.join(': ')).join('. ')
      : 'Show my professional summary'));
  }, true);
})();

// Avatar guide: eyes follow the cursor, blinks, smiles and greets
(() => {
  const icon = document.querySelector('.chat-launcher .launcher-icon');
  const launcher = document.querySelector('.chat-launcher');
  if (!icon || !launcher) return;
  icon.innerHTML = '<svg class="avatar" viewBox="0 0 100 100" aria-hidden="true">' +
    '<path fill="#2a1720" d="M18 92V46C18 20 32 8 50 8s32 12 32 38v46z"/>' +
    '<circle fill="#f2c4a8" cx="50" cy="52" r="27"/>' +
    '<path fill="#2a1720" d="M23 48c0-22 12-31 27-31s27 9 27 31c-13-2-24-9-29-20-5 11-14 18-25 20z"/>' +
    '<g class="eyes" fill="#2a1720"><circle cx="40" cy="52" r="3.5"/><circle cx="60" cy="52" r="3.5"/></g>' +
    '<g fill="none" stroke="#9c2f56" stroke-width="2"><circle cx="40" cy="52" r="9"/><circle cx="60" cy="52" r="9"/><path d="M49 52h2"/></g>' +
    '<path class="mouth" fill="none" stroke="#9c2f56" stroke-width="3" stroke-linecap="round" d="M43 68q7 5 14 0"/>' +
    '<path fill="#9c2f56" d="M24 100c2-14 13-19 26-19s24 5 26 19z"/></svg>';
  const eyes = icon.querySelector('.eyes');
  const mouth = icon.querySelector('.mouth');
  const bubble = document.createElement('div');
  bubble.className = 'hello';
  bubble.setAttribute('aria-hidden', 'true');
  bubble.textContent = 'Hi! Ask me about my work 👋';
  document.body.append(bubble);
  const greet = () => {
    if (!document.querySelector('.chat-panel:not([hidden])')) bubble.classList.add('show');
    setTimeout(() => bubble.classList.remove('show'), 3500);
  };
  const intro = document.querySelector('.intro');
  if (intro) intro.addEventListener('close', () => setTimeout(greet, 2500)); else setTimeout(greet, 2500);
  launcher.addEventListener('pointerenter', () => mouth.setAttribute('d', 'M41 66q9 13 18 0'));
  launcher.addEventListener('pointerleave', () => mouth.setAttribute('d', 'M43 68q7 5 14 0'));
  launcher.addEventListener('click', () => bubble.classList.remove('show'));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  addEventListener('pointermove', e => {
    if (document.documentElement.classList.contains('motion-paused')) return;
    const r = icon.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(dx, dy) || 1;
    eyes.style.translate = `${dx / d * 3.5}px ${dy / d * 3}px`;
  });
  eyes.classList.add('blink');
})();