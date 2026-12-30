/* ==========================================================================
   Taylor Avenue — Official Website Scripts
   - Interactive YouTube Video Slider (@Taylorave-Band)
   - Real show highlights list (East Coast / Massachusetts)
   - Sticky header, mobile navigation drawer, newsletter & scroll reveal
   ========================================================================== */

const YOUTUBE_VIDEOS = [
  {
    id: 'fAVk4LDB0cA',
    kicker: 'STUDIO SESSION • 4:52',
    duration: '4:52',
    title: 'HENDRIX WARMUP — SoundCheck Studios',
    shortTitle: 'Hendrix Warmup (Studio)',
    desc: 'Full-band live studio jam captured at SoundCheck Studios.',
    url: 'https://www.youtube.com/watch?v=fAVk4LDB0cA'
  },
  {
    id: 'ksnKhZMF3i8',
    kicker: 'ORIGINAL TRACK • YOUTUBE',
    duration: 'FULL',
    title: 'You Make Me a Fool — Full Track',
    shortTitle: 'You Make Me a Fool',
    desc: 'Original track by Taylor Avenue. Stream the full studio cut right here.',
    url: 'https://www.youtube.com/watch?v=ksnKhZMF3i8'
  },
  {
    id: '_GSm_flKyXU',
    kicker: 'LIVE PERFORMANCE • 1:03',
    duration: '1:03',
    title: 'You Make Me a Fool (Live Performance)',
    shortTitle: 'You Make Me a Fool (Live)',
    desc: 'Live band performance clip of Taylor Avenue playing their original single.',
    url: 'https://www.youtube.com/watch?v=_GSm_flKyXU'
  },
  {
    id: '3ac6mQPaPLQ',
    kicker: 'HOFSTRA UNIVERSITY • 0:27',
    duration: '0:27',
    title: 'You Make Me a Fool @ Hofstra University',
    shortTitle: 'Live @ Hofstra Univ.',
    desc: 'High-energy college set live on stage at Hofstra University.',
    url: 'https://www.youtube.com/shorts/3ac6mQPaPLQ'
  },
  {
    id: 'LBxQwefXvGE',
    kicker: 'STUDIO DRUM CAM • 1:13',
    duration: '1:13',
    title: 'Hendrix Warmup — Drums',
    shortTitle: 'Hendrix Warmup Drums',
    desc: 'Behind-the-kit studio drum warmup clip from rehearsal.',
    url: 'https://www.youtube.com/watch?v=LBxQwefXvGE'
  },
  {
    id: 'lypXMTZPw1Y',
    kicker: 'LIVE SHORT • 0:27',
    duration: '0:27',
    title: 'Taylor Avenue @ Hofstra University',
    shortTitle: 'Hofstra Show Clip',
    desc: 'Crowd and stage energy from the Hofstra University live performance.',
    url: 'https://www.youtube.com/shorts/lypXMTZPw1Y'
  }
];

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

/* ==========================================================================
   YouTube Video Slider Logic
   ========================================================================== */
const videoIframe = document.getElementById('video-slider-iframe');
const videoKicker = document.getElementById('video-slider-kicker');
const videoCounter = document.getElementById('video-slider-counter');
const videoTitle = document.getElementById('video-slider-title');
const videoDesc = document.getElementById('video-slider-desc');
const videoLink = document.getElementById('video-slider-link');
const videoThumbsEl = document.getElementById('video-thumbs');
const videoPrevBtn = document.getElementById('video-prev');
const videoNextBtn = document.getElementById('video-next');
const videoSliderEl = document.getElementById('video-slider');

let currentVideoIndex = 0;

function renderVideoThumbs() {
  if (!videoThumbsEl) return;
  videoThumbsEl.innerHTML = YOUTUBE_VIDEOS.map((vid, idx) => `
    <button
      type="button"
      class="video-thumb ${idx === currentVideoIndex ? 'active' : ''}"
      data-video-index="${idx}"
      role="tab"
      aria-selected="${idx === currentVideoIndex}"
      aria-label="Play ${vid.title}"
    >
      <div class="video-thumb-img-wrap">
        <img src="https://i.ytimg.com/vi/${vid.id}/hqdefault.jpg" alt="${vid.shortTitle}" loading="lazy" />
        <span class="video-thumb-badge">${vid.duration}</span>
      </div>
      <span class="video-thumb-title">${vid.shortTitle}</span>
    </button>
  `).join('');

  videoThumbsEl.querySelectorAll('.video-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      setVideoSlide(Number(btn.dataset.videoIndex));
    });
  });
}

function setVideoSlide(index) {
  const total = YOUTUBE_VIDEOS.length;
  currentVideoIndex = ((index % total) + total) % total;
  const vid = YOUTUBE_VIDEOS[currentVideoIndex];

  if (videoIframe) {
    videoIframe.src = `https://www.youtube-nocookie.com/embed/${vid.id}?rel=0`;
    videoIframe.title = vid.title;
  }
  if (videoKicker) videoKicker.textContent = vid.kicker;
  if (videoCounter) {
    videoCounter.textContent = `${String(currentVideoIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }
  if (videoTitle) videoTitle.textContent = vid.title;
  if (videoDesc) videoDesc.textContent = vid.desc;
  if (videoLink) videoLink.href = vid.url;

  renderVideoThumbs();
}

if (videoPrevBtn) {
  videoPrevBtn.addEventListener('click', () => setVideoSlide(currentVideoIndex - 1));
}
if (videoNextBtn) {
  videoNextBtn.addEventListener('click', () => setVideoSlide(currentVideoIndex + 1));
}

if (videoSliderEl) {
  // Touch swipe support on mobile
  let touchStartX = 0;
  videoSliderEl.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  videoSliderEl.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      setVideoSlide(dx < 0 ? currentVideoIndex + 1 : currentVideoIndex - 1);
    }
  }, { passive: true });
}

renderVideoThumbs();

/* ==========================================================================
   Toast, Show Highlights, Newsletter, Header & Scroll Reveal
   ========================================================================== */
let toastTimer = null;
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
}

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

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
