const S = 'fill="none" stroke="currentColor" style="stroke:var(--c)" stroke-width="3"';
// label, main colour, strip colour, icon
const buttons = [
  ['Upload','#fb4339','#d72b33','<path d="M8 24a7 7 0 0 1-1-14 9 9 0 0 1 17-1 7.5 7.5 0 0 1 1 15z"/><path d="M16 12l-6 7h4v9h4v-9h4z" fill="#fff" style="fill:#fff"/>'],
  ['Post now','#22a0fc','#1282e0','<path d="M5 3l24 13L5 29l4-11 11-2-11-2z"/>'],
  ['Home','#47a9a8','#2b8da4','<path d="M16 3L2 15l3 3 11-9 11 9 3-3z"/><path d="M7 18l9-7 9 7v11h-6v-8h-6v8H7z"/>'],
  ['Call now','#9759d6','#7a45c4','<path d="M8 3l5 1 2 7-4 3c2 4 4 6 8 8l3-4 7 3v5c-1 3-4 4-7 3C12 26 5 18 3 8c0-3 2-5 5-5z"/>'],
  ['Support','#ffad05','#ff930f','<path d="M16 28C7 22 3 17 3 11c0-7 9-10 13-3 4-7 13-4 13 3 0 6-4 11-13 17z"/>'],
  ['Register','#239d58','#178547','<path d="M3 3h26v26H3z"/><path d="M8 16l6 6 11-12" fill="none" stroke="#fff" stroke-width="4"/>'],
  ['Visit here','#ee3994','#d32580',`<path d="M5 6l10 10L5 26M16 6l10 10-10 10" ${S}/>`],
  ['Add now','#2471af','#155c9c','<path d="M4 7l19 10-8 2 5 8-4 3-5-9-6 6z"/><path d="M22 2h4v5h5v4h-5v5h-4v-5h-5V7h5z"/>']
];

const grid = document.getElementById('grid');
const status = document.getElementById('status');

buttons.forEach(([label, color, dark, icon]) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn';
  btn.style.setProperty('--c', color);
  btn.style.setProperty('--d', dark);
  btn.setAttribute('aria-pressed', 'false');
  btn.innerHTML = `<span class="shadow"></span><span class="face">
    <span class="cap"><svg viewBox="0 0 32 32" aria-hidden="true">${icon}</svg></span>
    <span class="label">${label.toUpperCase()}</span></span>`;

  btn.addEventListener('click', e => {
    // Only one button stays active; clicking it again turns it off
    const turnOn = btn.getAttribute('aria-pressed') === 'false';
    grid.querySelectorAll('.btn').forEach(b => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', String(turnOn));
    status.textContent = turnOn ? `${label} is active` : '';

    const face = btn.querySelector('.face');
    const box = face.getBoundingClientRect();
    const size = box.width * 2;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    // Keyboard clicks have no pointer position, so start from the centre
    const x = e.detail ? e.clientX - box.left : box.width / 2;
    const y = e.detail ? e.clientY - box.top : box.height / 2;
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px;z-index:2`;
    face.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
    setTimeout(() => ripple.remove(), 700);

    btn.classList.remove('pop');
    void btn.offsetWidth; // restart the icon animation
    btn.classList.add('pop');
  });
  btn.addEventListener('mouseleave', () => btn.classList.remove('pop'));
  grid.appendChild(btn);
});
