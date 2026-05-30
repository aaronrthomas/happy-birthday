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
  { cls: '', text: 'On this beautiful day the world gets to celebrate you, I want you to know just how extraordinary you are — not just to me, but to everyone whose life you\'ve touched with your warmth, your laughter, and your beautiful soul.' },
  { cls: '', text: 'You have this rare magic about you. The way you smile can turn the most ordinary moment into something unforgettable. The way you care for people, so deeply and so genuinely, is something I\'ve never seen in anyone else.' },
  { cls: '', text: 'Today, I hope you feel every bit as loved and cherished as you make everyone around you feel every single day. You deserve nothing less than the world.' },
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

  // Set slide 0 active
  document.getElementById('slide-0').classList.add('active');
  updateNavButtons();
}

function changePage(dir) {
  goToPage(currentPage + dir);
}

function goToPage(target) {
  if (isTransitioning) return;
  if (target < 0 || target >= TOTAL_PAGES) return;
  if (target === currentPage) return;

  isTransitioning = true;
  const fromSlide = document.getElementById(`slide-${currentPage}`);
  const toSlide   = document.getElementById(`slide-${target}`);
  const dir = target > currentPage ? 1 : -1;

  // Exit current
  fromSlide.classList.remove('active');
  fromSlide.classList.add(dir > 0 ? 'exit-left' : 'exit-right');

  // Prepare incoming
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
  if (page === 4) animateReasonCards();
  if (page === 5) animatePoemLines();
  if (page === 6) { launchConfetti(100); triggerFireworks(); }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') changePage(1);
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   changePage(-1);
});

// Touch/swipe
let touchStartX = 0;
document.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
document.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) changePage(dx < 0 ? 1 : -1);
}, { passive: true });

// ===== CONFETTI ENGINE =====
const confCanvas = document.getElementById('confetti-canvas');
const confCtx = confCanvas.getContext('2d');
confCanvas.width = window.innerWidth;
confCanvas.height = window.innerHeight;

const CONF_COLORS = ['#c4a8e8','#9b72cf','#a8e6c4','#5cbf8a','#f5c4d8','#e87fa8','#ffd5b8','#d4b8f8','#b8f0d8'];
let confPieces = [];
let confActive = false;
let confTimer;

class ConfPiece {
  constructor(initial = false) {
    this.x = Math.random() * confCanvas.width;
    this.y = initial ? Math.random() * -confCanvas.height : -20;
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

let fireworksActive = false;
let fwParticles = [];
let fwTimer;

class FwParticle {
  constructor(x, y, color) {
    this.x = x; this.y = y;
    this.color = color;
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
    fwCtx.save();
    fwCtx.globalAlpha = Math.max(0, this.life);
    fwCtx.fillStyle = this.color;
    fwCtx.beginPath();
    fwCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    fwCtx.fill();
    fwCtx.restore();
  }
}

function spawnFirework() {
  const x = Math.random() * fwCanvas.width;
  const y = Math.random() * fwCanvas.height * 0.65;
  const hue = Math.random() * 360;
  const color = `hsl(${hue},90%,70%)`;
  for (let i = 0; i < 80; i++) fwParticles.push(new FwParticle(x, y, color));

  // Sound burst
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.frequency.setValueAtTime(200 + Math.random() * 400, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(50, ac.currentTime + 0.3);
    gain.gain.setValueAtTime(0.15, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.4);
    osc.connect(gain); gain.connect(ac.destination);
    osc.start(); osc.stop(ac.currentTime + 0.4);
  } catch(e) {}
}

let fwInterval;
function triggerFireworks() {
  fireworksActive = true;
  clearInterval(fwInterval);
  let count = 0;
  spawnFirework();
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
  document.querySelectorAll('.polaroid').forEach((p, i) => {
    p.style.animationPlayState = 'running';
    p.style.opacity = '1';
  });
}

// Lightbox
function openLightbox(idx) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  img.src = PHOTOS[idx].src;
  cap.textContent = PHOTOS[idx].caption;
  lb.classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

// ===== 20 CANDLES =====
function buildCandles() {
  const row = document.getElementById('candles-row');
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
    candle.addEventListener('click', () => blowCandle(i));
    row.appendChild(candle);
  }
}

let blownCount = 0;
let allBlown = false;

function blowCandle(id) {
  const flame = document.getElementById(`flame-${id}`);
  if (!flame || flame.classList.contains('extinguished')) return;

  flame.classList.add('extinguished');
  blownCount++;

  // Spark burst
  const rect = flame.getBoundingClientRect();
  spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2);

  // Play puff sound
  playPuff();

  // Update progress
  const fill = document.getElementById('progress-fill');
  const countEl = document.getElementById('candle-count');
  fill.style.width = `${(blownCount / TOTAL_CANDLES) * 100}%`;
  countEl.textContent = blownCount;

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
    const src = ac.createBufferSource();
    const gain = ac.createGain();
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = 800;
    src.buffer = buf;
    gain.gain.setValueAtTime(0.3, ac.currentTime);
    src.connect(filter); filter.connect(gain); gain.connect(ac.destination);
    src.start();
  } catch(e) {}
}

function playWishChime() {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523,659,784,1047,1319];
    notes.forEach((freq, i) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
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

// ===== ENVELOPE / LETTER =====
let envelopeOpened = false;

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;

  const flap = document.getElementById('env-flap');
  flap.classList.add('open');

  setTimeout(() => {
    document.getElementById('envelope-scene').style.display = 'none';
    const paper = document.getElementById('letter-paper');
    paper.classList.add('visible');
    typewriteLetter();
    launchConfetti(60);
    playOpenChime();
  }, 600);
}

function typewriteLetter() {
  const container = document.getElementById('letter-body');
  container.innerHTML = '<div class="letter-body-content" id="letter-body-content"></div>';
  const body = document.getElementById('letter-body-content');

  let pIdx = 0;
  let charIdx = 0;
  let currentEl = null;
  let cursor = null;

  function type() {
    if (pIdx >= LETTER_PARAGRAPHS.length) {
      if (cursor) cursor.remove();
      return;
    }

    const para = LETTER_PARAGRAPHS[pIdx];

    if (charIdx === 0) {
      currentEl = document.createElement('p');
      if (para.cls) currentEl.className = para.cls;
      body.appendChild(currentEl);

      if (cursor) cursor.remove();
      cursor = document.createElement('span');
      cursor.className = 'typewriter-cursor';
      currentEl.appendChild(cursor);
    }

    if (charIdx < para.text.length) {
      currentEl.insertBefore(document.createTextNode(para.text[charIdx]), cursor);
      charIdx++;
      const speed = para.text[charIdx - 1] === ',' || para.text[charIdx - 1] === '.' ? 80 : 28;
      setTimeout(type, speed);
    } else {
      charIdx = 0;
      pIdx++;
      setTimeout(type, 250);
    }
  }

  type();
}

function playOpenChime() {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    [440, 550, 660].forEach((freq, i) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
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

// ===== POEM STARS =====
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

function animatePoemLines() {
  const lines = document.querySelectorAll('.poem-line');
  lines.forEach((line, i) => {
    line.style.animationDelay = `${i * 0.15}s`;
    line.style.animationPlayState = 'running';
  });
}

// ===== RESTART =====
function restartAll() {
  // Reset candles
  blownCount = 0;
  allBlown = false;
  document.getElementById('candles-row').innerHTML = '';
  buildCandles();
  document.getElementById('progress-fill').style.width = '0%';
  document.getElementById('candle-count').textContent = '0';
  document.getElementById('wish-message').classList.remove('visible');

  // Reset envelope
  envelopeOpened = false;
  document.getElementById('envelope-scene').style.display = 'flex';
  document.getElementById('env-flap').classList.remove('open');
  document.getElementById('letter-paper').classList.remove('visible');
  document.getElementById('letter-body').innerHTML = '';

  // Go home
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

// Kick off hero confetti
setTimeout(() => launchConfetti(60), 800);

// Pause reason-card animations until we enter that page
document.querySelectorAll('.reason-card').forEach(c => {
  c.style.animationPlayState = 'paused';
});

// Pause poem lines too
document.querySelectorAll('.poem-line').forEach(l => {
  l.style.animationPlayState = 'paused';
});

// ===== LOCAL AUDIO MUSIC PLAYER =====
// "You Are The Reason" by Calum Scott
const bgAudio = document.getElementById('bg-audio');
let musicPlaying = false;

// Try to auto-play on first user interaction with the page
let autoplayAttempted = false;
function attemptAutoplay() {
  if (autoplayAttempted) return;
  autoplayAttempted = true;
  bgAudio.volume = 0.65;
  bgAudio.play().then(() => {
    setMusicUI(true);
  }).catch(() => {
    // Autoplay blocked — user must press play button
    setMusicUI(false);
  });
}

// Hook into the first interaction anywhere on the page
document.addEventListener('click',     () => attemptAutoplay(), { once: true });
document.addEventListener('keydown',   () => attemptAutoplay(), { once: true });
document.addEventListener('touchstart',() => attemptAutoplay(), { once: true, passive: true });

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

// Keep UI in sync if the audio ends (though loop is set, this is a safety net)
bgAudio.addEventListener('play',  () => setMusicUI(true));
bgAudio.addEventListener('pause', () => setMusicUI(false));

