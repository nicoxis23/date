const state = {
  date: null,
  time: null,
  food: null,
  place: null,
};

let data = null;

// --- Floating hearts ---
function createHearts() {
  const container = document.getElementById('heartsBg');
  const emojis = ['💕', '💖', '❤️', '🌸', '✨', '💗'];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement('div');
    el.className = 'heart-float';
    el.textContent = emojis[i % emojis.length];
    el.style.left = Math.random() * 100 + '%';
    el.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    el.style.animationDuration = (5 + Math.random() * 4) + 's';
    el.style.animationDelay = (Math.random() * 6) + 's';
    container.appendChild(el);
  }
}

// --- Particles ---
function burstParticles(x, y) {
  const container = document.getElementById('particles');
  const colors = ['#e91e63', '#f48fb1', '#fff', '#fce4ec', '#ff80ab'];
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const angle = Math.random() * Math.PI * 2;
    const dist = 50 + Math.random() * 90;
    p.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    p.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    const size = 3 + Math.random() * 5;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.animationDuration = (0.5 + Math.random() * 0.5) + 's';
    container.appendChild(p);
    setTimeout(() => p.remove(), 1500);
  }
}

// --- Confetti ---
function launchConfetti() {
  const container = document.getElementById('confetti');
  const colors = ['#e91e63', '#c2185b', '#f48fb1', '#ff80ab', '#fce4ec', '#ff4081', '#25D366'];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('div');
    c.className = 'confetti-piece';
    c.style.left = Math.random() * 100 + '%';
    c.style.background = colors[Math.floor(Math.random() * colors.length)];
    const size = 5 + Math.random() * 8;
    c.style.width = size + 'px';
    c.style.height = size + 'px';
    c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    c.style.setProperty('--dur', (1.5 + Math.random() * 2.5) + 's');
    c.style.animationDelay = (Math.random() * 1.5) + 's';
    container.appendChild(c);
    setTimeout(() => c.remove(), 5000);
  }
}

// --- Step navigation ---
function goToStep(step) {
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('step' + step);
  if (el) el.classList.add('active');
}

function nextStep(step) {
  goToStep(step);

  if (step === 6) {
    renderSummary();
    launchConfetti();
  }
}

// --- Render options ---
function renderOptions(containerId, items) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  items.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'btn btn-option';
    btn.textContent = item;
    btn.addEventListener('click', () => {
      container.querySelectorAll('.btn-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      const key = containerId.replace('Options', '');
      state[key.toLowerCase()] = item;
      const rect = btn.getBoundingClientRect();
      burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
    });
    container.appendChild(btn);
  });
}

// --- Summary ---
function renderSummary() {
  const dateStr = state.date
    ? new Date(state.date + 'T12:00:00').toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      })
    : '—';

  document.getElementById('summaryDate').textContent = dateStr;
  document.getElementById('summaryTime').textContent = state.time || '—';
  document.getElementById('summaryFood').textContent = state.food || '—';
  document.getElementById('summaryPlace').textContent = state.place || '—';

  document.getElementById('whatsappCheck').checked = false;
}

// --- WhatsApp ---
function sendWhatsApp() {
  const dateStr = state.date
    ? new Date(state.date + 'T12:00:00').toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      })
    : 'a combinar';

  const text =
    `Nicolas, aceitei o date! 🥰` +
    `\n📅 *Data:* ${dateStr}` +
    `\n⏰ *Horário:* ${state.time || 'a combinar'}` +
    `\n🍽️ *Comida:* ${state.food || 'a decidir'}` +
    `\n📍 *Lugar:* ${state.place || 'a decidir'}` +
    `\n\nTe vejo lá! 💕`;

  const url = 'https://wa.me/?text=' + encodeURIComponent(text);
  window.location.href = url;
}

document.getElementById('whatsappCheck').addEventListener('change', function() {
  if (this.checked) {
    sendWhatsApp();
    setTimeout(() => { this.checked = false; }, 500);
  }
});

// --- Reset ---
function resetAll() {
  state.date = null;
  state.time = null;
  state.food = null;
  state.place = null;
  document.getElementById('datePicker').value = '';
  document.getElementById('timePicker').value = '';
  goToStep(1);
  resetNoButton();
}

// --- No button evasion (mobile-first, playful) ---
let noAttempts = 0;
let lastEvade = 0;
let isEvading = false;
let currentX = 0;
let currentY = 0;
let targetX = 0;
let targetY = 0;
let animationFrameId = null;

const isTouchDevice = 'ontouchstart' in window;
const EVADE_DISTANCE = isTouchDevice ? 80 : 200;
const EVADE_COOLDOWN = 120;
const MAX_X_OFFSET = isTouchDevice ? 100 : 280;
const MAX_Y_OFFSET = isTouchDevice ? 70 : 200;
const MIN_EVADE_DIST = isTouchDevice ? 15 : 30;

const teaseMessages = [
  '😂 Quase!', '😏 Tenta de novo', '🙈 Não vai rolar',
  '🤭 Hihi', '😘 Só aceita!', '💪 Vai ter que ser sim!', '😜 Desistiu?',
  '🙃 Vem cá', '🫣 Tímida?', '💕 Clica no Sim!'
];

function getBtnCenter(btn) {
  const rect = btn.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2
  };
}

function calculateEvadeVector(btnCenter, pointerX, pointerY) {
  const dx = btnCenter.x - pointerX;
  const dy = btnCenter.y - pointerY;
  const dist = Math.hypot(dx, dy) || 1;
  if (dist < MIN_EVADE_DIST) return { x: 0, y: 0 };
  const force = Math.min(EVADE_DISTANCE / dist, 1.2);
  return {
    x: (dx / dist) * EVADE_DISTANCE * force,
    y: (dy / dist) * EVADE_DISTANCE * force
  };
}

function clampOffset(val, max) {
  return Math.max(-max, Math.min(max, val));
}

function applyTransform(btn, x, y, rotate = 0, scale = 1) {
  btn.style.transform = `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${scale})`;
}

function animateEvade(btn) {
  const dx = targetX - currentX;
  const dy = targetY - currentY;
  const dist = Math.hypot(dx, dy);
  
  if (dist < 0.5) {
    currentX = targetX;
    currentY = targetY;
    applyTransform(btn, currentX, currentY);
    animationFrameId = null;
    return;
  }
  
  currentX += dx * 0.3;
  currentY += dy * 0.3;
  applyTransform(btn, currentX, currentY);
  animationFrameId = requestAnimationFrame(() => animateEvade(btn));
}

function evadeNoButton(e) {
  const now = Date.now();
  if (now - lastEvade < EVADE_COOLDOWN) return;
  lastEvade = now;

  const btn = document.getElementById('btnNo');
  noAttempts++;

  if (!isEvading) {
    isEvading = true;
    btn.classList.add('evading');
    currentX = 0;
    currentY = 0;
    targetX = 0;
    targetY = 0;
  }

  const pointerX = e.clientX || (e.touches && e.touches[0].clientX) || window.innerWidth / 2;
  const pointerY = e.clientY || (e.touches && e.touches[0].clientY) || window.innerHeight / 2;
  
  const btnCenter = getBtnCenter(btn);
  const vector = calculateEvadeVector(btnCenter, pointerX, pointerY);
  
  targetX = clampOffset(currentX + vector.x, MAX_X_OFFSET);
  targetY = clampOffset(currentY + vector.y, MAX_Y_OFFSET);

  if (!animationFrameId) {
    animationFrameId = requestAnimationFrame(() => animateEvade(btn));
  }

  if (noAttempts % 3 === 0) {
    btn.textContent = teaseMessages[Math.floor(Math.random() * teaseMessages.length)];
    btn.classList.add('teasing');
    setTimeout(() => btn.classList.remove('teasing'), 500);
  }

  burstParticles(pointerX, pointerY);
}

function resetNoButton() {
  const btn = document.getElementById('btnNo');
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
  isEvading = false;
  currentX = 0;
  currentY = 0;
  targetX = 0;
  targetY = 0;
  noAttempts = 0;
  lastEvade = 0;
  btn.classList.remove('evading', 'teasing');
  btn.style.transform = '';
  btn.textContent = 'Não';
}

document.addEventListener('DOMContentLoaded', () => {
  createHearts();

  // Fetch data.json
  fetch('data.json')
    .then(res => res.json())
    .then(json => {
      data = json;
      renderOptions('foodOptions', data.foods);
      renderOptions('placeOptions', data.places);
    })
    .catch(() => {
      renderOptions('foodOptions', ['Pizza 🍕', 'Hambúrguer 🍔', 'Massas 🍝', 'Brasileira 🥩', 'Pastel 🥟']);
      renderOptions('placeOptions', ['Parque 🌳', 'Restaurante 🍽️', 'Cinema 🎬', 'Shopping 🛍️', 'Piquenique 🧺']);
    });

  // No button events
  const noBtn = document.getElementById('btnNo');

  if (isTouchDevice) {
    noBtn.addEventListener('touchstart', (e) => {
      e.preventDefault();
      evadeNoButton(e);
    }, { passive: false });
  } else {
    noBtn.addEventListener('mouseenter', (e) => {
      evadeNoButton(e);
    });
    noBtn.addEventListener('click', (e) => {
      e.preventDefault();
      evadeNoButton(e);
    });
  }

  // Date picker
  const datePicker = document.getElementById('datePicker');
  const datePlaceholder = document.getElementById('datePlaceholder');

  function updateDatePlaceholder() {
    datePlaceholder.classList.toggle('hidden', !!datePicker.value);
  }

  datePicker.addEventListener('focus', () => datePlaceholder.classList.add('hidden'));
  datePicker.addEventListener('blur', updateDatePlaceholder);
  datePicker.addEventListener('change', function() {
    updateDatePlaceholder();
    if (this.value) {
      state.date = this.value;
      const rect = this.getBoundingClientRect();
      burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  });

  // Time picker
  const timePicker = document.getElementById('timePicker');
  const timePlaceholder = document.getElementById('timePlaceholder');

  function updateTimePlaceholder() {
    timePlaceholder.classList.toggle('hidden', !!timePicker.value);
  }

  timePicker.addEventListener('focus', () => timePlaceholder.classList.add('hidden'));
  timePicker.addEventListener('blur', updateTimePlaceholder);
  timePicker.addEventListener('change', function() {
    updateTimePlaceholder();
    if (this.value) {
      state.time = this.value;
      const rect = this.getBoundingClientRect();
      burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  });
});
