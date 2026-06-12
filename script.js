const state = {
  date: null,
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
  el.querySelector('.btn-option') && el.querySelector('.btn-option')  // trigger re-animation
}

function nextStep(step) {
  goToStep(step);

  if (step === 5) {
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
    `Oi! Nosso date tá confirmado!!! 🥰` +
    `\n📅 *Data:* ${dateStr}` +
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
  state.food = null;
  state.place = null;
  document.getElementById('datePicker').value = '';
  goToStep(1);
  noAttempts = 0;
  const noBtn = document.getElementById('btnNo');
  noBtn.classList.remove('evading');
  noBtn.style.position = '';
  noBtn.style.left = '';
  noBtn.style.top = '';
  noBtn.style.bottom = '';
  noBtn.style.right = '';
  noBtn.textContent = 'Não';
}

// --- No button evasion ---
let noAttempts = 0;
let lastEvade = 0;

function evadeNoButton(e) {
  const now = Date.now();
  if (now - lastEvade < 150) return;
  lastEvade = now;

  const btn = document.getElementById('btnNo');
  noAttempts++;

  btn.classList.add('evading');

  const pad = 12;
  const defaultW = 100;
  const defaultH = 48;
  let bW = btn.offsetWidth || defaultW;
  let bH = btn.offsetHeight || defaultH;
  if (bW < 20) bW = defaultW;
  if (bH < 20) bH = defaultH;

  const maxX = window.innerWidth - bW - pad;
  const maxY = window.innerHeight - bH - pad;

  const x = Math.max(pad, Math.round(Math.random() * Math.max(maxX, pad)));
  const y = Math.max(pad, Math.round(Math.random() * Math.max(maxY, pad)));

  btn.style.position = 'fixed';
  btn.style.left = x + 'px';
  btn.style.top = y + 'px';

  const msgs = [
    '😂 Quase!', '😏 Tenta de novo', '🙈 Não vai rolar',
    '🤭 Hihi', '😘 Só aceita!', '💪 Vai ter que ser sim!', '😜 Desistiu?',
  ];
  if (noAttempts % 3 === 0) {
    btn.textContent = msgs[Math.floor(Math.random() * msgs.length)];
  }

  const cx = e.clientX || (e.touches && e.touches[0].clientX) || 0;
  const cy = e.clientY || (e.touches && e.touches[0].clientY) || 0;
  burstParticles(cx, cy);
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
      // Fallback inline data
      renderOptions('foodOptions', ['Pizza 🍕', 'Hambúrguer 🍔', 'Massas 🍝', 'Brasileira 🥩', 'Pastel 🥟']);
      renderOptions('placeOptions', ['Parque 🌳', 'Restaurante 🍽️', 'Cinema 🎬', 'Shopping 🛍️', 'Piquenique 🧺']);
    });

  // No button events
  const noBtn = document.getElementById('btnNo');
  noBtn.addEventListener('mouseover', evadeNoButton);
  noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    evadeNoButton(e);
  });
  noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    evadeNoButton(e);
  });

  // Date picker
  document.getElementById('datePicker').addEventListener('change', function() {
    if (this.value) {
      state.date = this.value;
      const rect = this.getBoundingClientRect();
      burstParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  });
});
