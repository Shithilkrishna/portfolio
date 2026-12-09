/* SHITHIL KRISHNA — INTERACTIONS */
const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const header = $('.header');
const progressBar = $('#progressBar');
const toTop = $('#toTop');
const navLinks = $$('.nav-link');
const navMenu = $('#navLinks');
const menuToggle = $('#menuToggle');

// Mobile navigation
menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
navLinks.forEach(link => link.addEventListener('click', () => {
  navMenu.classList.remove('open');
  menuToggle.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Theme switch with saved preference
const themeToggle = $('#themeToggle');
const savedTheme = localStorage.getItem('shithil-theme');
if (savedTheme === 'light') document.body.classList.add('light');
themeToggle.textContent = document.body.classList.contains('light') ? '☾' : '☼';
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const light = document.body.classList.contains('light');
  themeToggle.textContent = light ? '☾' : '☼';
  localStorage.setItem('shithil-theme', light ? 'light' : 'dark');
});

// Typewriter text
const typing = $('#typingText');
const phrases = ['Creative technology', 'Learning to code', 'Building ideas', 'Digital experiences'];
let phraseIndex = 0, letterIndex = 0, deleting = false;
function typeLoop() {
  const phrase = phrases[phraseIndex];
  typing.textContent = phrase.slice(0, letterIndex);
  if (!deleting && letterIndex < phrase.length) {
    letterIndex++; setTimeout(typeLoop, 85);
  } else if (!deleting) {
    deleting = true; setTimeout(typeLoop, 1450);
  } else if (letterIndex > 0) {
    letterIndex--; setTimeout(typeLoop, 38);
  } else {
    deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; setTimeout(typeLoop, 280);
  }
}
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) typeLoop();
else typing.textContent = phrases[0];

// Scroll-driven effects: progress, header, active section and back-to-top
let ticking = false;
function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progressBar.style.width = `${progress}%`;
  header.classList.toggle('scrolled', window.scrollY > 30);
  toTop.classList.toggle('visible', window.scrollY > 550);

  const sections = $$('main section[id]');
  let current = 'home';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 180) current = section.id;
  });
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { window.requestAnimationFrame(updateScrollUI); ticking = true; }
}, { passive: true });
updateScrollUI();
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Smooth reveal animations, with a graceful fallback
const revealItems = $$('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.13, rootMargin: '0px 0px -45px 0px' });
  revealItems.forEach(item => revealObserver.observe(item));
} else revealItems.forEach(item => item.classList.add('visible'));

// Subtle cursor glow on desktop
const aura = $('#cursorAura');
if (window.matchMedia('(pointer:fine)').matches) {
  window.addEventListener('pointermove', event => {
    aura.style.left = `${event.clientX}px`;
    aura.style.top = `${event.clientY}px`;
    aura.style.opacity = '.85';
  }, { passive: true });
  document.addEventListener('pointerleave', () => aura.style.opacity = '0');
}

// Gentle magnetic hover on primary call-to-action
if (window.matchMedia('(pointer:fine)').matches) {
  $$('.magnetic').forEach(button => {
    button.addEventListener('pointermove', event => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * .08;
      const y = (event.clientY - rect.top - rect.height / 2) * .12;
      button.style.transform = `translate(${x}px, ${y}px)`;
    });
    button.addEventListener('pointerleave', () => button.style.transform = '');
  });
}

// Footer year
$('#year').textContent = new Date().getFullYear();
