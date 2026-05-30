// =============================================
// BIRTHDAY WEBSITE — COMPLETE SCRIPT
// For Aysha 💜
// =============================================

// ===== CONSTANTS =====
const TOTAL_CANDLES = 20;
const CANDLE_COLORS = ['c-pink','c-mint','c-lav','c-peach','c-yellow'];
const PHOTOS = [
  { src: '1.jpg', caption: 'So beautiful 🌸' },
  { src: '2.jpg', caption: 'That smile ✨' },
  { src: '3.jpg', caption: 'My favorite person 💜' }
];
const LETTER_PARAGRAPHS = [
  { cls: 'letter-greeting', text: 'My dearest Aysha,' },
  { cls: '', text: 'On this beautiful day, the world gets to celebrate you.' },
  { cls: '', text: 'I want you to know just how extraordinary you are —' },
  { cls: '', text: 'Not just to me, but to everyone whose life you\'ve touched with your warmth, your laughter, and your beautiful soul.' },
  { cls: '', text: 'You have this rare magic about you.' },
  { cls: '', text: 'The way you smile can turn the most ordinary moment into something unforgettable.' },
  { cls: '', text: 'The way you care for people, so deeply and so genuinely, is something I\'ve never seen in anyone else.' },
  { cls: '', text: 'Today, I hope you feel every bit as loved and cherished as you make everyone around you feel every single day.' },
  { cls: '', text: 'You deserve nothing less than the world.' },
  { cls: 'letter-closing', text: 'With all my love, always and forever 💜' },
  { cls: 'letter-sig', text: '— Yours 🌸' }
];

// ===== PAGE STATE =====
const TOTAL_PAGES = 7;
let currentPage = 0;
let isTransitioning = false;

// ===== PAGE SYSTEM =====
function initPages() {
  const dotsContainer = document.getElementById('nav-dots');
  for (let i = 0; i < TOTAL_PAGES; i++) {
    const dot = document.createElement('button');
    dot.className = 'nav-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to page ${i + 1}`);
    dot.setAttribute('id', `dot-${i}`);
    dot.onclick = () => goToPage(i);
    dotsContainer.appendChild(dot);
  }
  document.getElementById('slide-0').classList.add('active');
  updateNavButtons();
}

function changePage(dir) { goToPage(currentPage + dir); }

function goToPage(target) {
  if (isTransitioning) return;
  if (target < 0 || target >= TOTAL_PAGES) return;
  if (target === currentPage) return;

  isTransitioning = true;
  const fromSlide = document.getElementById(`slide-${currentPage}`);
  const toSlide   = document.getElementById(`slide-${target}`);
  const dir = target > currentPage ? 1 : -1;

  fromSlide.classList.remove('active');
  fromSlide.classList.add(dir > 0 ? 'exit-left' : 'exit-right');

  toSlide.style.transform = `translateX(${dir > 0 ? '60px' : '-60px'})`;
  toSlide.style.opacity = '0';
  toSlide.style.pointerEvents = 'none';

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toSlide.classList.add('active');
      toSlide.style.transform = '';
      toSlide.style.opacity = '';
      toSlide.style.pointerEvents = '';

      setTimeout(() => {
        fromSlide.classList.remove('exit-left', 'exit-right');
        isTransitioning = false;
        currentPage = target;
        updateNavButtons();
        updateDots();
        onPageEnter(target);
      }, 700);
    });
  });
}

function updateNavButtons() {
  document.getElementById('nav-prev').disabled = currentPage === 0;
  document.getElementById('nav-next').disabled = currentPage === TOTAL_PAGES - 1;
}

function updateDots() {
  document.querySelectorAll('.nav-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentPage);
  });
}

function onPageEnter(page) {
  if (page === 0) launchConfetti(50);
  if (page === 1) animatePolaroids();
  if (page === 2) resetCandleScrollState();
  if (page === 3) resetLetterScrollState();
  if (page === 4) animateReasonCards();
  if (page === 5) resetPoemScrollState();
  if (page === 6) { launchConfetti(100); triggerFireworks(); }
}

// ===== KEYBOARD NAVIGATION (arrows only when NOT on scroll-driven slides) =====
document.addEventListener('keydown', (e) => {
  const scrollPages = [2, 3, 5]; // cake, letter, poem
  if (scrollPages.includes(currentPage)) return; // let scroll handle those
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') changePage(1);
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   changePage(-1);
});

// ===== TOUCH / SWIPE =====
let touchStartX = 0, touchStartY = 0;
document.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });
document.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  // Only register horizontal swipes on non-scroll pages
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
    if (![2,3,5].includes(currentPage)) changePage(dx < 0 ? 1 : -1);
  }
}, { passive: true });

// ===== CONFETTI ENGINE =====
const confCanvas = document.getElementById('confetti-canvas');
const confCtx = confCanvas.getContext('2d');
confCanvas.width = window.innerWidth;
confCanvas.height = window.innerHeight;

const CONF_COLORS = ['#c4a8e8','#9b72cf','#a8e6c4','#5cbf8a','#f5c4d8','#e87fa8','#ffd5b8','#d4b8f8','#b8f0d8'];
let confPieces = [], confActive = false, confTimer;

class ConfPiece {
  constructor() {
    this.x = Math.random() * confCanvas.width;
    this.y = -20;
    this.size = Math.random() * 10 + 5;
    this.color = CONF_COLORS[Math.floor(Math.random() * CONF_COLORS.length)];
    this.speed = Math.random() * 3 + 2;
    this.angle = Math.random() * 360;
    this.spin  = (Math.random() - 0.5) * 6;
    this.drift = (Math.random() - 0.5) * 1.5;
    this.shape = Math.random() > 0.5 ? 'rect' : 'circle';
  }
  update() { this.y += this.speed; this.x += this.drift; this.angle += this.spin; if (this.y > confCanvas.height + 20) { this.y = -20; this.x = Math.random() * confCanvas.width; } }
  draw() {
    confCtx.save();
    confCtx.translate(this.x, this.y);
    confCtx.rotate(this.angle * Math.PI / 180);
    confCtx.fillStyle = this.color;
    if (this.shape === 'rect') confCtx.fillRect(-this.size/2, -this.size/4, this.size, this.size/2);
    else { confCtx.beginPath(); confCtx.arc(0,0,this.size/2,0,Math.PI*2); confCtx.fill(); }
    confCtx.restore();
  }
}

function launchConfetti(count = 100) {
  confPieces = Array.from({ length: count }, () => new ConfPiece());
  confActive = true;
  clearTimeout(confTimer);
  confTimer = setTimeout(() => { confActive = false; confPieces = []; }, 6000);
}

(function animateConf() {
  confCtx.clearRect(0, 0, confCanvas.width, confCanvas.height);
  if (confActive) confPieces.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateConf);
})();

// ===== FIREWORKS ENGINE =====
const fwCanvas = document.getElementById('fireworks-canvas');
const fwCtx = fwCanvas.getContext('2d');
fwCanvas.width = window.innerWidth;
fwCanvas.height = window.innerHeight;
let fireworksActive = false, fwParticles = [], fwInterval;

class FwParticle {
  constructor(x, y, color) {
    this.x = x; this.y = y; this.color = color;
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 2;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.life = 1;
    this.decay = Math.random() * 0.02 + 0.012;
    this.size = Math.random() * 3 + 1;
    this.gravity = 0.08;
  }
  update() { this.x += this.vx; this.y += this.vy; this.vy += this.gravity; this.life -= this.decay; this.vx *= 0.98; }
  draw() {
    fwCtx.save(); fwCtx.globalAlpha = Math.max(0, this.life); fwCtx.fillStyle = this.color;
    fwCtx.beginPath(); fwCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2); fwCtx.fill(); fwCtx.restore();
  }
}

function spawnFirework() {
  const x = Math.random() * fwCanvas.width;
  const y = Math.random() * fwCanvas.height * 0.65;
  const color = `hsl(${Math.random()*360},90%,70%)`;
  for (let i = 0; i < 80; i++) fwParticles.push(new FwParticle(x, y, color));
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ac.createOscillator(), gain = ac.createGain();
    osc.frequency.setValueAtTime(200 + Math.random() * 400, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(50, ac.currentTime + 0.3);
    gain.gain.setValueAtTime(0.12, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.4);
    osc.connect(gain); gain.connect(ac.destination);
    osc.start(); osc.stop(ac.currentTime + 0.4);
  } catch(e) {}
}

function triggerFireworks() {
  fireworksActive = true; clearInterval(fwInterval); let count = 0; spawnFirework();
  fwInterval = setInterval(() => {
    spawnFirework();
    if (++count >= 15) { clearInterval(fwInterval); setTimeout(() => { fireworksActive = false; fwParticles = []; }, 4000); }
  }, 400);
}

(function animateFw() {
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  if (fireworksActive || fwParticles.length > 0) {
    fwParticles = fwParticles.filter(p => p.life > 0);
    fwParticles.forEach(p => { p.update(); p.draw(); });
  }
  requestAnimationFrame(animateFw);
})();

// ===== FLOATING PARTICLES =====
const partContainer = document.getElementById('particles-container');
const PART_EMOJIS = ['💜','🌸','✨','🌿','💫','🦋','🌺','⭐','🎀','🌷'];
for (let i = 0; i < 22; i++) {
  const el = document.createElement('div');
  el.className = 'particle';
  el.textContent = PART_EMOJIS[Math.floor(Math.random() * PART_EMOJIS.length)];
  el.style.left = `${Math.random() * 100}%`;
  el.style.fontSize = `${Math.random() * 1.2 + 0.7}rem`;
  const dur = Math.random() * 14 + 10;
  el.style.animationDuration = `${dur}s`;
  el.style.animationDelay = `${-Math.random() * dur}s`;
  partContainer.appendChild(el);
}

// ===== POLAROID GALLERY =====
function animatePolaroids() {
  document.querySelectorAll('.polaroid').forEach(p => {
    p.style.animationPlayState = 'running';
    p.style.opacity = '1';
  });
}
function openLightbox(idx) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightbox-img').src = PHOTOS[idx].src;
  document.getElementById('lightbox-caption').textContent = PHOTOS[idx].caption;
  lb.classList.add('open');
}
function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); }

// ===== 20 CANDLES — SCROLL TO BLOW =====
let blownCount = 0;
let allBlown = false;
let candleScrollAccum = 0;
const SCROLL_PER_CANDLE = 55; // pixels of scroll to blow one candle

function buildCandles() {
  const row = document.getElementById('candles-row');
  row.innerHTML = '';
  for (let i = 0; i < TOTAL_CANDLES; i++) {
    const colorClass = CANDLE_COLORS[i % CANDLE_COLORS.length];
    const candle = document.createElement('div');
    candle.className = 'candle';
    candle.setAttribute('data-id', i);
    candle.innerHTML = `
      <div class="flame" id="flame-${i}"><div class="flame-inner"></div></div>
      <div class="candle-body ${colorClass}"></div>
      <div class="candle-base"></div>
    `;
    // Still clickable too
    candle.addEventListener('click', () => blowCandle(i));
    row.appendChild(candle);
  }
}

function resetCandleScrollState() {
  candleScrollAccum = 0;
}

// Wheel listener on cake slide (page 2)
document.getElementById('slide-2').addEventListener('wheel', (e) => {
  e.preventDefault();
  attemptAutoplay();

  if (allBlown) return;

  candleScrollAccum += Math.abs(e.deltaY) + Math.abs(e.deltaX);

  const shouldBlow = Math.floor(candleScrollAccum / SCROLL_PER_CANDLE);
  const targetBlown = Math.min(shouldBlow, TOTAL_CANDLES);

  while (blownCount < targetBlown) {
    blowNextCandle();
  }
}, { passive: false });

// Mobile: touch scroll on cake slide
let cakeTouchY = 0;
document.getElementById('slide-2').addEventListener('touchstart', (e) => {
  cakeTouchY = e.touches[0].clientY;
}, { passive: true });
document.getElementById('slide-2').addEventListener('touchmove', (e) => {
  const dy = cakeTouchY - e.touches[0].clientY;
  cakeTouchY = e.touches[0].clientY;
  if (dy > 0 && !allBlown) {
    candleScrollAccum += Math.abs(dy) * 2;
    const targetBlown = Math.min(Math.floor(candleScrollAccum / SCROLL_PER_CANDLE), TOTAL_CANDLES);
    while (blownCount < targetBlown) blowNextCandle();
  }
}, { passive: true });

function blowNextCandle() {
  const flame = document.getElementById(`flame-${blownCount}`);
  if (!flame || flame.classList.contains('extinguished')) { blownCount++; return; }
  blowCandle(blownCount);
}

function blowCandle(id) {
  const flame = document.getElementById(`flame-${id}`);
  if (!flame || flame.classList.contains('extinguished')) return;

  flame.classList.add('extinguished');
  blownCount = Math.max(blownCount, id + 1);

  const rect = flame.getBoundingClientRect();
  spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2);
  playPuff();

  document.getElementById('progress-fill').style.width = `${(blownCount / TOTAL_CANDLES) * 100}%`;
  document.getElementById('candle-count').textContent = blownCount;

  if (blownCount >= TOTAL_CANDLES && !allBlown) {
    allBlown = true;
    setTimeout(() => {
      document.getElementById('wish-message').classList.add('visible');
      launchConfetti(180);
      playWishChime();
    }, 500);
  }
}

function spawnSparks(x, y) {
  const colors = ['#ffd700','#ff8c00','#c4a8e8','#a8e6c4','#fff'];
  for (let i = 0; i < 10; i++) {
    const s = document.createElement('div');
    s.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:7px;height:7px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);`;
    document.body.appendChild(s);
    const angle = (i / 10) * 360;
    const dist = 25 + Math.random() * 35;
    const dx = Math.cos(angle * Math.PI / 180) * dist;
    const dy = Math.sin(angle * Math.PI / 180) * dist;
    s.animate([
      { transform:'translate(-50%,-50%) translate(0,0)', opacity:1 },
      { transform:`translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`, opacity:0 }
    ], { duration: 500, easing:'ease-out', fill:'forwards' }).onfinish = () => s.remove();
  }
}

function playPuff() {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const buf = ac.createBuffer(1, ac.sampleRate * 0.1, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const src = ac.createBufferSource(), gain = ac.createGain(), filter = ac.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = 800;
    src.buffer = buf; gain.gain.setValueAtTime(0.3, ac.currentTime);
    src.connect(filter); filter.connect(gain); gain.connect(ac.destination); src.start();
  } catch(e) {}
}

function playWishChime() {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    [523,659,784,1047,1319].forEach((freq, i) => {
      const osc = ac.createOscillator(), gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ac.currentTime + i * 0.18);
      gain.gain.setValueAtTime(0.25, ac.currentTime + i * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + i * 0.18 + 1);
      osc.connect(gain); gain.connect(ac.destination);
      osc.start(ac.currentTime + i * 0.18);
      osc.stop(ac.currentTime + i * 0.18 + 1);
    });
  } catch(e) {}
}

// ===== ENVELOPE / LETTER — SCROLL TO REVEAL =====
let envelopeOpened = false;
let letterScrollAccum = 0;
let letterParasRevealed = 0;
const SCROLL_PER_PARA = 120; // one deliberate scroll = one sentence

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;
  attemptAutoplay();

  document.getElementById('env-flap').classList.add('open');

  setTimeout(() => {
    document.getElementById('envelope-scene').style.display = 'none';
    const paper = document.getElementById('letter-paper');
    paper.classList.add('visible');

    // Pre-render all paragraphs hidden (like poem lines)
    const body = document.getElementById('letter-body');
    body.innerHTML = '<div class="letter-body-content" id="letter-body-content"></div>';
    const content = document.getElementById('letter-body-content');
    LETTER_PARAGRAPHS.forEach((para, i) => {
      const p = document.createElement('p');
      if (para.cls) p.className = para.cls;
      p.textContent = para.text;
      p.classList.add('letter-para-hidden');
      p.setAttribute('data-para', i);
      content.appendChild(p);
    });

    // Reveal first paragraph immediately
    revealLetterPara(0);
    launchConfetti(60);
    playOpenChime();
  }, 600);
}

function revealLetterPara(idx) {
  const p = document.querySelector(`[data-para="${idx}"]`);
  if (!p || p.classList.contains('letter-para-visible')) return;
  p.classList.remove('letter-para-hidden');
  p.classList.add('letter-para-visible');
  letterParasRevealed = idx + 1;
  if (letterParasRevealed >= LETTER_PARAGRAPHS.length) {
    const hint = document.getElementById('letter-scroll-hint');
    if (hint) { hint.style.opacity = '0'; hint.style.pointerEvents = 'none'; }
  }
}

function resetLetterScrollState() {
  letterScrollAccum = 0;
}

// Wheel listener on letter slide — same pattern as poem
document.getElementById('slide-3').addEventListener('wheel', (e) => {
  e.preventDefault();
  attemptAutoplay();
  if (!envelopeOpened) return;
  letterScrollAccum += Math.abs(e.deltaY);
  const target = Math.min(
    1 + Math.floor(letterScrollAccum / SCROLL_PER_PARA),
    LETTER_PARAGRAPHS.length
  );
  while (letterParasRevealed < target) revealLetterPara(letterParasRevealed);
}, { passive: false });

// Mobile touch on letter slide
let letterTouchY = 0;
document.getElementById('slide-3').addEventListener('touchstart', (e) => { letterTouchY = e.touches[0].clientY; }, { passive: true });
document.getElementById('slide-3').addEventListener('touchmove', (e) => {
  const dy = letterTouchY - e.touches[0].clientY;
  letterTouchY = e.touches[0].clientY;
  if (dy > 0 && envelopeOpened) {
    letterScrollAccum += Math.abs(dy) * 1.5;
    const target = Math.min(1 + Math.floor(letterScrollAccum / SCROLL_PER_PARA), LETTER_PARAGRAPHS.length);
    while (letterParasRevealed < target) revealLetterPara(letterParasRevealed);
  }
}, { passive: true });

function playOpenChime() {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    [440, 550, 660].forEach((freq, i) => {
      const osc = ac.createOscillator(), gain = ac.createGain();
      osc.type = 'sine'; osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.2, ac.currentTime + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + i * 0.1 + 0.6);
      osc.connect(gain); gain.connect(ac.destination);
      osc.start(ac.currentTime + i * 0.1);
      osc.stop(ac.currentTime + i * 0.1 + 0.6);
    });
  } catch(e) {}
}

// ===== REASONS CARDS =====
function animateReasonCards() {
  document.querySelectorAll('.reason-card').forEach(card => {
    card.style.animationPlayState = 'running';
  });
}

// ===== POEM — SCROLL TO REVEAL LINES =====
let poemScrollAccum = 0;
let poemLinesRevealed = 0;
const SCROLL_PER_LINE = 70;

function buildPoemStars() {
  const container = document.getElementById('poem-stars');
  for (let i = 0; i < 60; i++) {
    const star = document.createElement('div');
    star.className = 'poem-star';
    star.textContent = Math.random() > 0.7 ? '★' : '·';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top  = `${Math.random() * 100}%`;
    star.style.fontSize = `${Math.random() * 1.2 + 0.5}rem`;
    star.style.animationDuration = `${Math.random() * 3 + 2}s`;
    star.style.animationDelay    = `${Math.random() * 3}s`;
    container.appendChild(star);
  }
}

function resetPoemScrollState() {
  poemScrollAccum = 0;
  poemLinesRevealed = 0;

  // Reset all lines to hidden
  document.querySelectorAll('.poem-line').forEach(l => {
    l.classList.remove('poem-line-visible');
    l.style.animation = 'none';
    l.style.opacity = '0';
  });

  // Reveal first line immediately
  setTimeout(() => revealPoemLine(0), 300);
}

function revealPoemLine(idx) {
  const lines = document.querySelectorAll('.poem-line');
  if (idx >= lines.length) return;
  const line = lines[idx];
  line.classList.add('poem-line-visible');
  line.style.animation = '';
  poemLinesRevealed = idx + 1;

  // Hide hint once all revealed
  if (poemLinesRevealed >= lines.length) {
    const hint = document.querySelector('.poem-scroll-hint');
    if (hint) hint.style.opacity = '0';
  }
}

// Wheel listener on poem slide (page 5)
document.getElementById('slide-5').addEventListener('wheel', (e) => {
  e.preventDefault();
  attemptAutoplay();

  poemScrollAccum += Math.abs(e.deltaY);
  const lines = document.querySelectorAll('.poem-line');
  const targetLines = Math.min(
    1 + Math.floor(poemScrollAccum / SCROLL_PER_LINE),
    lines.length
  );
  while (poemLinesRevealed < targetLines) {
    revealPoemLine(poemLinesRevealed);
  }
}, { passive: false });

// Mobile touch on poem slide
let poemTouchY = 0;
document.getElementById('slide-5').addEventListener('touchstart', (e) => { poemTouchY = e.touches[0].clientY; }, { passive: true });
document.getElementById('slide-5').addEventListener('touchmove', (e) => {
  const dy = poemTouchY - e.touches[0].clientY;
  poemTouchY = e.touches[0].clientY;
  if (dy > 0) {
    poemScrollAccum += Math.abs(dy) * 1.5;
    const lines = document.querySelectorAll('.poem-line');
    const targetLines = Math.min(1 + Math.floor(poemScrollAccum / SCROLL_PER_LINE), lines.length);
    while (poemLinesRevealed < targetLines) revealPoemLine(poemLinesRevealed);
  }
}, { passive: true });

// ===== RESTART =====
function restartAll() {
  blownCount = 0; allBlown = false; candleScrollAccum = 0;
  buildCandles();
  document.getElementById('progress-fill').style.width = '0%';
  document.getElementById('candle-count').textContent = '0';
  document.getElementById('wish-message').classList.remove('visible');

  envelopeOpened = false; letterScrollAccum = 0; letterParasRevealed = 0;
  document.getElementById('envelope-scene').style.display = 'flex';
  document.getElementById('env-flap').classList.remove('open');
  document.getElementById('letter-paper').classList.remove('visible');
  document.getElementById('letter-body').innerHTML = '';
  const lhint = document.getElementById('letter-scroll-hint');
  if (lhint) lhint.style.opacity = '1';

  poemScrollAccum = 0; poemLinesRevealed = 0;
  document.querySelectorAll('.poem-line').forEach(l => {
    l.classList.remove('poem-line-visible');
    l.style.opacity = '0';
  });
  const phint = document.querySelector('.poem-scroll-hint');
  if (phint) phint.style.opacity = '1';

  goToPage(0);
  launchConfetti(100);
}

// ===== WINDOW RESIZE =====
window.addEventListener('resize', () => {
  confCanvas.width  = fwCanvas.width  = window.innerWidth;
  confCanvas.height = fwCanvas.height = window.innerHeight;
});

// ===== INIT =====
initPages();
buildCandles();
buildPoemStars();

// Pause reason-card animations until page is entered
document.querySelectorAll('.reason-card').forEach(c => { c.style.animationPlayState = 'paused'; });

// Poem lines start hidden — revealed by scroll
document.querySelectorAll('.poem-line').forEach(l => { l.style.opacity = '0'; });

// Hero confetti
setTimeout(() => launchConfetti(60), 800);

// ===== LOCAL AUDIO MUSIC PLAYER =====
const bgAudio = document.getElementById('bg-audio');
let musicPlaying = false, autoplayAttempted = false;

function attemptAutoplay() {
  if (autoplayAttempted) return;
  autoplayAttempted = true;
  bgAudio.volume = 0.65;
  bgAudio.play().then(() => setMusicUI(true)).catch(() => setMusicUI(false));
}

// Trigger music on FIRST SCROLL — this is a real user gesture so browsers allow it
document.getElementById('slide-2').addEventListener('wheel', attemptAutoplay, { once: true });
document.getElementById('slide-3').addEventListener('scroll', attemptAutoplay, { once: true });
document.getElementById('slide-5').addEventListener('wheel', attemptAutoplay, { once: true });
// Also on any click
document.addEventListener('click', () => attemptAutoplay(), { once: true });

function toggleMusic() {
  if (bgAudio.paused) {
    bgAudio.volume = 0.65;
    bgAudio.play();
    setMusicUI(true);
  } else {
    bgAudio.pause();
    setMusicUI(false);
  }
}

function setMusicUI(playing) {
  musicPlaying = playing;
  const bars  = document.getElementById('music-bars');
  const play  = document.getElementById('icon-play');
  const pause = document.getElementById('icon-pause');
  if (playing) {
    bars.classList.remove('paused');
    play.style.display  = 'none';
    pause.style.display = 'block';
  } else {
    bars.classList.add('paused');
    play.style.display  = 'block';
    pause.style.display = 'none';
  }
}

bgAudio.addEventListener('play',  () => setMusicUI(true));
bgAudio.addEventListener('pause', () => setMusicUI(false));
