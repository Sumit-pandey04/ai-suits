// Basic interactivity: nav toggle, year update, FAQ toggles, swiper init, simple form demo
document.addEventListener('DOMContentLoaded', function () {
  // Year (set if elements exist)
  const y = new Date().getFullYear();
  const years = ['year', 'year2', 'year3'];
  years.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = y;
  });

  // Unified Nav toggle
  const toggleIds = ['navToggle', 'navToggle2', 'navToggle3'];
  function toggleNav() {
    // prefer .nav, fallback to #mainNav
    const nav = document.querySelector('.nav') || document.getElementById('mainNav');
    if (!nav) return; // nothing to toggle
    nav.classList.toggle('open');
    // toggle overlay if present
    const overlay = document.getElementById('menuOverlay');
    if (overlay) overlay.classList.toggle('active');

    // reflect state on known toggle buttons (if present)
    toggleIds.forEach(id => {
      const b = document.getElementById(id);
      if (b) b.classList.toggle('open');
    });
  }

  function bindToggle(id) {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', toggleNav);
  }
  toggleIds.forEach(bindToggle);

  // Also bind any element with class .nav-toggle for broader compatibility
  document.querySelectorAll('.nav-toggle').forEach(b => b.addEventListener('click', toggleNav));

  // Close nav when overlay is clicked (mobile)
  const overlayEl = document.getElementById('menuOverlay');
  if (overlayEl) overlayEl.addEventListener('click', () => {
    const nav = document.querySelector('.nav') || document.getElementById('mainNav');
    if (nav && nav.classList.contains('open')) nav.classList.remove('open');
    toggleIds.forEach(id => { const b = document.getElementById(id); if (b) b.classList.remove('open'); });
    overlayEl.classList.remove('active');
  });

  // Close mobile menu when a nav link is clicked (improves UX)
  document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => {
    const nav = document.querySelector('.nav') || document.getElementById('mainNav');
    if (nav && nav.classList.contains('open')) nav.classList.remove('open');
    toggleIds.forEach(id => { const b = document.getElementById(id); if (b) b.classList.remove('open'); });
    const ov = document.getElementById('menuOverlay'); if (ov) ov.classList.remove('active');
  }));

  // FAQ (accordion)
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      if (!panel) return;
      const isOpen = panel.style.display === 'block';
      // close others but leave this one to be toggled
      document.querySelectorAll('.faq-a').forEach(a => { if (a !== panel) a.style.display = 'none'; });
      panel.style.display = isOpen ? 'none' : 'block';
    });
  });

  // Swiper init (testimonials) - safe guard if Swiper not available
  try {
    /* global Swiper */
    if (typeof Swiper === 'function') {
      /* eslint-disable no-unused-vars */
      const swiper = new Swiper('.mySwiper', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 20,
        autoplay: { delay: 3500 },
      });
      /* eslint-enable no-unused-vars */
    }
  } catch (e) { /* ignore if swiper unavailable */ }

  // Contact form demo
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Demo: form submitted. Connect an actual backend or service (Formspree, Netlify) for production.');
      contactForm.reset();
    });
  }
});
