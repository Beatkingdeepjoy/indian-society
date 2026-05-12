// Progress bar on scroll with smoother easing
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  const prog = document.getElementById('prog');
  if (prog) prog.style.width = pct + '%';
});

// Tab navigation (unchanged but kept for full functionality)
function showTab(id, btn) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  
  const views = document.querySelectorAll('.section-view');
  if (id === 'all') {
    views.forEach(v => v.style.display = 'block');
  } else {
    views.forEach(v => v.style.display = 'none');
    const target = document.getElementById(id);
    if (target) target.style.display = 'block';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Chapter toggle
function toggleCh(headElement) {
  const body = headElement.nextElementSibling;
  const toggle = headElement.querySelector('.ch-toggle');
  if (!body || !toggle) return;
  const isOpen = body.classList.contains('open');
  body.classList.toggle('open', !isOpen);
  toggle.classList.toggle('open', !isOpen);
}

// Search with glass-like highlighting
function doSearch(val) {
  const q = val.toLowerCase().trim();
  document.querySelectorAll('.section-view').forEach(v => v.style.display = 'block');
  
  if (!q) {
    document.querySelectorAll('.q-card').forEach(c => c.style.display = '');
    document.querySelectorAll('.ch-section').forEach(c => c.style.display = '');
    return;
  }
  
  document.querySelectorAll('.q-card').forEach(card => {
    const matches = card.textContent.toLowerCase().includes(q);
    card.style.display = matches ? '' : 'none';
    if (matches) {
      card.style.transform = 'scale(1.01)';
      setTimeout(() => { if(card.style.transform) card.style.transform = ''; }, 500);
    }
  });
  
  document.querySelectorAll('.ch-section').forEach(section => {
    const matches = section.textContent.toLowerCase().includes(q);
    section.style.display = matches ? '' : 'none';
    if (matches) {
      const body = section.querySelector('.ch-body');
      const toggle = section.querySelector('.ch-toggle');
      if (body && !body.classList.contains('open')) {
        body.classList.add('open');
        if (toggle) toggle.classList.add('open');
      }
      section.style.boxShadow = '0 0 0 2px var(--saffron)';
      setTimeout(() => { section.style.boxShadow = ''; }, 800);
    }
  });
}

// SCROLL REVEAL ANIMATION (glass fade-up for cards)
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -20px 0px' };
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      entry.target.style.filter = 'blur(0px)';
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add reveal effect to all question cards and chapter sections
document.addEventListener('DOMContentLoaded', () => {
  // Show all sections by default (All view)
  document.querySelectorAll('.section-view').forEach(v => v.style.display = 'block');
  
  // Prepare cards for reveal animation
  const cards = document.querySelectorAll('.q-card, .ch-section');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(25px)';
    card.style.filter = 'blur(2px)';
    card.style.transition = 'opacity 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.6s ease, filter 0.4s ease';
    revealObserver.observe(card);
  });
  
  // Additional glass effect: dynamic gradient border on hover for cards (CSS already does but we add a mouse move effect)
  const glassCards = document.querySelectorAll('.q-card');
  glassCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
    });
  });
});

// Optional: dynamic header opacity on scroll
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.style.background = 'rgba(13, 27, 42, 0.9)';
    header.style.backdropFilter = 'blur(20px)';
  } else {
    header.style.background = 'rgba(13, 27, 42, 0.75)';
  }
});