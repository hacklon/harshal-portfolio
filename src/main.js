import './style.css';

// ==========================================
// 1. Motorcycle Pass-by Reveal Animation
// ==========================================
const titleStage = document.getElementById('hero-title-stage');

function triggerBikeReveal() {
  if (!titleStage) return;
  titleStage.classList.remove('is-animating', 'is-revealed');
  // Force reflow so re-triggering replays cleanly
  void titleStage.offsetWidth;
  titleStage.classList.add('is-animating');

  window.clearTimeout(titleStage._revealTimer);
  titleStage._revealTimer = window.setTimeout(() => {
    titleStage.classList.remove('is-animating');
    titleStage.classList.add('is-revealed');
  }, 1480);
}

window.addEventListener('DOMContentLoaded', () => {
  window.setTimeout(triggerBikeReveal, 180);
});

if (titleStage) {
  titleStage.addEventListener('click', triggerBikeReveal);
  titleStage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerBikeReveal();
    }
  });
}

// ==========================================
// 2. Top Scroll Progress & Scroll-Spy Nav
// ==========================================
const scrollProgress = document.getElementById('scroll-progress');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const trackedSections = ['work', 'about', 'contact']
  .map((id) => document.getElementById(id))
  .filter(Boolean);
const headerEl = document.getElementById('site-header');

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
  if (scrollProgress) {
    scrollProgress.style.width = `${progress}%`;
  }

  const headerOffset = (headerEl?.offsetHeight || 72) + 80;
  let activeId = '';
  for (const section of trackedSections) {
    if (scrollTop + headerOffset >= section.offsetTop) {
      activeId = section.id;
    }
  }

  navLinks.forEach((link) => {
    const targetId = link.getAttribute('data-section');
    link.classList.toggle('active', targetId === activeId);
  });
}

let ticking = false;
window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateScrollUI();
        ticking = false;
      });
      ticking = true;
    }
  },
  { passive: true }
);
updateScrollUI();

// Smooth anchor navigation accounting for fixed header
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = headerEl ? headerEl.offsetHeight : 0;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ==========================================
// 3. IntersectionObserver Scroll Reveals
// ==========================================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.05,
    rootMargin: '0px 0px -80px 0px',
  }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ==========================================
// 4. Case-Study Modal Data & Interactions
// ==========================================
const PROJECTS = {
  learnloop: {
    category: '01 / AI & GRAPH DATA',
    title: 'Neo4j LearnLoop Agent',
    image: '/assets/learnloop-cover.jpg',
    summary:
      'An AI study buddy backed by a three-layer Neo4j context graph so the agent remembers what you learned, tracks memory decay over time, and reasons transparently over which revision strategy actually works.',
    highlights: [
      'Short-term layer chains every conversation and message sequentially and links concept mentions in Neo4j.',
      'Long-term layer models topic prerequisites, forgetting-curve stability metrics, and a method-of-loci memory palace.',
      'Reasoning layer logs strategy traces, rationales, and empirical outcomes across Teacher & Student CLI modes.',
    ],
    tags: ['Neo4j', 'Context Graphs', 'OpenAI / Anthropic', 'Python', 'Forgetting Curve'],
    links: [
      {
        label: 'VIEW ON GITHUB ↗',
        url: 'https://github.com/hacklon/learnloop',
        primary: true,
      },
    ],
  },
  mumbai: {
    category: '02 / DATA & ML',
    title: 'Google Mumbai Air Quality — 4th Rank',
    image: '/assets/mumbai-aqi-cover.jpg',
    summary:
      'Rank 4 (Top 10) solution for the Zindi × Google × ClimateVerse Mumbai Air Quality Forecasting Challenge, engineered to connect PM2.5 forecasts to early-warning municipal action.',
    highlights: [
      'Combined atmospheric physics with ML: Ventilation Coefficients (U10 × PBLH), Thermal Inversion Indices, and orthogonal wind vectors.',
      'Built a fast reproducible Quad-Ensemble (Random Forest, LightGBM, CatBoost, XGBoost) plus TensorFlow/Keras achieving an 8.75 holdout RMSE.',
      'Engineered across 48,000+ CPCB environmental observations paired with ClimateVerse Open-Meteo reanalysis data.',
    ],
    tags: ['Python', 'LightGBM', 'CatBoost', 'XGBoost', 'TensorFlow', 'Google Colab'],
    links: [
      {
        label: 'VIEW ON GITHUB ↗',
        url: 'https://github.com/hacklon/GMDC-Challenge',
        primary: true,
      },
      {
        label: 'OPEN COLAB NOTEBOOK ↗',
        url: 'https://colab.research.google.com/github/hacklon/GMDC-Challenge/blob/main/Google_Mumbai_Air_Quality_Winning_Solution.ipynb',
        primary: false,
      },
    ],
  },
  typography: {
    category: '03 / VIDEO EDITING',
    title: 'Faceless Typography Work',
    image: '/assets/faceless-cover.jpg',
    summary:
      'High-retention faceless edits crafted around kinetic typography, beat-synced transitions, sound design, and stripped-back dark editorial framing.',
    highlights: [
      'Precision-timed kinetic type locked to voiceover cadence and sub-bass accents.',
      'Monochrome & deep-contrast color grading designed to hold viewer attention without on-camera clutter.',
      'Built for creators and storytelling reels that rely on rhythm, pacing, and narrative clarity.',
    ],
    tags: ['Kinetic Typography', 'Video Editing', 'Sound Design', 'Color Grading', 'Storytelling'],
    links: [],
  },
  kumbhconnect: {
    category: '04 / AI SYSTEMS',
    title: 'KumbhConnect AI',
    image: '/assets/kumbhconnect-cover.jpg',
    summary:
      'An AI-driven pilgrim assistance and crowd-intelligence platform designed to bring real-time spatial awareness, safety alerts, and streamlined coordination to massive-scale gatherings.',
    highlights: [
      'Designed around real-time crowd monitoring, missing-person assistance, and guided navigation workflows.',
      'Built to turn high-density field signals into actionable alerts and clear multilingual support.',
      'Engineered with practical hackathon speed and real-world public-utility impact in mind.',
    ],
    tags: ['Computer Vision', 'AI Agents', 'Real-Time Systems', 'Spatial Telemetry'],
    links: [
      {
        label: 'VIEW ON GITHUB ↗',
        url: 'https://github.com/hacklon/kumbhconnect-ai',
        primary: true,
      },
    ],
  },
};

const modal = document.getElementById('project-modal');
const modalCategory = document.getElementById('modal-category');
const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalSummary = document.getElementById('modal-summary');
const modalHighlights = document.getElementById('modal-highlights');
const modalTags = document.getElementById('modal-tags');
const modalActions = document.getElementById('modal-actions');
const modalCloseBtn = document.getElementById('modal-close-btn');

function openProjectModal(key) {
  const project = PROJECTS[key];
  if (!project || !modal) return;

  modalCategory.textContent = project.category;
  modalImage.src = project.image;
  modalImage.alt = project.title;
  modalTitle.textContent = project.title;
  modalSummary.textContent = project.summary;

  modalHighlights.innerHTML = project.highlights
    .map((item) => `<li><span>${item}</span></li>`)
    .join('');

  modalTags.innerHTML = project.tags
    .map((tag) => `<span class="modal-tag">${tag}</span>`)
    .join('');

  modalActions.innerHTML = project.links
    .map(
      (link) =>
        `<a href="${link.url}" target="_blank" rel="noopener noreferrer" class="btn ${
          link.primary ? 'btn-primary' : 'btn-secondary'
        }">${link.label}</a>`
    )
    .join('');

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.project-card').forEach((card) => {
  const key = card.getAttribute('data-project');
  card.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    openProjectModal(key);
  });
  card.addEventListener('keydown', (e) => {
    if (e.target.closest('a')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProjectModal(key);
    }
  });
});

if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', closeProjectModal);
}

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal?.classList.contains('open')) {
    closeProjectModal();
  }
});

// ==========================================
// 5. Copy Email Button
// ==========================================
const copyBtn = document.getElementById('copy-email-btn');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-email');
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'COPIED ✓';
      copyBtn.classList.add('copied');
      window.setTimeout(() => {
        copyBtn.textContent = 'COPY';
        copyBtn.classList.remove('copied');
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}
