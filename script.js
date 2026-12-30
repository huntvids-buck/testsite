/* ==========================================================================
   Taylor Avenue — Official Website Scripts
   - Real show highlights list (East Coast / Massachusetts)
   - Sticky header, mobile navigation drawer, newsletter & scroll reveal
   ========================================================================== */

const SHOW_HIGHLIGHTS = [
  {
    date: 'SEP 2026',
    city: 'Dorchester, Boston, MA',
    venue: 'UMass Boston Live Show',
    note: 'Nighttime college set • Photos on @_taylorave',
    link: 'https://www.instagram.com/p/DdPzMgGjUgD/',
    cta: 'View Photos'
  },
  {
    date: 'APR 2026',
    city: 'Hempstead, NY',
    venue: 'Hofstra University',
    note: 'Live set featuring "You Make Me a Fool"',
    link: 'https://www.youtube.com/shorts/3ac6mQPaPLQ',
    cta: 'Watch Clip'
  },
  {
    date: 'OCT 2025',
    city: 'Cedarville, Plymouth, MA',
    venue: 'Halloween Live Set',
    note: 'Hometown South Shore gig',
    link: 'https://www.instagram.com/p/DQVbRLWDS6t/',
    cta: 'View Photos'
  },
  {
    date: 'OCT 2025',
    city: 'SoundCheck Studios',
    venue: 'Hendrix Warmup Session',
    note: 'Full-band studio session video',
    link: 'https://www.youtube.com/watch?v=fAVk4LDB0cA',
    cta: 'Watch Video'
  },
  {
    date: 'SEP 2025',
    city: 'Marshfield, MA',
    venue: 'Outdoor Tent Show',
    note: 'Full-band South Shore afternoon set',
    link: 'https://www.instagram.com/p/DOZQN2NCTgT/',
    cta: 'View Photos'
  },
  {
    date: 'OCT 2024',
    city: 'Westport, MA',
    venue: 'Railroad Park Recording Co.',
    note: 'Studio tracking sessions',
    link: 'https://www.instagram.com/p/DBJcSA0PfNs/',
    cta: 'View Photos'
  }
];

const header = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const tourListEl = document.getElementById('tour-list');
const newsletterForm = document.getElementById('newsletter-form');
const emailInput = document.getElementById('email-input');
const formStatus = document.getElementById('form-status');
const toastEl = document.getElementById('toast');

let toastTimer = null;
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
}

/* Render Real Show & Session Highlights */
if (tourListEl) {
  tourListEl.innerHTML = SHOW_HIGHLIGHTS.map((show) => `
    <div class="tour-row">
      <div class="tour-date">${show.date}</div>
      <div class="tour-city">${show.city}</div>
      <div class="tour-venue">
        ${show.venue}
        <span class="tour-support">${show.note}</span>
      </div>
      <div class="tour-cta">
        <a
          href="${show.link}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-sm btn-outline"
        >
          ${show.cta} &rarr;
        </a>
      </div>
    </div>
  `).join('');
}

/* Newsletter Form */
if (newsletterForm && emailInput && formStatus) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = emailInput.value.trim();
    if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      formStatus.textContent = 'Please enter a valid email address.';
      emailInput.focus();
      return;
    }
    formStatus.textContent = `You're on the Taylor Avenue list, ${value}!`;
    emailInput.value = '';
    showToast('Joined Taylor Avenue updates!');
  });
}

/* Header Scroll State & Mobile Drawer */
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 36);
}, { passive: true });

function setDrawerOpen(isOpen) {
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  mobileDrawer.classList.toggle('open', isOpen);
  mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

if (menuToggle && mobileDrawer) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    setDrawerOpen(!open);
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });
}

/* Scroll Reveal */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* Footer Year */
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
