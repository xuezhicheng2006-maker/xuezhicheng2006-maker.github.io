const sky = document.querySelector('.sky');
const stars = sky.querySelector('.stars');
const planet = sky.querySelector('.planet');
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const pointer = matchMedia('(hover: hover) and (pointer: fine)');

// Fixed positions keep the type and horizon clear on every visit.
const positions = [[10, 24], [20, 10], [62, 20], [80, 12], [95, 35],
  [6, 49], [84, 53], [29, 56], [72, 28]];
positions.forEach(([x, y], i) => {
  const star = document.createElement('i');
  star.style.left = x + '%';
  star.style.top = y + '%';
  star.style.animationDuration = (7 + i % 6) + 's';
  star.style.animationDelay = -i * 3 + 's';
  stars.append(star);
});

let visible = true;
let frame;
function fadeOnScroll() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = null;
    const progress = Math.min(1, Math.max(0, scrollY / sky.offsetHeight));
    sky.style.opacity = 1 - progress ** 2;
  });
}

function parallax(event) {
  const x = event.clientX / innerWidth - .5;
  const y = event.clientY / innerHeight - .5;
  stars.style.transform = `translate(${x * -5}px, ${y * -5}px)`;
  planet.style.transform = `translate(${x * -13}px, ${y * -10}px)`;
}

function syncMotion() {
  const active = visible && motion.matches && !document.hidden;
  sky.classList.toggle('paused', !active);
  if (active && pointer.matches) {
    window.addEventListener('pointermove', parallax);
  } else {
    window.removeEventListener('pointermove', parallax);
    stars.style.transform = planet.style.transform = '';
  }
  if (active) {
    window.addEventListener('scroll', fadeOnScroll, { passive: true });
    fadeOnScroll();
  } else {
    window.removeEventListener('scroll', fadeOnScroll);
    cancelAnimationFrame(frame);
    frame = null;
    sky.style.opacity = '';
  }
}

new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncMotion();
}).observe(sky);
document.addEventListener('visibilitychange', syncMotion);
motion.addEventListener('change', syncMotion);
pointer.addEventListener('change', syncMotion);
syncMotion();
