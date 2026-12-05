const header = document.getElementById('siteHeader');
const progressBar = document.getElementById('scrollProgress');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navAnchors = Array.from(document.querySelectorAll('.nav-links a'));
const sections = navAnchors
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

// Mobile navigation drawer
function closeMenu() {
  if (!navLinks || !menuToggle) return;
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navAnchors.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

document.addEventListener('click', (event) => {
  if (!navLinks?.classList.contains('open')) return;
  if (!header?.contains(event.target)) {
    closeMenu();
  }
});

// Scroll progress bar, header state, and active nav link
function updateScrollUI() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }

  header?.classList.toggle('scrolled', scrollTop > 12);

  const offset = scrollTop + 140;
  let currentId = sections[0]?.id || 'home';
  for (const section of sections) {
    if (section.offsetTop <= offset) {
      currentId = section.id;
    }
  }

  navAnchors.forEach((anchor) => {
    const matches = anchor.getAttribute('href') === `#${currentId}`;
    anchor.classList.toggle('active', matches);
  });
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
window.addEventListener('load', updateScrollUI);

// Scroll reveal animations
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('visible'));
}

// Skills category filter
const filterButtons = document.querySelectorAll('.filter-btn');
const skillCards = document.querySelectorAll('#skillsGrid .skill-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });

    skillCards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !show);
      if (show) {
        card.classList.add('visible');
      }
    });
  });
});

// Copy email button
const copyBtn = document.getElementById('copyEmailBtn');
const copyText = document.getElementById('copyEmailText');

copyBtn?.addEventListener('click', async () => {
  const email = copyBtn.dataset.email || 'abulllhussain67@gmail.com';
  try {
    await navigator.clipboard.writeText(email);
    if (copyText) {
      copyText.textContent = 'Email copied to clipboard!';
      setTimeout(() => {
        copyText.textContent = 'Copy email address';
      }, 2400);
    }
  } catch {
    window.location.href = `mailto:${email}`;
  }
});
