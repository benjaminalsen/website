// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const nav       = document.querySelector('.main-nav');

hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  nav.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
});

// Close menu when a nav link is clicked (mobile UX)
document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// Scroll-spy: highlight active nav link via IntersectionObserver
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.main-nav a[href^="#"]');

const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(l => l.classList.remove('active'));
    const active = document.querySelector(`.main-nav a[href="#${entry.target.id}"]`);
    if (active) active.classList.add('active');
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => spy.observe(s));

// Contact form — client-side success feedback
const form       = document.getElementById('contact-form');
const successMsg = document.getElementById('success-message');

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }
  form.hidden        = true;
  successMsg.hidden  = false;
});
