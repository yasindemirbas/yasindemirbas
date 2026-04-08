const slides = document.querySelectorAll('.slide');
const total = slides.length;
let current = 0, animating = false;

const dotsEl = document.getElementById('navDots');
slides.forEach((_,i) => {
  const d = document.createElement('button');
  d.className = 'dot' + (i===0?' active':'');
  d.addEventListener('click', () => goTo(i));
  dotsEl.appendChild(d);
});

function updateUI() {
  document.getElementById('slideCounter').textContent = String(current+1).padStart(2,'0') + ' / ' + String(total).padStart(2,'0');
  document.getElementById('progress').style.width = ((current+1)/total*100)+'%';
  document.querySelectorAll('.dot').forEach((d,i) => d.classList.toggle('active', i===current));
  document.getElementById('btnPrev').disabled = current===0;
  const nb = document.getElementById('btnNext');
  nb.disabled = current===total-1;
  nb.textContent = current===total-1 ? '— END —' : 'NEXT →';
}

function goTo(idx) {
  if (animating||idx===current||idx<0||idx>=total) return;
  animating = true;
  slides[current].classList.add('exit');
  slides[current].classList.remove('active');
  current = idx;
  setTimeout(() => {
    document.querySelectorAll('.slide.exit').forEach(s => s.classList.remove('exit'));
    slides[current].classList.add('active');
    updateUI();
    setTimeout(() => animating=false, 560);
  }, 280);
}

function next() { goTo(current+1); }
function prev() { goTo(current-1); }

document.addEventListener('keydown', e => {
  if (e.key==='ArrowRight'||e.key==='ArrowDown') next();
  if (e.key==='ArrowLeft'||e.key==='ArrowUp') prev();
});

let tx = 0;
document.addEventListener('touchstart', e => tx=e.touches[0].clientX);
document.addEventListener('touchend', e => { const dx=tx-e.changedTouches[0].clientX; if(Math.abs(dx)>50) dx>0?next():prev(); });

function toggleCase(id) {
  const item = document.getElementById(id);
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.case-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// Ensure the first slide is active on load
document.addEventListener('DOMContentLoaded', () => {
    slides[0].classList.add('active');
    updateUI();
});
