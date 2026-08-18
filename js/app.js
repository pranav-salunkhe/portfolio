/**
 * PRANAV SALUNKHE — NOIR PORTFOLIO APPLICATION JAVASCRIPT
 * Features:
 * 1. Procedural Web Audio SFX Engine (Glitch bursts, Curve eruptions, Card border suction/morph).
 * 2. Dedicated "Me Outside Work" Collage View (Subtle Non-Trivial Triggers & Handdrawn Pencil Annotations).
 * 3. Persistent Generative Background Curves with Organic Card Boundary Morphing.
 * 4. Spider-Verse Single-Burst Glitch: Random red/blue angle vectors & subtle dimensional shifts, firing once per hover.
 * 5. Synchronized All-Text Theme Toggle Glitch & All-Lowercase Content.
 */

// SVG Icon definitions for clean vector rendering
const ICONS = {
  github: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
  linkedin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
  twitter: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>`,
  scholar: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c0 3 6 3 6 3s6 0 6-3v-5"></path></svg>`,
  ieee: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
  mail: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
  link: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>`,
  trophy: `🏆`,
  award: `🎖️`,
  code: `💻`,
  medal: `🥇`,
  defaultIcon: `✦`
};

let userConfig = null;

// Helper: Escape HTML
function escapeHtml(str) {
  if (typeof str !== 'string') return str;
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// Convert plain text into Spiderverse glitchable word spans (in lowercase)
function glitchifyText(text) {
  if (!text || typeof text !== 'string') return '';
  const words = text.toLowerCase().split(' ');
  return words.map(w => {
    const clean = escapeHtml(w);
    const rawWord = w.replace(/<[^>]*>/g, '');
    return `<span class="glitch-word" data-text="${escapeHtml(rawWord)}">${clean}</span>`;
  }).join(' ');
}

// ==============================================================================
// 0. HIGH-RELIABILITY AUDIO SFX ENGINE (Embedded PCM WAV Assets)
// ==============================================================================
let isAudioFeatureEnabled = false; // Controlled completely via content.yaml
let isAudioMuted = false;
let lastGlitchAudioTime = 0;

// Pre-instantiated audio pools for zero-latency, glitch-free polyphony
const glitchPool = [];
const eruptionPool = [];
const cardLapsePool = [];

function initAudioPools() {
  if (typeof SOUND_GLITCH_URI === 'undefined') return;
  for (let i = 0; i < 6; i++) {
    const a = new Audio(SOUND_GLITCH_URI);
    a.volume = 0.85;
    glitchPool.push(a);
  }
  for (let i = 0; i < 3; i++) {
    const a = new Audio(SOUND_ERUPTION_URI);
    a.volume = 0.95;
    eruptionPool.push(a);
  }
  for (let i = 0; i < 4; i++) {
    const a = new Audio(SOUND_CARD_LAPSE_URI);
    a.volume = 0.85;
    cardLapsePool.push(a);
  }
}

initAudioPools();

let glitchIdx = 0;
let eruptionIdx = 0;
let cardLapseIdx = 0;

function playFromPool(pool, idxVarName) {
  if (!isAudioFeatureEnabled || isAudioMuted || pool.length === 0) return;
  let idx;
  if (idxVarName === 'glitch') {
    idx = glitchIdx;
    glitchIdx = (glitchIdx + 1) % pool.length;
  } else if (idxVarName === 'eruption') {
    idx = eruptionIdx;
    eruptionIdx = (eruptionIdx + 1) % pool.length;
  } else {
    idx = cardLapseIdx;
    cardLapseIdx = (cardLapseIdx + 1) % pool.length;
  }

  const audio = pool[idx];
  if (!audio) return;
  audio.currentTime = 0;
  const p = audio.play();
  if (p !== undefined) {
    p.catch(() => {});
  }
}

// Touch audio pool on user interaction to satisfy browser autoplay requirements
['pointerdown', 'mousedown', 'mousemove', 'mouseenter', 'click', 'keydown', 'touchstart'].forEach(evt => {
  window.addEventListener(evt, () => {
    if (glitchPool.length === 0 && typeof SOUND_GLITCH_URI !== 'undefined') {
      initAudioPools();
    }
  }, { once: true, passive: true });
});

// Sound 1: Spider-Verse Glitch Burst
function playGlitchSFX(intensity = 1.0) {
  if (!isAudioFeatureEnabled || isAudioMuted) return;
  const now = Date.now();
  if (now - lastGlitchAudioTime < 35) return;
  lastGlitchAudioTime = now;
  playFromPool(glitchPool, 'glitch');
}

// Sound 2: Curve Eruption Sound
function playEruptionSFX() {
  if (!isAudioFeatureEnabled || isAudioMuted) return;
  playFromPool(eruptionPool, 'eruption');
}

// Sound 3: Card Border Lapse / Suction Sound
function playCardLapseSFX() {
  if (!isAudioFeatureEnabled || isAudioMuted) return;
  playFromPool(cardLapsePool, 'cardLapse');
}

// Initialize Sound Toggle UI Button
function initSoundToggle() {
  const soundBtn = document.getElementById('sound-toggle');
  const soundLabel = document.getElementById('sound-toggle-label');
  if (!soundBtn) return;

  const divider = soundBtn.nextElementSibling;

  if (!isAudioFeatureEnabled) {
    soundBtn.style.display = 'none';
    if (divider && divider.classList.contains('pill-divider')) {
      divider.style.display = 'none';
    }
    return;
  }

  soundBtn.style.display = 'inline-flex';
  if (divider && divider.classList.contains('pill-divider')) {
    divider.style.display = 'inline';
  }

  function updateSoundUI() {
    if (isAudioMuted) {
      soundBtn.classList.add('muted');
      if (soundLabel) soundLabel.textContent = 'audio: off';
    } else {
      soundBtn.classList.remove('muted');
      if (soundLabel) soundLabel.textContent = 'audio: on';
    }
  }

  updateSoundUI();

  soundBtn.addEventListener('click', () => {
    isAudioMuted = !isAudioMuted;
    localStorage.setItem('portfolio_audio_muted', isAudioMuted ? 'true' : 'false');
    updateSoundUI();
    if (!isAudioMuted) {
      playGlitchSFX(1.2);
    }
  });
}

// Fetch and initialize portfolio from content.yaml
async function loadPortfolio() {
  const loadingEl = document.getElementById('loading-state');
  const errorEl = document.getElementById('error-banner');
  const contentEl = document.getElementById('portfolio-content');

  try {
    const response = await fetch('content.yaml?v=' + Date.now());
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const yamlText = await response.text();
    
    if (!window.jsyaml) {
      throw new Error('JS-YAML parser not loaded.');
    }
    const data = window.jsyaml.load(yamlText);
    userConfig = data;

    // Configure audio feature toggle from YAML
    isAudioFeatureEnabled = Boolean(
      (data.features && data.features.sound_effects === true) ||
      (data.audio && data.audio.enabled === true) ||
      data.sound_enabled === true
    );

    // Hydrate all sections
    renderMeta(data);
    renderHero(data);
    renderMetrics(data);
    renderAbout(data);
    renderExperience(data);
    renderProjects(data);
    renderPublications(data);
    renderAchievements(data);
    renderEducation(data);
    renderContact(data);
    renderFooter(data);

    // Reveal content smoothly
    if (loadingEl) loadingEl.style.display = 'none';
    if (contentEl) {
      contentEl.style.opacity = '1';
    }

    // Initialize systems
    initSoundToggle();
    initThemeToggle();
    initPersistentCurvesCanvas();
    initCustomCursor();
    initWordGlitchSingleTrigger();
    initScrollAnimations();
    initLiveClock(data.personal?.timezone || 'Asia/Kolkata');
    initCopyActions(data.personal?.email || '');
    initNavbarScroll();
    initOutsideWorkView();

  } catch (err) {
    console.error('Failed to load portfolio content:', err);
    if (loadingEl) loadingEl.style.display = 'none';
    if (errorEl) errorEl.style.display = 'block';
  }
}

// 1. Meta & Document Title
function renderMeta(data) {
  if (data.meta?.site_title) {
    document.title = data.meta.site_title.toLowerCase();
  }
  if (data.meta?.meta_description) {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', data.meta.meta_description.toLowerCase());
  }
  const brandName = document.getElementById('brand-name');
  if (brandName && data.personal?.name) {
    brandName.innerHTML = glitchifyText(data.personal.name);
  }
}

// 2. Hero Section
function renderHero(data) {
  const p = data.personal || {};
  
  // Status Badge
  const statusWrapper = document.getElementById('hero-status-wrapper');
  if (statusWrapper && p.status_badge) {
    statusWrapper.innerHTML = `
      <div class="status-badge">
        <span class="status-pulse-dot" aria-hidden="true"></span>
        <span>${escapeHtml(p.status_badge.toLowerCase())}</span>
      </div>
    `;
  }

  // Name & Headings
  const nameEl = document.getElementById('hero-name');
  if (nameEl && p.name) nameEl.innerHTML = glitchifyText(p.name);

  const headlineEl = document.getElementById('hero-headline');
  if (headlineEl && p.headline) headlineEl.innerHTML = glitchifyText(p.headline);

  const leadEl = document.getElementById('hero-lead');
  if (leadEl && data.about?.lead) leadEl.innerHTML = glitchifyText(data.about.lead);

  // Location & Avatar
  const locEl = document.getElementById('hero-location');
  if (locEl && p.location) locEl.textContent = p.location.toLowerCase();

  const avatarEl = document.getElementById('hero-avatar');
  if (avatarEl && p.avatar) {
    avatarEl.src = p.avatar;
    avatarEl.alt = p.name || 'portrait';
  }

  // Resume PDF Link
  const resumeBtn = document.getElementById('btn-resume');
  if (resumeBtn && p.resume_pdf) {
    resumeBtn.href = p.resume_pdf;
  }

  // Hero Social Chips
  const socialsContainer = document.getElementById('hero-socials');
  if (socialsContainer && data.socials) {
    socialsContainer.innerHTML = data.socials.map(s => {
      const iconSvg = ICONS[s.icon] || ICONS.defaultIcon;
      return `
        <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="social-chip" title="${escapeHtml(s.name.toLowerCase())}">
          ${iconSvg}
          <span>${escapeHtml(s.name.toLowerCase())}</span>
        </a>
      `;
    }).join('');
  }
}

// 3. Metrics Strip
function renderMetrics(data) {
  const container = document.getElementById('metrics-container');
  if (!container || !data.metrics) return;

  container.innerHTML = data.metrics.map(m => `
    <div class="metric-card card-item">
      <div class="metric-number">${glitchifyText(m.number)}</div>
      <div class="metric-label">${glitchifyText(m.label)}</div>
    </div>
  `).join('');
}

// 4. About & Skills
function renderAbout(data) {
  const pContainer = document.getElementById('about-paragraphs');
  if (pContainer && data.about?.paragraphs) {
    pContainer.innerHTML = data.about.paragraphs.map(text => `
      <p>${glitchifyText(text)}</p>
    `).join('');
  }

  const skillsContainer = document.getElementById('about-skills-container');
  if (skillsContainer && data.skills) {
    skillsContainer.innerHTML = data.skills.map(cat => `
      <div class="skill-category-group">
        <div class="skill-category-title">${glitchifyText(cat.category)}</div>
        <div class="skill-tags">
          ${(cat.items || []).map(item => `<span class="skill-pill">${escapeHtml(item.toLowerCase())}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }
}

// 5. Experience Timeline
function renderExperience(data) {
  const container = document.getElementById('experience-container');
  if (!container || !data.experience) return;

  container.innerHTML = data.experience.map(exp => `
    <article class="experience-card card-item ${exp.current ? 'current' : ''}">
      <div class="experience-header">
        <div class="experience-title-group">
          <h3 class="experience-role">${glitchifyText(exp.role)}</h3>
          <div class="experience-company-line">
            <span class="experience-company">
              ${exp.website ? `<a href="${escapeHtml(exp.website)}" target="_blank" rel="noopener noreferrer">${escapeHtml(exp.company.toLowerCase())}</a>` : escapeHtml(exp.company.toLowerCase())}
            </span>
            ${exp.team ? `<span class="experience-team">• ${escapeHtml(exp.team.toLowerCase())}</span>` : ''}
          </div>
        </div>
        <div class="experience-meta">
          <span class="experience-period">${escapeHtml(exp.period.toLowerCase())}</span>
          <span class="experience-location">${escapeHtml(exp.location.toLowerCase())}</span>
        </div>
      </div>

      <ul class="experience-highlights">
        ${(exp.highlights || []).map(h => `<li>${glitchifyText(h)}</li>`).join('')}
      </ul>

      ${exp.tags && exp.tags.length ? `
        <div class="experience-tags">
          ${exp.tags.map(t => `<span class="exp-tag">${escapeHtml(t.toLowerCase())}</span>`).join('')}
        </div>
      ` : ''}
    </article>
  `).join('');
}

// 6. Featured Projects
function renderProjects(data) {
  const container = document.getElementById('projects-container');
  if (!container || !data.projects) return;

  container.innerHTML = data.projects.map(proj => `
    <div class="project-card card-item">
      <div class="project-top">
        <div class="project-badge-row">
          <span class="project-badge">${escapeHtml((proj.badge || 'project').toLowerCase())}</span>
        </div>
        <h3 class="project-title">${glitchifyText(proj.title)}</h3>
        <p class="project-tagline">${glitchifyText(proj.tagline || '')}</p>
        <p class="project-description">${glitchifyText(proj.description)}</p>
      </div>

      <div class="project-bottom">
        ${proj.tags && proj.tags.length ? `
          <div class="project-tags">
            ${proj.tags.map(t => `<span class="project-tag">${escapeHtml(t.toLowerCase())}</span>`).join('')}
          </div>
        ` : ''}
        ${proj.link ? `
          <div class="project-link-row">
            <a href="${escapeHtml(proj.link)}" target="_blank" rel="noopener noreferrer" class="project-link">
              <span>${escapeHtml((proj.link_text || 'view project').toLowerCase())}</span>
              ${ICONS.link}
            </a>
          </div>
        ` : ''}
      </div>
    </div>
  `).join('');
}

// 7. Research Publications
function renderPublications(data) {
  const container = document.getElementById('publications-container');
  if (!container || !data.publications) return;

  container.innerHTML = data.publications.map(pub => `
    <article class="pub-card card-item">
      <div class="pub-meta-row">
        <span class="pub-venue-badge">${escapeHtml(pub.venue.toLowerCase())}</span>
        <span class="pub-year">${escapeHtml(pub.year)}</span>
        <span class="pub-type">• ${escapeHtml((pub.type || 'publication').toLowerCase())}</span>
      </div>
      <h3 class="pub-title">${glitchifyText(pub.title)}</h3>
      <p class="pub-authors">${escapeHtml(pub.authors.toLowerCase())}</p>
      ${pub.description ? `<p class="pub-desc">${glitchifyText(pub.description)}</p>` : ''}
      ${pub.link ? `
        <a href="${escapeHtml(pub.link)}" target="_blank" rel="noopener noreferrer" class="pub-link">
          <span>read paper</span>
          ${ICONS.link}
        </a>
      ` : ''}
    </article>
  `).join('');
}

// 8. Achievements
function renderAchievements(data) {
  const container = document.getElementById('achievements-container');
  if (!container || !data.achievements) return;

  container.innerHTML = data.achievements.map(ach => {
    const icon = ICONS[ach.icon] || '✦';
    return `
      <div class="achievement-card card-item">
        <div class="achievement-icon">${icon}</div>
        <div class="achievement-issuer">${escapeHtml(ach.issuer.toLowerCase())}</div>
        <h3 class="achievement-title">${glitchifyText(ach.title)}</h3>
        <p class="achievement-detail">${glitchifyText(ach.detail)}</p>
      </div>
    `;
  }).join('');
}

// 9. Education
function renderEducation(data) {
  const container = document.getElementById('education-container');
  if (!container || !data.education || !data.education.length) return;

  const edu = data.education[0];
  container.innerHTML = `
    <div class="edu-header">
      <div>
        <h3 class="edu-institution">${glitchifyText(edu.institution)}</h3>
        <p class="edu-degree">${glitchifyText(edu.degree)}</p>
      </div>
      <div class="edu-meta">
        <span class="edu-period">${escapeHtml(edu.period.toLowerCase())}</span>
        <span class="experience-location">${escapeHtml(edu.location.toLowerCase())}</span>
      </div>
    </div>
    ${edu.cgpa ? `<div class="edu-cgpa-badge">${escapeHtml(edu.cgpa.toLowerCase())}</div>` : ''}
    ${edu.details ? `<p class="edu-details">${glitchifyText(edu.details)}</p>` : ''}
  `;
}

// 10. Contact Section
function renderContact(data) {
  const email = data.personal?.email;
  const emailBtn = document.getElementById('contact-email-btn');
  if (emailBtn && email) {
    emailBtn.href = `mailto:${email}`;
    emailBtn.querySelector('span').textContent = email.toLowerCase();
  }

  const socialsContainer = document.getElementById('contact-socials-container');
  if (socialsContainer && data.socials) {
    socialsContainer.innerHTML = data.socials.map(s => {
      const iconSvg = ICONS[s.icon] || ICONS.defaultIcon;
      return `
        <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="social-chip" title="${escapeHtml(s.name.toLowerCase())}">
          ${iconSvg}
          <span>${escapeHtml(s.name.toLowerCase())}: ${escapeHtml(s.username.toLowerCase())}</span>
        </a>
      `;
    }).join('');
  }
}

// 11. Footer
function renderFooter(data) {
  const footerName = document.getElementById('footer-name');
  if (footerName && data.personal?.name) {
    footerName.textContent = data.personal.name.toLowerCase();
  }
  const footerText = document.getElementById('footer-text');
  if (footerText && data.meta?.footer_text) {
    footerText.textContent = data.meta.footer_text.toLowerCase();
  }
}

// ==============================================================================
// 12. DEDICATED "ME OUTSIDE WORK" OVERLAY VIEW HANDLER
// ==============================================================================
function initOutsideWorkView() {
  const outsideView = document.getElementById('outside-work-view');
  const appRoot = document.getElementById('app-root');
  const mainNavbar = document.getElementById('navbar');
  const mainFooter = document.getElementById('main-footer');
  const glitchOverlay = document.getElementById('screen-glitch');
  const closeBtn = document.getElementById('btn-close-outside-work');
  const closeBtnBottom = document.getElementById('btn-close-outside-work-bottom');
  const triggers = document.querySelectorAll('.outside-work-trigger');

  function openOutsideView() {
    if (!outsideView) return;

    // Subtle Spiderverse dimension slice shift on entry
    playGlitchSFX(1.3);
    if (glitchOverlay) {
      glitchOverlay.classList.remove('active');
      void glitchOverlay.offsetWidth;
      glitchOverlay.classList.add('active');
    }

    outsideView.classList.add('active');
    document.body.classList.add('outside-work-open');
    if (appRoot) appRoot.classList.add('dimmed-by-outside');
    if (mainNavbar) mainNavbar.style.opacity = '0';
    if (mainFooter) mainFooter.style.opacity = '0';
    outsideView.scrollTop = 0;
    window.location.hash = '#outside-work';
  }

  function closeOutsideView() {
    if (!outsideView) return;

    playGlitchSFX(1.1);
    if (glitchOverlay) {
      glitchOverlay.classList.remove('active');
      void glitchOverlay.offsetWidth;
      glitchOverlay.classList.add('active');
    }

    outsideView.classList.remove('active');
    document.body.classList.remove('outside-work-open');
    if (appRoot) appRoot.classList.remove('dimmed-by-outside');
    if (mainNavbar) mainNavbar.style.opacity = '1';
    if (mainFooter) mainFooter.style.opacity = '1';

    // Clear hash without reload
    history.pushState(null, '', window.location.pathname + window.location.search);
  }

  // Trigger handlers
  triggers.forEach(trig => {
    trig.addEventListener('click', (e) => {
      e.preventDefault();
      openOutsideView();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeOutsideView);
  if (closeBtnBottom) closeBtnBottom.addEventListener('click', closeOutsideView);

  // Esc key closes outside view
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && outsideView && outsideView.classList.contains('active')) {
      closeOutsideView();
    }
  });

  // Check URL hash on initial load
  if (window.location.hash === '#outside-work') {
    openOutsideView();
  }
}

// ==============================================================================
// 13. GENERATIVE BACKGROUND PERSISTENT CURVES & CARD BORDER MORPHING ENGINE
// ==============================================================================
function initPersistentCurvesCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  let mouseX = width / 2;
  let mouseY = height / 2;
  let lastMoveTime = Date.now();
  let isStill = false;
  let framesSinceLastSpawn = 0;
  let frameCount = 0;

  const curves = [];
  const cardElements = [];
  const cardStates = new Map();

  function updateCardRegistry() {
    const foundCards = document.querySelectorAll(
      '.card-item, .project-card, .experience-card, .achievement-card, .pub-card, .metric-card, .education-card, .about-skills-panel, .contact-box, .portrait-card, .collage-item'
    );
    
    foundCards.forEach(el => {
      if (!cardStates.has(el)) {
        cardElements.push(el);
        cardStates.set(el, { attraction: 0, targetAttraction: 0, bounds: null });
        
        el.addEventListener('mouseenter', () => {
          const state = cardStates.get(el);
          if (state) {
            state.targetAttraction = 1;
            // Play subtle magnetic harmonic absorption SFX as curves wrap card border
            playCardLapseSFX();
          }
        });

        el.addEventListener('mouseleave', () => {
          const state = cardStates.get(el);
          if (state) state.targetAttraction = 0;
        });
      }
    });
  }

  function refreshCardBounds() {
    cardElements.forEach(el => {
      const state = cardStates.get(el);
      if (!state) return;
      const r = el.getBoundingClientRect();
      state.bounds = {
        left: r.left,
        top: r.top,
        right: r.right,
        bottom: r.bottom,
        width: r.width,
        height: r.height,
        cx: r.left + r.width / 2,
        cy: r.top + r.height / 2
      };
    });
  }

  window.addEventListener('scroll', refreshCardBounds, { passive: true });
  setTimeout(updateCardRegistry, 400);

  window.addEventListener('mousemove', (e) => {
    const dx = Math.abs(e.clientX - mouseX);
    const dy = Math.abs(e.clientY - mouseY);

    if (dx > 4 || dy > 4) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      lastMoveTime = Date.now();
      isStill = false;
    }
  });

  function getPointOnRoundedRect(cx, cy, halfW, halfH, rad, theta) {
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);

    if (Math.abs(cos) < 0.0001 && Math.abs(sin) < 0.0001) return { x: cx, y: cy };

    const scaleX = halfW / Math.max(0.001, Math.abs(cos));
    const scaleY = halfH / Math.max(0.001, Math.abs(sin));
    const scale = Math.min(scaleX, scaleY);

    let px = cx + cos * scale;
    let py = cy + sin * scale;

    px = Math.max(cx - halfW, Math.min(cx + halfW, px));
    py = Math.max(cy - halfH, Math.min(cy + halfH, py));

    return { x: px, y: py };
  }

  function renderScene() {
    ctx.clearRect(0, 0, width, height);
    frameCount++;
    framesSinceLastSpawn++;

    const now = Date.now();
    if (now - lastMoveTime > 500) {
      isStill = true;
    }

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'noir';
    const isDark = currentTheme === 'noir';
    const diagonal = Math.sqrt(width * width + height * height) * 0.95;

    let activeCardState = null;
    cardStates.forEach((state) => {
      state.attraction += (state.targetAttraction - state.attraction) * 0.06;
      if (state.attraction > 0.05 && state.bounds) {
        activeCardState = state;
      }
    });

    const spawnInterval = 85;
    if (isStill && framesSinceLastSpawn >= spawnInterval) {
      framesSinceLastSpawn = 0;
      curves.push({
        originX: mouseX,
        originY: mouseY,
        radius: 2,
        growthSpeed: 0.44,
        maxRadius: diagonal,
        seed: Math.random() * 60,
        createdAt: frameCount
      });
      // Play warm gentle sub-bass curve eruption swell SFX
      playEruptionSFX();
    }

    const numPoints = 80;

    for (let c = curves.length - 1; c >= 0; c--) {
      const curve = curves[c];
      curve.radius += curve.growthSpeed;

      if (curve.radius >= curve.maxRadius) {
        curves.splice(c, 1);
        continue;
      }

      const lifeProgress = curve.radius / curve.maxRadius;
      const alphaFade = Math.max(0, 1 - lifeProgress);
      const ringAlpha = alphaFade * 0.28;

      const strokeColor = isDark 
        ? `rgba(206, 199, 189, ${ringAlpha})` 
        : `rgba(28, 27, 25, ${ringAlpha * 0.92})`;

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 0.9;
      ctx.beginPath();

      for (let p = 0; p <= numPoints; p++) {
        const theta = (p / numPoints) * Math.PI * 2;

        const wave1 = Math.sin(3 * theta + frameCount * 0.016 + curve.seed) * (5 + curve.radius * 0.018);
        const wave2 = Math.cos(5 * theta - frameCount * 0.012 + curve.seed * 0.5) * (3.5 + curve.radius * 0.012);
        const organicRadius = curve.radius + wave1 + wave2;

        let px = curve.originX + Math.cos(theta) * organicRadius;
        let py = curve.originY + Math.sin(theta) * organicRadius;

        if (activeCardState && activeCardState.bounds) {
          const b = activeCardState.bounds;
          const cardDist = Math.hypot(px - b.cx, py - b.cy);
          const maxInfluence = Math.max(b.width, b.height) * 0.85 + 100;

          if (cardDist < maxInfluence) {
            const influence = Math.max(0, 1 - (cardDist / maxInfluence));
            const morphWeight = activeCardState.attraction * Math.pow(influence, 0.7);

            const angleFromCard = Math.atan2(py - b.cy, px - b.cx);
            const borderPoint = getPointOnRoundedRect(b.cx, b.cy, b.width / 2, b.height / 2, 14, angleFromCard);

            px = px * (1 - morphWeight) + borderPoint.x * morphWeight;
            py = py * (1 - morphWeight) + borderPoint.y * morphWeight;
          }
        }

        if (p === 0) {
          ctx.moveTo(px, py);
        } else {
          ctx.lineTo(px, py);
        }
      }

      ctx.closePath();
      ctx.stroke();
    }

    requestAnimationFrame(renderScene);
  }

  renderScene();
}

// ==============================================================================
// 14. SPIDER-VERSE WORD GLITCH (Single-burst per hover with randomized angle/vectors)
// ==============================================================================
function initWordGlitchSingleTrigger() {
  const words = document.querySelectorAll('.glitch-word');
  
  words.forEach(w => {
    let hasGlitched = false;
    let timer = null;

    w.addEventListener('mouseenter', () => {
      if (hasGlitched) return;
      hasGlitched = true;

      // Play subtle Spider-verse digital micro glitch SFX
      playGlitchSFX(1.0);

      const angle = Math.random() * Math.PI * 2;
      const dist = 2 + Math.random() * 2;
      const redX = (-dist * Math.cos(angle)).toFixed(2);
      const redY = (-dist * Math.sin(angle)).toFixed(2);
      const cyanX = (dist * Math.cos(angle)).toFixed(2);
      const cyanY = (dist * Math.sin(angle)).toFixed(2);

      const skew = ((Math.random() - 0.5) * 4).toFixed(2);
      const clipY1 = Math.floor(Math.random() * 20 + 10);
      const clipY2 = Math.floor(Math.random() * 20 + 35);
      const clipY3 = Math.floor(Math.random() * 20 + 60);
      const clipY4 = Math.floor(Math.random() * 20 + 80);

      w.style.setProperty('--red-x', `${redX}px`);
      w.style.setProperty('--red-y', `${redY}px`);
      w.style.setProperty('--cyan-x', `${cyanX}px`);
      w.style.setProperty('--cyan-y', `${cyanY}px`);
      w.style.setProperty('--glitch-skew', `${skew}deg`);
      w.style.setProperty('--clip-y1', `${clipY1}%`);
      w.style.setProperty('--clip-y2', `${clipY2}%`);
      w.style.setProperty('--clip-y3', `${clipY3}%`);
      w.style.setProperty('--clip-y4', `${clipY4}%`);

      w.classList.remove('glitch-once');
      void w.offsetWidth;
      w.classList.add('glitch-once');

      clearTimeout(timer);
      timer = setTimeout(() => {
        w.classList.remove('glitch-once');
      }, 380);
    });

    w.addEventListener('mouseleave', () => {
      hasGlitched = false;
      w.classList.remove('glitch-once');
      clearTimeout(timer);
    });
  });
}

// ==============================================================================
// 15. THEME TOGGLE WITH ALL-TEXT SPIDER-VERSE GLITCH BURST
// ==============================================================================
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const toggleLabel = document.getElementById('theme-toggle-label');
  const glitchOverlay = document.getElementById('screen-glitch');

  const savedTheme = localStorage.getItem('portfolio_theme') || 'noir';
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (toggleLabel) toggleLabel.textContent = savedTheme === 'noir' ? 'noir' : 'cream';

  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'noir';
    const nextTheme = currentTheme === 'noir' ? 'cream' : 'noir';

    // Play richer glitch burst sound
    playGlitchSFX(1.6);

    if (glitchOverlay) {
      glitchOverlay.classList.remove('active');
      void glitchOverlay.offsetWidth;
      glitchOverlay.classList.add('active');
    }

    const allWords = document.querySelectorAll('.glitch-word');
    allWords.forEach((word) => {
      const stagger = (Math.random() * 0.12).toFixed(3);
      word.style.animationDelay = `${stagger}s`;
      word.classList.remove('theme-burst-glitch');
      void word.offsetWidth;
      word.classList.add('theme-burst-glitch');
    });

    setTimeout(() => {
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('portfolio_theme', nextTheme);
      if (toggleLabel) toggleLabel.textContent = nextTheme === 'noir' ? 'noir' : 'cream';
    }, 100);

    setTimeout(() => {
      if (glitchOverlay) glitchOverlay.classList.remove('active');
      allWords.forEach(word => {
        word.classList.remove('theme-burst-glitch');
        word.style.animationDelay = '0s';
      });
    }, 750);
  });
}

// ==============================================================================
// 16. CUSTOM BESPOKE NOIR CURSOR
// ==============================================================================
function initCustomCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  const glow = document.getElementById('cursor-glow');

  if (!dot || !ring) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    if (glow) {
      glow.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    }
  });

  function renderCursor() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;

    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(renderCursor);
  }
  renderCursor();

  function addInteractiveListeners() {
    const interactives = document.querySelectorAll(
      'a, button, .btn, .skill-pill, .social-chip, .portrait-card, .metric-card, .project-card, .pub-card, .achievement-card, .glitch-word, .theme-toggle, .sound-toggle, .collage-item, .outside-work-trigger'
    );

    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('active'));
      el.addEventListener('mouseleave', () => ring.classList.remove('active'));
    });
  }

  addInteractiveListeners();
  setTimeout(addInteractiveListeners, 600);
}

// Micro-interaction: Live Timezone Clock (Lowercase)
function initLiveClock(timeZone) {
  const clockEl = document.getElementById('live-time-display');
  if (!clockEl) return;

  function update() {
    try {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', {
        timeZone: timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }).toLowerCase();
      clockEl.textContent = `${timeStr} ist ↗`;
    } catch (e) {
      clockEl.textContent = 'bangalore, in ↗';
    }
  }

  update();
  setInterval(update, 1000);
}

// Micro-interaction: Copy Email with Toast Feedback
function initCopyActions(email) {
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg = 'email copied to clipboard') {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => {
        playGlitchSFX(0.7);
        showToast();
      });
    } else {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        playGlitchSFX(0.7);
        showToast();
      } catch (err) {
        console.error('Copy fallback failed', err);
      }
      document.body.removeChild(textArea);
    }
  }

  const copyBtn = document.getElementById('btn-copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const emailToCopy = (userConfig?.personal?.email || email).toLowerCase();
      copyText(emailToCopy);
    });
  }

  const copyBtnBottom = document.getElementById('btn-copy-email-bottom');
  if (copyBtnBottom) {
    copyBtnBottom.addEventListener('click', () => {
      const emailToCopy = (userConfig?.personal?.email || email).toLowerCase();
      copyText(emailToCopy);
    });
  }
}

// Navbar scroll subtle elevation
function initNavbarScroll() {
  const header = document.getElementById('navbar');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

// Subtle Staggered Fade-in on Scroll
function initScrollAnimations() {
  const elements = document.querySelectorAll('.section-fade');
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
}

// Boot application on DOM ready
document.addEventListener('DOMContentLoaded', loadPortfolio);
