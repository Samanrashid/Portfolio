'use strict';

// Theme selection is saved when browser storage is available.
const themeToggle = document.querySelector('.theme-toggle');
function updateThemeControl() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.querySelector('.theme-label').textContent = isDark ? 'Light' : 'Dark';
  themeToggle.querySelector('.theme-icon').textContent = isDark ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
}
updateThemeControl();
themeToggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('saman-portfolio-theme', theme); } catch (_) { /* Keep the selected theme for this visit. */ }
  updateThemeControl();
});

// A small, local guide: answers come from the content in this portfolio.
const chatPanel = document.querySelector('#portfolio-chat');
const chatLauncher = document.querySelector('.chat-launcher');
const chatClose = document.querySelector('.chat-close');
const chatInput = document.querySelector('#chat-input');
const chatMessages = document.querySelector('.chat-messages');

function setChatOpen(open) {
  chatPanel.hidden = !open;
  chatLauncher.setAttribute('aria-expanded', String(open));
  if (open) chatInput.focus();
  else chatLauncher.focus();
}
chatLauncher.addEventListener('click', () => setChatOpen(chatPanel.hidden));
chatClose.addEventListener('click', () => setChatOpen(false));
chatPanel.addEventListener('keydown', event => {
  if (event.key === 'Escape') setChatOpen(false);
});

function addChatMessage(message, sender) {
  const bubble = document.createElement('div');
  bubble.className = `chat-message ${sender}`;
  bubble.textContent = message;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
function answerPortfolioQuestion(question) {
  const q = question.toLowerCase();
  if (/good developer|good engineer|is she good|why (hire|choose)|strengths|strength|capable/.test(q)) return 'Saman brings 3.8+ years of frontend experience across React and Angular. Her work includes building UI Studio and microsite workflows, reusable components, and reducing initial load time from 2.8s to 1.49s. Explore the Projects section and downloadable resume for the details.';
  if (/contact|email|reach|hire|linkedin|connect/.test(q)) return 'You can reach Saman at samanrashid66@gmail.com, or find her LinkedIn and GitHub links in the Contact section.';
  if (/skill|stack|technolog|react|language|code/.test(q)) return 'Saman works with React, Angular, JavaScript, TypeScript, HTML, CSS, SCSS, Redux, and RxJS. Her toolkit also includes Jest, React Testing Library, Storybook, and REST APIs.';
  if (/experience|work|job|career|vois|vodafone/.test(q)) return 'Saman is a Senior Frontend Engineer at Estrel, building the Wiiz Business OS. Previously, she worked at Easy Eat and Vodafone Intelligent Solutions on React and Angular products.';
  if (/project|portfolio|built|build/.test(q)) return 'The Projects section highlights work on Wiiz UI Studio and Microsites, Easy Eat payment experiences, and Vodafone marketplace components.';
  if (/education|college|university|degree|stud/.test(q)) return 'Saman studied Computer Science at Jamia Millia Islamia in New Delhi, from 2017 to 2021.';
  if (/location|where|based|mumbai/.test(q)) return 'The portfolio lists Mumbai, India as Saman’s location.';
  if (/hello|\bhi\b|\bhey\b/.test(q)) return 'Hello! I can tell you about Saman’s skills, experience, education, projects, or contact details.';
  return 'I can help with questions about Saman’s skills, experience, education, projects, location, and contact details. Try one of the suggestions below.';
}
function sendChatMessage(value) {
  const message = value.trim();
  if (!message) return;
  addChatMessage(message, 'user');
  addChatMessage(answerPortfolioQuestion(message), 'bot');
  chatInput.value = '';
}
document.querySelector('.chat-form').addEventListener('submit', event => {
  event.preventDefault();
  sendChatMessage(chatInput.value);
});
document.querySelectorAll('.chat-suggestions button').forEach(button => {
  button.addEventListener('click', () => sendChatMessage(button.textContent));
});




// Visitors can pause the decorative code animation at any time.
const motionButton = document.querySelector('.motion-toggle');
const codeScene = document.querySelector('.code-scene');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function setScenePaused(paused) {
  codeScene.classList.toggle('is-paused', paused);
  motionButton.setAttribute('aria-pressed', String(paused));
  motionButton.innerHTML = paused ? 'Play animation <span aria-hidden="true">▶</span>' : 'Pause animation <span aria-hidden="true">Ⅱ</span>';
}
setScenePaused(reducedMotion.matches);
motionButton.hidden = reducedMotion.matches;
motionButton.addEventListener('click', () => setScenePaused(!codeScene.classList.contains('is-paused')));
reducedMotion.addEventListener?.('change', event => { setScenePaused(event.matches); motionButton.hidden = event.matches; });


/* Motion control affects decorative movement across the whole page. */
const heroMotionButton = document.querySelector('.hero-motion-control');
function setAllMotionPaused(paused) {
  document.documentElement.classList.toggle('motion-paused', paused);
  heroMotionButton.setAttribute('aria-pressed', String(paused));
  heroMotionButton.innerHTML = paused ? 'Play motion <span aria-hidden="true">▶</span>' : 'Pause motion <span aria-hidden="true">Ⅱ</span>';
  setScenePaused(paused);
  motionButton.disabled = paused;
}
setAllMotionPaused(reducedMotion.matches);
heroMotionButton.hidden = reducedMotion.matches;
heroMotionButton.addEventListener('click', () => setAllMotionPaused(!document.documentElement.classList.contains('motion-paused')));
reducedMotion.addEventListener?.('change', event => { setAllMotionPaused(event.matches); heroMotionButton.hidden = event.matches; });

// A small parallax response adds depth without moving the surrounding text.
const portraitArea = document.querySelector('.hero-portrait');
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  portraitArea.addEventListener('pointermove', event => {
    if (reducedMotion.matches || document.documentElement.classList.contains('motion-paused')) return;
    const rect = portraitArea.getBoundingClientRect();
    portraitArea.style.setProperty('--pointer-x', `${((event.clientX - rect.left) / rect.width - .5) * 14}px`);
    portraitArea.style.setProperty('--pointer-y', `${((event.clientY - rect.top) / rect.height - .5) * 14}px`);
  });
  portraitArea.addEventListener('pointerleave', () => {
    portraitArea.style.removeProperty('--pointer-x');
    portraitArea.style.removeProperty('--pointer-y');
  });
}


const motionOk = () => !reducedMotion.matches && !document.documentElement.classList.contains('motion-paused');

const scrollBar = document.querySelector('[data-scroll-bar]');
const chapterLinks = [...document.querySelectorAll('.chapter-rail a, .site-nav a')];
const chapterSections = chapterLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function onPageScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollBar) scrollBar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  let current = chapterSections[0];
  chapterSections.forEach(section => {
    if (section.getBoundingClientRect().top <= 140) current = section;
  });
  chapterLinks.forEach(link => {
    const on = current && link.getAttribute('href') === `#${current.id}`;
    link.classList.toggle('is-current', on);
    if (link.closest('.site-nav')) link.toggleAttribute('aria-current', on);
  });
}
onPageScroll();
document.addEventListener('scroll', onPageScroll, { passive: true });

const cursor = document.querySelector('.studio-cursor');
const cursorLabel = document.querySelector('[data-cursor-label]');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
if (cursor && finePointer && !reducedMotion.matches) {
  let cursorX = 0;
  let cursorY = 0;
  let cursorFrame = 0;
  window.addEventListener('pointermove', event => {
    cursorX = event.clientX;
    cursorY = event.clientY;
    if (cursorFrame) return;
    cursorFrame = requestAnimationFrame(() => {
      cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
      cursor.classList.add('is-on');
      cursorFrame = 0;
    });
  });
  document.addEventListener('pointerover', event => {
    const target = event.target.closest('a, button, .project-grid');
    if (!target) {
      cursorLabel.textContent = '';
      return;
    }
    cursorLabel.textContent = target.closest('.project-grid') && !target.closest('button, a')
      ? 'Drag'
      : target.closest('a') ? 'Open' : 'Press';
  });
  document.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
}

const projectGrid = document.querySelector('.project-grid');
const projectCards = [...document.querySelectorAll('.project-card')];
const projectDots = [...document.querySelectorAll('.project-dots button')];
const filmBar = document.querySelector('[data-film-bar]');

function updateFilm() {
  if (!projectGrid) return;
  const max = projectGrid.scrollWidth - projectGrid.clientWidth;
  if (filmBar) filmBar.style.transform = `scaleX(${max > 0 ? projectGrid.scrollLeft / max : 1})`;
  const centers = projectCards.map(card => Math.abs(card.offsetLeft - projectGrid.scrollLeft));
  const active = centers.indexOf(Math.min(...centers));
  projectDots.forEach((dot, index) => dot.setAttribute('aria-selected', String(index === active)));
}
projectGrid?.addEventListener('scroll', updateFilm, { passive: true });
updateFilm();
projectDots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    projectCards[index]?.scrollIntoView({ behavior: motionOk() ? 'smooth' : 'auto', inline: 'start', block: 'nearest' });
  });
});
projectGrid?.addEventListener('keydown', event => {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
  projectGrid.scrollBy({ left: event.key === 'ArrowRight' ? 420 : -420, behavior: motionOk() ? 'smooth' : 'auto' });
  event.preventDefault();
});
if (projectGrid && finePointer) {
  let drag = null;
  projectGrid.addEventListener('pointerdown', event => {
    if (event.pointerType === 'touch' || event.target.closest('a, button')) return;
    drag = { id: event.pointerId, x: event.clientX, left: projectGrid.scrollLeft, moved: false };
    projectGrid.setPointerCapture(event.pointerId);
  });
  projectGrid.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const delta = event.clientX - drag.x;
    if (Math.abs(delta) > 4) drag.moved = true;
    projectGrid.scrollLeft = drag.left - delta;
    projectGrid.classList.toggle('is-dragging', drag.moved);
  });
  const endDrag = event => {
    if (!drag || drag.id !== event.pointerId) return;
    if (drag.moved) projectGrid.addEventListener('click', blockClick, { capture: true, once: true });
    drag = null;
    projectGrid.classList.remove('is-dragging');
  };
  function blockClick(event) {
    event.preventDefault();
    event.stopPropagation();
  }
  projectGrid.addEventListener('pointerup', endDrag);
  projectGrid.addEventListener('pointercancel', endDrag);
  projectCards.forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--sx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--sy', `${event.clientY - rect.top}px`);
    });
  });
}

const skillStatus = document.querySelector('.skill-status');
const skillButtons = [...document.querySelectorAll('[data-skill]')];
let activeSkill = '';
function applySkill(skill) {
  const next = activeSkill === skill ? '' : skill;
  activeSkill = next;
  skillButtons.forEach(button => {
    const on = button.dataset.skill === next;
    button.classList.toggle('is-active', on);
    if (button.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed', String(on));
  });
  const matches = next ? projectCards.filter(card => card.dataset.skills.split(/\s+/).includes(next)) : [];
  projectGrid?.classList.toggle('is-filtering', matches.length > 0);
  projectCards.forEach(card => card.classList.toggle('is-match', matches.includes(card)));
  if (!next) {
    if (skillStatus) skillStatus.textContent = 'Pick a tool to trace it through the work.';
    return;
  }
  if (!matches.length) {
    if (skillStatus) skillStatus.textContent = 'That practice runs through the work, rather than one case study.';
    return;
  }
  const names = matches.map(card => card.querySelector('h3')?.textContent || 'Project');
  if (skillStatus) skillStatus.textContent = `${next} shows up in ${names.join(' and ')}.`;
  matches[0].scrollIntoView({ behavior: motionOk() ? 'smooth' : 'auto', inline: 'start', block: 'nearest' });
}
skillButtons.forEach(button => button.addEventListener('click', () => applySkill(button.dataset.skill)));

const careerButtons = [...document.querySelectorAll('.career-switch [role="tab"]')];
const careerPanel = document.querySelector('.career-panel');
const careerChapters = [
  { id: 'role-estrel', role: 'Senior Frontend Engineer', title: 'Wiiz Business OS', stat: '2.8s → 1.49s', body: 'UI Studio, microsites, live preview, publishing, and settings. The first view dropped from 2.8s to 1.49s.', points: ['React', 'TypeScript', 'REST APIs'] },
  { id: 'role-easy', role: 'Frontend Engineer', title: 'Settlement & payments', stat: '10–25% fewer issues', body: 'A settlement module, plus tighter payment screens and split-bill flows for restaurants.', points: ['Angular', 'React', 'Pusher'] },
  { id: 'role-vodafone', role: 'Frontend Engineer', title: 'Marketplace components', stat: '100+ issues closed', body: 'Shared marketplace UI, including the campaign module. Five or more components, and 100+ frontend issues resolved.', points: ['React', 'Storybook', 'Redux', 'Jest'] }
];
let careerIndex = 0;
let careerLocked = false;
function renderCareer(index) {
  const chapter = careerChapters[index];
  if (!chapter || !careerPanel) return;
  careerIndex = index;
  careerButtons.forEach(button => {
    const on = button.id === chapter.id;
    button.setAttribute('aria-selected', String(on));
    button.tabIndex = on ? 0 : -1;
  });
  careerPanel.setAttribute('aria-labelledby', chapter.id);
  careerPanel.querySelector('[data-career-role]').textContent = chapter.role;
  careerPanel.querySelector('[data-career-title]').textContent = chapter.title;
  careerPanel.querySelector('[data-career-stat]').textContent = chapter.stat;
  careerPanel.querySelector('[data-career-body]').textContent = chapter.body;
  const list = careerPanel.querySelector('[data-career-points]');
  list.replaceChildren(...chapter.points.map(point => {
    const item = document.createElement('li');
    item.textContent = point;
    return item;
  }));
  if (motionOk()) {
    careerPanel.classList.remove('is-changing');
    void careerPanel.offsetWidth;
    careerPanel.classList.add('is-changing');
  }
}
careerButtons.forEach((button, index) => {
  button.addEventListener('click', () => {
    careerLocked = true;
    renderCareer(index);
  });
});
document.querySelector('.career-switch')?.addEventListener('keydown', event => {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
  event.preventDefault();
  careerLocked = true;
  const direction = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1;
  const next = (careerIndex + direction + careerChapters.length) % careerChapters.length;
  renderCareer(next);
  careerButtons[next].focus();
});
window.setInterval(() => {
  if (careerLocked || !motionOk() || !careerPanel) return;
  renderCareer((careerIndex + 1) % careerChapters.length);
}, 6500);

const codeScenes = [
  { file: 'performance.jsx', kicker: 'First load', lead: 'Cut it to', emphasis: '1.49s.', cta: 'Ship faster', lines: [['01', 'const', ' load = {'], ['02', '', '  before: ', "'2.8s'", ','], ['03', '', '  after: ', "'1.49s'", ','], ['04', '', '  focus: ', "'first view'", ''], ['05', '', '};'], ['06', ''], ['07', 'return', ' <Ship ', 'faster', ' />;']] },
  { file: 'access.jsx', kicker: 'For everyone', lead: 'Keep it', emphasis: 'reachable.', cta: 'Include more', lines: [['01', 'const', ' access = {'], ['02', '', '  contrast: ', "'readable'", ','], ['03', '', '  keyboard: ', "'complete'", ','], ['04', '', '  motion: ', "'optional'", ''], ['05', '', '};'], ['06', ''], ['07', 'return', ' <Include ', 'everyone', ' />;']] },
  { file: 'components.jsx', kicker: 'Shared UI', lead: 'Build it', emphasis: 'once.', cta: 'Open Storybook', lines: [['01', 'const', ' kit = {'], ['02', '', '  library: ', "'Storybook'", ','], ['03', '', '  tests: ', "'Jest'", ','], ['04', '', '  shared: ', "'5+ pieces'", ''], ['05', '', '};'], ['06', ''], ['07', 'return', ' <Build ', 'once', ' />;']] }
];
const codeFile = document.querySelector('[data-code-file]');
const codeLines = document.querySelector('.code-lines');
const codeStatus = document.querySelector('[data-code-status]');
const codeModes = [...document.querySelectorAll('.code-modes [role="tab"]')];
let codeIndex = 0;
let codeLocked = false;
function renderCode(index) {
  const scene = codeScenes[index];
  if (!scene || !codeLines) return;
  codeIndex = index;
  codeModes.forEach(button => button.setAttribute('aria-selected', String(Number(button.dataset.scene) === index)));
  if (codeFile) codeFile.textContent = scene.file;
  const kicker = document.querySelector('.preview-content > span');
  const title = document.querySelector('.preview-content strong');
  const cta = document.querySelector('.preview-button');
  if (kicker) kicker.textContent = scene.kicker;
  if (cta) cta.textContent = scene.cta;
  if (title) {
    title.replaceChildren(document.createTextNode(scene.lead), document.createElement('br'));
    const emphasis = document.createElement('em');
    emphasis.textContent = scene.emphasis;
    title.append(emphasis);
  }
  codeLines.replaceChildren(...scene.lines.map(parts => {
    const row = document.createElement('span');
    const number = document.createElement('b');
    number.textContent = parts[0] || '';
    row.append(number, ' ');
    if (parts[1]) {
      const keyword = document.createElement('i');
      keyword.textContent = parts[1];
      row.append(keyword);
    }
    if (parts[2]) row.append(document.createTextNode(parts[2]));
    if (parts[3]) {
      const accent = document.createElement('em');
      accent.textContent = parts[3];
      row.append(accent);
    }
    if (parts[4]) row.append(document.createTextNode(parts[4]));
    return row;
  }));
  if (codeStatus) codeStatus.textContent = `${codeModes[index]?.textContent || 'Scene'} scene`;
}
codeModes.forEach(button => button.addEventListener('click', () => {
  codeLocked = true;
  renderCode(Number(button.dataset.scene));
}));
window.setInterval(() => {
  if (codeLocked || !motionOk()) return;
  renderCode((codeIndex + 1) % codeScenes.length);
}, 5200);

const counters = [...document.querySelectorAll('[data-count]')];
if (motionOk() && counters.length && 'IntersectionObserver' in window) {
  const seen = new WeakSet();
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || seen.has(entry.target)) return;
      seen.add(entry.target);
      const el = entry.target;
      const target = Number(el.dataset.count);
      const decimals = Number(el.dataset.decimals || 0);
      const suffix = el.dataset.suffix || '';
      const started = performance.now();
      const tick = now => {
        const progress = Math.min(1, (now - started) / 1100);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  counters.forEach(counter => counterObserver.observe(counter));
}


// Shortcuts for navigating work and getting in touch.
function moveProject(direction) {
  const distances = projectCards.map(card => Math.abs(card.getBoundingClientRect().left - projectGrid.getBoundingClientRect().left));
  const current = distances.indexOf(Math.min(...distances));
  const next = Math.max(0, Math.min(projectCards.length - 1, current + direction));
  projectCards[next]?.scrollIntoView({ behavior: motionOk() ? 'smooth' : 'auto', inline: 'start', block: 'nearest' });
}
document.querySelector('[data-project-prev]')?.addEventListener('click', () => moveProject(-1));
document.querySelector('[data-project-next]')?.addEventListener('click', () => moveProject(1));
document.querySelector('[data-year]').textContent = new Date().getFullYear();

// Search the toolkit without sending queries anywhere.
const skillSearch = document.querySelector('#skill-search');
const skillItems = [...document.querySelectorAll('.skill-tags li')];
const searchStatus = document.querySelector('.skill-search-status');
skillSearch?.addEventListener('input', () => {
  const query = skillSearch.value.trim().toLowerCase();
  let visible = 0;
  skillItems.forEach(item => {
    const matches = item.textContent.toLowerCase().includes(query);
    item.hidden = !matches;
    if (matches) visible++;
  });
  searchStatus.textContent = query ? `${visible} ${visible === 1 ? 'skill' : 'skills'} found.` : '';
});
const contactStatus = document.querySelector('.contact-status');
document.querySelector('.copy-email')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('samanrashid66@gmail.com');
    contactStatus.textContent = 'Email copied.';
  } catch (_) {
    contactStatus.textContent = 'Select the email address to copy it.';
  }
});
document.querySelector('.share-portfolio')?.addEventListener('click', async () => {
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url: location.href.split('#')[0] });
    } else {
      await navigator.clipboard.writeText(location.href.split('#')[0]);
      contactStatus.textContent = 'Portfolio link copied.';
    }
  } catch (error) {
    if (error.name !== 'AbortError') contactStatus.textContent = 'Copy the address from your browser to share.';
  }
});

// A small local command line for exploring the portfolio.
const terminalForm = document.querySelector('.terminal-form');
const terminalInput = document.querySelector('#terminal-input');
const terminalOutput = document.querySelector('.terminal-output');
const terminalAnswers = {
  help: 'Commands: about, projects, skills, contact, resume, clear.',
  about: 'Frontend engineer building accessible React and Angular experiences. Scroll to About for the story.',
  projects: 'Selected work: UI Studio & Microsites, Easy Eat payments, and Vodafone marketplace components.',
  skills: 'React, Angular, TypeScript, JavaScript, CSS, accessibility, Storybook and Jest.',
  contact: 'Email: samanrashid66@gmail.com. Find LinkedIn and GitHub in the contact section.',
  resume: 'Download the resume using the button in the introduction.'
};
function runTerminalCommand(value) {
  const command = value.trim().toLowerCase();
  if (!command) return;
  if (command === 'clear') { terminalOutput.replaceChildren(); return; }
  const prompt = document.createElement('p');
  prompt.className = 'terminal-entered';
  prompt.textContent = `$ ${command}`;
  const answer = document.createElement('p');
  answer.textContent = terminalAnswers[command] || 'Command not found. Type help for the list of commands.';
  terminalOutput.append(prompt, answer);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}
terminalForm?.addEventListener('submit', event => {
  event.preventDefault();
  runTerminalCommand(terminalInput.value);
  terminalInput.value = '';
});
document.querySelectorAll('[data-command]').forEach(button => button.addEventListener('click', () => {
  runTerminalCommand(button.dataset.command);
  terminalInput.focus();
}));


// Editorial hero entrance: split only visual characters; the heading keeps its readable label.
(() => {
  const hero = document.querySelector('.hero-section');
  const heading = document.querySelector('#hero-heading');
  if (!hero || !heading) return;

  const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
  function splitTextNode(node) {
    const text = node.nodeValue;
    const parts = segmenter ? [...segmenter.segment(text)].map(part => part.segment) : Array.from(text);
    const fragment = document.createDocumentFragment();
    parts.forEach(character => {
      const span = document.createElement('span');
      span.className = character.trim() ? 'hero-char' : 'hero-char hero-char-space';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = character;
      fragment.appendChild(span);
    });
    node.replaceWith(fragment);
  }
  heading.querySelectorAll('.hero-line').forEach(line => {
    const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(splitTextNode);
  });

  const canAnimate = window.gsap && !reducedMotion.matches;
  if (canAnimate) {
    const lines = [...heading.querySelectorAll('.hero-line')];
    const chars = lines.map(line => [...line.querySelectorAll('.hero-char')]);
    document.documentElement.classList.add('hero-anim-ready');
    gsap.set(chars.flat(), { yPercent: 115, rotate: 3, opacity: 0, transformOrigin: '50% 100%' });
    gsap.set('.hero-greeting, .hero-result, .hero-metrics, .hero-actions, .portrait-note, .portrait-caption, .hero-scroll', { y: 12, opacity: 0 });
    gsap.set('.hero-portrait-frame', { clipPath: 'inset(0 0 100% 0 round 46% 46% 24px 24px)' });
    gsap.set('.portrait-orbit', { scale: .86, opacity: 0 });
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    intro.to('.hero-greeting', { y: 0, opacity: 1, duration: .55 }, .05);
    chars.forEach((lineChars, index) => intro.to(lineChars, { yPercent: 0, rotate: 0, opacity: 1, duration: .72, stagger: { each: .018, from: 'start' }, ease: 'power4.out' }, .18 + index * .13));
    intro.to('.hero-portrait-frame', { clipPath: 'inset(0 0 0% 0 round 46% 46% 24px 24px)', duration: 1.05, ease: 'power3.inOut' }, .48);
    intro.to('.portrait-orbit', { scale: 1, opacity: 1, duration: .85, stagger: .1 }, .58);
    intro.to('.portrait-note, .portrait-caption', { y: 0, opacity: 1, duration: .5, stagger: .12 }, .92);
    intro.to('.hero-result', { y: 0, opacity: 1, duration: .55 }, 1.08);
    intro.to('.hero-metrics li', { y: 0, opacity: 1, duration: .42, stagger: .09 }, 1.2);
    intro.to('.hero-actions', { y: 0, opacity: 1, duration: .48 }, 1.35);
    intro.to('.hero-scroll', { y: 0, opacity: 1, duration: .4 }, 1.48);

    const motionObserver = new MutationObserver(() => {
      if (document.documentElement.classList.contains('motion-paused')) intro.pause();
      else if (!reducedMotion.matches) intro.resume();
    });
    motionObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    reducedMotion.addEventListener?.('change', event => {
      if (event.matches) { intro.pause(0); document.documentElement.classList.remove('hero-anim-ready'); }
      else { document.documentElement.classList.add('hero-anim-ready'); intro.restart(); }
    });
  }

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!finePointer) return;
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;
  hero.addEventListener('pointermove', event => {
    if (reducedMotion.matches || document.documentElement.classList.contains('motion-paused')) return;
    const bounds = hero.getBoundingClientRect();
    pointerX = (event.clientX - bounds.left) / bounds.width;
    pointerY = (event.clientY - bounds.top) / bounds.height;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      hero.style.setProperty('--hero-pointer-x', (pointerX * 100) + '%');
      hero.style.setProperty('--hero-pointer-y', (pointerY * 100) + '%');
      hero.querySelector('.hero-portrait')?.style.setProperty('--tilt-x', ((pointerX - .5) * 5) + 'deg');
      hero.querySelector('.hero-portrait')?.style.setProperty('--tilt-y', ((.5 - pointerY) * 4) + 'deg');
      frame = 0;
    });
  }, { passive: true });
  hero.addEventListener('pointerleave', () => {
    hero.style.removeProperty('--hero-pointer-x');
    hero.style.removeProperty('--hero-pointer-y');
    hero.querySelector('.hero-portrait')?.style.removeProperty('--tilt-x');
    hero.querySelector('.hero-portrait')?.style.removeProperty('--tilt-y');
  }, { passive: true });

  hero.querySelectorAll('.hero-actions a').forEach(button => {
    button.addEventListener('pointermove', event => {
      if (reducedMotion.matches || document.documentElement.classList.contains('motion-paused')) return;
      const rect = button.getBoundingClientRect();
      button.style.setProperty('--magnetic-x', ((event.clientX - rect.left - rect.width / 2) * .12) + 'px');
      button.style.setProperty('--magnetic-y', ((event.clientY - rect.top - rect.height / 2) * .16) + 'px');
    }, { passive: true });
    button.addEventListener('pointerleave', () => {
      button.style.removeProperty('--magnetic-x');
      button.style.removeProperty('--magnetic-y');
    }, { passive: true });
  });
})();