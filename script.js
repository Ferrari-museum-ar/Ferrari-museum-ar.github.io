// Animación de aparición de secciones al hacer scroll
const sections = document.querySelectorAll('section');

function revealSections() {
  const trigger = window.innerHeight * 0.85;
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < trigger) sec.classList.add('visible');
  });
}

window.addEventListener('scroll', revealSections);
window.addEventListener('load', revealSections);

// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Header dinámico
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 70) {
    header.style.background = 'rgba(0,0,0,0.85)';
    header.style.backdropFilter = 'blur(4px)';
  } else {
    header.style.background = '#000';
    header.style.backdropFilter = 'none';
  }
});

// Menú hamburguesa móvil
const toggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');

toggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  toggle.classList.toggle('open');
});

console.log('script.js actualizado cargado correctamente');
