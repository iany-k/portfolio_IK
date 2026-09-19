// ---------- ano automático no rodapé ----------
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ---------- respeita quem prefere menos animação ----------
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- revelação suave ao rolar ----------
const revealEls = document.querySelectorAll('[data-reveal]');

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));
} else {
  // sem observer disponível ou usuário prefere menos movimento: mostra tudo direto
  revealEls.forEach(el => el.classList.add('is-visible'));
}

// ---------- link ativo no menu conforme a seção visível ----------
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('[data-nav]');

if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(section => navObserver.observe(section));
}

// ---------- brilho que segue o cursor ----------
const cursorGlow = document.querySelector('.cursor-glow');

if (cursorGlow && !prefersReducedMotion && matchMedia('(hover: hover)').matches) {
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.setProperty('--x', `${e.clientX}px`);
    cursorGlow.style.setProperty('--y', `${e.clientY}px`);
    cursorGlow.classList.add('is-active');
  });

  document.addEventListener('mouseleave', () => {
    cursorGlow.classList.remove('is-active');
  });
}

// ---------- hover magnético nos botões e links ----------
const magneticEls = document.querySelectorAll('[data-magnetic]');

if (!prefersReducedMotion && matchMedia('(hover: hover)').matches) {
  magneticEls.forEach(el => {
    const strength = 0.35;

    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * strength;
      const y = (e.clientY - rect.top - rect.height / 2) * strength;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0, 0)';
    });
  });
}
