/* ==========================================================================
   Taylor Avenue — Interactive Website Logic
   - Tracklist & warm Web Audio ambient guitar/synth preview engine
   - Tour region filtering & ticket/vinyl modal
   - Sticky header, mobile menu, newsletter form & one-click copy
   ========================================================================== */

const TRACKS = [
  {
    num: '01',
    title: 'Streetlight Static',
    mood: 'Driving indie rock • Lead single',
    duration: '3:42',
    bpm: 112,
    chords: [
      [220.0, 261.63, 329.63, 392.0], // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [196.0, 246.94, 293.66, 392.0]   // G
    ]
  },
  {
    num: '02',
    title: 'Midnight on Taylor',
    mood: 'Reverb-drenched title track',
    duration: '4:11',
    bpm: 98,
    chords: [
      [164.81, 196.0, 246.94, 293.66], // Em7
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [196.0, 246.94, 293.66, 392.0],  // G
      [146.83, 220.0, 293.66, 369.99]  // D
    ]
  },
  {
    num: '03',
    title: 'Rearview Amber',
    mood: 'Warm highway groove',
    duration: '3:28',
    bpm: 118,
    chords: [
      [146.83, 185.0, 220.0, 277.18],  // Dmaj7
      [196.0, 246.94, 293.66, 369.99], // Gmaj7
      [246.94, 293.66, 369.99, 440.0], // Bm7
      [220.0, 277.18, 329.63, 440.0]   // A
    ]
  },
  {
    num: '04',
    title: 'Second Floor Loft',
    mood: 'Intimate acoustic-electric ballad',
    duration: '4:05',
    bpm: 84,
    chords: [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0],  // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 329.63, 392.0]   // G6
    ]
  },
  {
    num: '05',
    title: 'Last Train East',
    mood: 'Upbeat chorus anthem',
    duration: '3:36',
    bpm: 126,
    chords: [
      [196.0, 246.94, 293.66, 392.0],  // G
      [146.83, 220.0, 293.66, 369.99], // D
      [164.81, 196.0, 246.94, 329.63], // Em
      [261.63, 329.63, 392.0, 523.25]  // C
    ]
  },
  {
    num: '06',
    title: 'Blue Hour Fade',
    mood: 'Atmospheric album closer',
    duration: '4:19',
    bpm: 78,
    chords: [
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [146.83, 174.61, 220.0, 261.63], // Dm7
      [196.0, 246.94, 293.66, 392.0]   // G
    ]
  }
];

const TOUR_DATES = [
  {
    date: 'MAR 14',
    city: 'Nashville, TN',
    venue: 'The Basement East',
    support: 'w/ Golden Hour Club',
    region: 'east',
    status: 'low',
    doors: '7:00 PM • Show 8:00 PM',
    price: '$24 Adv / $28 Day of Show'
  },
  {
    date: 'MAR 21',
    city: 'Chicago, IL',
    venue: 'Schubas Tavern',
    support: 'w/ Lakefront Radio',
    region: 'midwest',
    status: 'available',
    doors: '7:30 PM • Show 8:30 PM',
    price: '$22 Adv / $26 Day of Show'
  },
  {
    date: 'MAR 28',
    city: 'Brooklyn, NY',
    venue: 'Baby’s All Right',
    support: 'w/ Pine Street',
    region: 'east',
    status: 'soldout',
    doors: '7:00 PM • Show 8:00 PM',
    price: 'Sold Out — Waitlist Open'
  },
  {
    date: 'APR 04',
    city: 'Minneapolis, MN',
    venue: '7th St Entry',
    support: 'w/ Lakefront Radio',
    region: 'midwest',
    status: 'available',
    doors: '7:00 PM • Show 8:00 PM',
    price: '$20 Adv / $25 Day of Show'
  },
  {
    date: 'APR 12',
    city: 'Los Angeles, CA',
    venue: 'The Echo',
    support: 'w/ Silverline',
    region: 'west',
    status: 'low',
    doors: '7:30 PM • Show 8:30 PM',
    price: '$25 Adv / $30 Day of Show'
  },
  {
    date: 'APR 18',
    city: 'Seattle, WA',
    venue: 'Tractor Tavern',
    support: 'w/ Silverline',
    region: 'west',
    status: 'available',
    doors: '7:30 PM • Show 8:30 PM',
    price: '$22 Adv / $26 Day of Show'
  }
];

/* ==========================================================================
   Warm Web Audio Preview Synth (plays real harmonic previews without external MP3s)
   ========================================================================== */
class StudioPreviewPlayer {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.currentIndex = 0;
    this.stepTimer = null;
    this.progressTimer = null;
    this.step = 0;
    this.elapsed = 0;
    this.previewLength = 24; // 24-second seamless studio teaser loop
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, startTime, duration, volume = 0.055, type = 'triangle') {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1450, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  scheduleBeat() {
    const track = TRACKS[this.currentIndex];
    const chord = track.chords[Math.floor(this.step / 4) % track.chords.length];
    const beatInBar = this.step % 4;
    const now = this.ctx.currentTime;
    const beatDur = 60 / track.bpm;

    if (beatInBar === 0) {
      // Warm analog chord pad on beat 1
      chord.forEach((f, i) => {
        this.playTone(f, now + i * 0.025, beatDur * 3.8, 0.032, 'sine');
      });
    }

    // Subtle arpeggiated electric guitar pluck
    const arpFreq = chord[beatInBar % chord.length] * (beatInBar === 3 ? 2 : 1);
    this.playTone(arpFreq, now, beatDur * 1.15, 0.045, 'triangle');

    this.step += 1;
  }

  play(index = this.currentIndex) {
    this.stop(false);
    this.ensureContext();
    this.currentIndex = index;
    this.isPlaying = true;
    this.step = 0;
    this.elapsed = 0;

    const track = TRACKS[this.currentIndex];
    const beatMs = (60 / track.bpm) * 1000;

    this.scheduleBeat();
    this.stepTimer = setInterval(() => this.scheduleBeat(), beatMs);

    this.progressTimer = setInterval(() => {
      this.elapsed += 0.2;
      if (this.elapsed >= this.previewLength) {
        this.elapsed = 0;
      }
      updatePlayerUI();
    }, 200);

    updatePlayerUI();
  }

  stop(updateUI = true) {
    this.isPlaying = false;
    clearInterval(this.stepTimer);
    clearInterval(this.progressTimer);
    this.stepTimer = null;
    this.progressTimer = null;
    if (updateUI) updatePlayerUI();
  }

  toggle(index = this.currentIndex) {
    if (this.isPlaying && index === this.currentIndex) {
      this.stop();
    } else {
      this.play(index);
    }
  }
}

const player = new StudioPreviewPlayer();

/* ==========================================================================
   DOM Elements
   ========================================================================== */
const header = document.getElementById('site-header');
const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
const tracklistEl = document.getElementById('tracklist');
const vinylStage = document.getElementById('vinyl-stage');
const heroPlayBtn = document.getElementById('hero-play-btn');
const heroTrackTitle = document.getElementById('hero-track-title');
const heroTrackTime = document.getElementById('hero-track-time');
const heroProgressFill = document.getElementById('hero-progress-fill');
const heroEq = document.getElementById('hero-eq');
const albumPlayAllBtn = document.getElementById('album-play-all');
const tourListEl = document.getElementById('tour-list');
const filterTabs = document.querySelectorAll('.filter-tab');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalKicker = document.getElementById('modal-kicker');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalMeta = document.getElementById('modal-meta');
const modalConfirmBtn = document.getElementById('modal-confirm-btn');
const toastEl = document.getElementById('toast');

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3000);
}

/* ==========================================================================
   Render Tracklist & Sync Player UI
   ========================================================================== */
function renderTracklist() {
  tracklistEl.innerHTML = TRACKS.map((track, idx) => `
    <li>
      <button class="track-item ${idx === player.currentIndex ? 'active' : ''}" data-track-index="${idx}">
        <span class="track-index">${player.isPlaying && idx === player.currentIndex ? '❚❚' : track.num}</span>
        <span>
          <span class="track-name">${track.title}</span>
          <span class="track-mood">${track.mood}</span>
        </span>
        <span class="track-duration">${track.duration}</span>
      </button>
    </li>
  `).join('');

  tracklistEl.querySelectorAll('.track-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.trackIndex);
      player.toggle(idx);
    });
  });
}

function formatSeconds(sec) {
  const s = Math.floor(sec);
  const mins = Math.floor(s / 60);
  const rem = String(s % 60).padStart(2, '0');
  return `${mins}:${rem}`;
}

function updatePlayerUI() {
  const track = TRACKS[player.currentIndex];
  heroTrackTitle.textContent = `${track.num}. ${track.title}`;
  heroTrackTime.textContent = `${formatSeconds(player.elapsed)} / ${track.duration}`;
  heroProgressFill.style.width = `${Math.min(100, (player.elapsed / player.previewLength) * 100)}%`;

  heroPlayBtn.classList.toggle('is-playing', player.isPlaying);
  heroPlayBtn.setAttribute(
    'aria-label',
    player.isPlaying ? `Pause ${track.title}` : `Play ${track.title}`
  );
  heroEq.classList.toggle('active', player.isPlaying);
  vinylStage.classList.toggle('is-playing', player.isPlaying);
  albumPlayAllBtn.querySelector('span').textContent = player.isPlaying ? 'Pause Preview' : 'Play Preview';

  renderTracklist();
}

heroPlayBtn.addEventListener('click', () => player.toggle(player.currentIndex));
albumPlayAllBtn.addEventListener('click', () => player.toggle(player.currentIndex));

/* ==========================================================================
   Render Tour Dates & Region Filtering
   ========================================================================== */
function renderTourDates(region = 'all') {
  const filtered = region === 'all'
    ? TOUR_DATES
    : TOUR_DATES.filter((show) => show.region === region);

  tourListEl.innerHTML = filtered.map((show, idx) => {
    const badge = show.status === 'low'
      ? '<span class="status-badge status-low">Low Tickets</span>'
      : show.status === 'soldout'
        ? '<span class="status-badge status-soldout">Sold Out</span>'
        : '';

    const ctaLabel = show.status === 'soldout' ? 'Waitlist' : 'Tickets';
    const ctaClass = show.status === 'soldout' ? 'btn-outline' : 'btn-accent';

    return `
      <div class="tour-row">
        <div class="tour-date">${show.date}</div>
        <div class="tour-city">${show.city}</div>
        <div class="tour-venue">
          ${show.venue}
          <span class="tour-support">${show.support}</span>
        </div>
        <div class="tour-cta">
          ${badge}
          <button class="btn btn-sm ${ctaClass}" data-show-index="${TOUR_DATES.indexOf(show)}">${ctaLabel}</button>
        </div>
      </div>
    `;
  }).join('');

  tourListEl.querySelectorAll('[data-show-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const show = TOUR_DATES[Number(btn.dataset.showIndex)];
      openModal({
        kicker: show.status === 'soldout' ? 'WAITLIST REQUEST' : '2027 TOUR TICKETS',
        title: `${show.city} — ${show.venue}`,
        body: show.status === 'soldout'
          ? 'This show is currently sold out. Join the official Taylor Avenue waitlist for face-value ticket releases.'
          : 'General admission and balcony tickets are available for Taylor Avenue live. Reserve your spot or grab presale alerts.',
        meta: `DATE: ${show.date}, 2027<br>TIME: ${show.doors}<br>SUPPORT: ${show.support}<br>PRICE: ${show.price}`,
        confirmText: show.status === 'soldout' ? 'Join Waitlist' : 'Continue to Tickets',
        toastMsg: show.status === 'soldout'
          ? `Added to the ${show.city} waitlist!`
          : `Ready to link your live ticket URL for ${show.venue}.`
      });
    });
  });
}

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    renderTourDates(tab.dataset.region);
  });
});

/* ==========================================================================
   Modal Handling (Tickets & Vinyl Preorder)
   ========================================================================== */
let currentModalToast = '';

function openModal({ kicker, title, body, meta, confirmText, toastMsg }) {
  modalKicker.textContent = kicker;
  modalTitle.textContent = title;
  modalBody.textContent = body;
  modalMeta.innerHTML = meta;
  modalConfirmBtn.textContent = confirmText;
  currentModalToast = toastMsg;
  modalBackdrop.classList.add('open');
  modalBackdrop.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-cancel-btn').addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

modalConfirmBtn.addEventListener('click', () => {
  closeModal();
  if (currentModalToast) showToast(currentModalToast);
});

document.querySelector('[data-open-modal="vinyl"]').addEventListener('click', () => {
  openModal({
    kicker: 'LIMITED PRESSING • 180G VINYL',
    title: 'Midnight on Taylor — Amber Edition',
    body: 'First pressing on translucent streetlight-amber 180g vinyl with gatefold lyric sleeve and digital download code.',
    meta: 'FORMAT: 12" LP (33⅓ RPM)<br>EDITION: Limited to 500 numbered copies<br>PRICE: $28 USD + Shipping',
    confirmText: 'Reserve Vinyl Copy',
    toastMsg: 'Vinyl reservation noted — ready to connect your Bandcamp or merch store!'
  });
});

/* Platform strip click feedback */
document.querySelectorAll('.platform-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    showToast(`Tip: Swap in your official ${pill.dataset.platform} link anytime.`);
  });
});

/* ==========================================================================
   Newsletter Form & Copy-to-Clipboard Contact Emails
   ========================================================================== */
const newsletterForm = document.getElementById('newsletter-form');
const emailInput = document.getElementById('email-input');
const formStatus = document.getElementById('form-status');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = emailInput.value.trim();
  if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    formStatus.textContent = 'Please enter a valid email address.';
    emailInput.focus();
    return;
  }
  formStatus.textContent = `Welcome to the Taylor Avenue Street Team, ${value}!`;
  emailInput.value = '';
  showToast('Subscribed to Taylor Avenue updates!');
});

document.querySelectorAll('.copy-email-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const email = btn.dataset.copy;
    const tag = btn.querySelector('.copy-tag');
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback if clipboard API unavailable
    }
    tag.textContent = 'Copied!';
    showToast(`Copied ${email}`);
    setTimeout(() => {
      tag.textContent = 'Copy';
    }, 1800);
  });
});

/* ==========================================================================
   Header Scroll State, Mobile Drawer & Scroll Reveal
   ========================================================================== */
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 36);
}, { passive: true });

function setDrawerOpen(isOpen) {
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  mobileDrawer.classList.toggle('open', isOpen);
  mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  setDrawerOpen(!open);
});

mobileDrawer.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setDrawerOpen(false));
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* Init */
document.getElementById('year').textContent = new Date().getFullYear();
renderTracklist();
renderTourDates('all');
