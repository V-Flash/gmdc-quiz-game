/* =====================================================================
 * GMDC MINERAL & ENERGY CHALLENGE — MAIN GAME ENGINE
 * Loads configuration from data/config.js and questions from data/questions.js.
 * Uses classic script tags (no ES modules) so index.html works offline by
 * double-clicking directly over file:// without needing a local server!
 * ===================================================================== */

(() => {
  'use strict';

  const CFG = window.GMDC_CONFIG || {};
  const I18N = window.GMDC_I18N || { en: {}, gu: {} };
  const Q_BANK = window.GMDC_QUESTIONS || { primary: [], backup: [] };
  const Sound = window.GMDCSound;
  const Store = window.GMDCStorage;

  const ADMIN_ID = String(CFG.adminId || 'admin').trim();
  const ADMIN_PASSCODE = String(CFG.adminPassword || 'gmdc2026').trim();
  const LANG_STORAGE_KEY = (CFG.storageKeys && CFG.storageKeys.language) || 'gmdc_kbc_lang_v1';
  const QUESTION_TIME_LIMIT = Number(CFG.questionTimeSeconds) || 30;
  const MAX_NAME_LEN = Number(CFG.maxNameLength) || 24;
  const AUTO_ADVANCE_MS = Number(CFG.autoAdvanceMs) || 6200;
  const CELEBRATION_ACCURACY = Number(CFG.celebrationAccuracy) || 60;
  const MILESTONE_POINTS = Array.isArray(CFG.milestonePoints) && CFG.milestonePoints.length === 10
    ? CFG.milestonePoints
    : [200, 300, 500, 700, 800, 1000, 1200, 1500, 1800, 2000];
  const MAX_TOTAL_PTS = MILESTONE_POINTS.reduce((a, b) => a + b, 0);
  const TIMER_CIRCUMFERENCE = 2 * Math.PI * 34;

  function loadInitialLanguage() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'gu') return saved;
    } catch (e) {}
    return CFG.defaultLanguage === 'gu' ? 'gu' : 'en';
  }

  /* ----------------------------------------------------------------
     INLINE SVG ICONS (Guaranteed Crisp Offline & Online)
     ---------------------------------------------------------------- */
  const ICONS = {
    'trophy': '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    'volume-2': '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    'volume-x': '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
    'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    'delete': '<path d="M20 5H9l-7 7 7 7h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z"/><line x1="18" x2="12" y1="9" y2="15"/><line x1="12" x2="18" y1="9" y2="15"/>',
    'play': '<polygon points="6 3 20 12 6 21 6 3"/>',
    'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'layers': '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'award': '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
    'list-checks': '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
    'zap': '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
    'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'unlock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
    'eye': '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
    'file-spreadsheet': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    'trash-2': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'check-circle-2': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    'x-circle': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>'
  };

  function svgIcon(name, size = 16, cls = '') {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function hydrateIcons() {
    document.querySelectorAll('[data-icon]').forEach(el => {
      el.innerHTML = svgIcon(el.getAttribute('data-icon'), 15);
    });
  }

  /* ----------------------------------------------------------------
     AMBIENT STUDIO MINERAL PARTICLES
     ---------------------------------------------------------------- */
  function startAmbientParticles() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0;
    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const colors = ['rgba(208,167,108,', 'rgba(105,194,0,', 'rgba(117,97,69,'];
    const dots = Array.from({ length: 24 }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: 1.5 + Math.random() * 2.5,
      vy: -0.14 - Math.random() * 0.22, vx: (Math.random() - 0.5) * 0.14,
      a: 0.18 + Math.random() * 0.28, col: colors[Math.floor(Math.random() * colors.length)]
    }));

    (function frame() {
      ctx.clearRect(0, 0, w, h);
      dots.forEach(d => {
        d.y += d.vy; d.x += d.vx;
        if (d.y < -10) { d.y = h + 10; d.x = Math.random() * w; }
        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `${d.col}${d.a})`; ctx.fill();
      });
      requestAnimationFrame(frame);
    })();
  }

  /* ----------------------------------------------------------------
     GAME STATE
     ---------------------------------------------------------------- */
  const state = {
    lang: loadInitialLanguage(),
    screen: 'welcome',
    playerName: '',
    currentRecordId: null,
    quizQuestions: [],
    backupPool: [],
    qIndex: 0,
    score: 0,
    correctCount: 0,
    totalTimeSec: 0,
    questionStartTs: 0,
    timeLeft: QUESTION_TIME_LIMIT,
    timerInterval: null,
    elapsedInterval: null,
    locked: false,
    flipInProgress: false,
    eliminatedIndices: new Set(),
    lifelines: { fifty: false, change: false, double: false },
    usedLifelinesList: [],
    doubleTapActive: false,
    doubleTapAttemptsUsed: 0,
    changedCurrent: false,
    qStatusKey: 'qStatusDefault',
    lastFeedback: null,
    lastResult: null,
    history: [],
    autoAdvanceTimeout: null,
    adminUnlocked: false,
    clearConfirmTimer: null,
    secretTapCount: 0,
    secretTapTimer: null
  };

  /* ----------------------------------------------------------------
     DOM REFS
     ---------------------------------------------------------------- */
  const $ = id => document.getElementById(id);
  const els = {
    screens: { welcome: $('screen-welcome'), quiz: $('screen-quiz'), result: $('screen-result') },
    headerBrandBtn: $('header-brand-btn'),
    headerLbBtn: $('header-leaderboard-btn'),
    headerPlayerCount: $('header-player-count'),
    soundToggleBtn: $('sound-toggle-btn'),
    soundIconSlot: $('sound-icon-slot'),
    soundLabel: $('sound-label'),
    secretFooterTrigger: $('secret-footer-trigger'),

    // Screen 1
    nameHidden: $('player-name-hidden'),
    nameDisplayBox: $('name-display-box'),
    nameDisplayText: $('name-display-text'),
    namePlaceholder: $('name-placeholder'),
    nameQuickClear: $('name-quick-clear'),
    nameCharCount: $('name-char-count'),
    kpRow1: $('kp-row-1'),
    kpRow2: $('kp-row-2'),
    kpRow3: $('kp-row-3'),
    touchKeypad: $('touch-keypad'),
    startQuizBtn: $('start-quiz-btn'),
    viewLbBtn: $('view-leaderboard-btn'),
    welcomeLbBadge: $('welcome-lb-badge'),

    // Screen 2
    quizPlayerAvatar: $('quiz-player-avatar'),
    quizPlayerName: $('quiz-player-name'),
    quizScorePill: $('quiz-score-pill'),
    quizQNum: $('quiz-q-num'),
    quizElapsedLive: $('quiz-elapsed-live'),
    ll5050: $('lifeline-5050'),
    llChange: $('lifeline-change'),
    llDouble: $('lifeline-double'),
    doubleTapBanner: $('double-tap-banner'),
    doubleTapBannerText: $('double-tap-banner-text'),
    mobileLadderStrip: $('mobile-ladder-strip'),
    desktopLadder: $('desktop-milestone-ladder'),
    ladderScoreTotal: $('ladder-score-total'),
    ladderMaxTotal: $('ladder-max-total'),
    ladderAccuracyChip: $('ladder-accuracy-chip'),
    questionCard: $('question-card'),
    qCategoryBadge: $('q-category-badge'),
    qValueBadge: $('q-value-badge'),
    qChangedBadge: $('q-changed-badge'),
    qStatusCaption: $('q-status-caption'),
    timerWrapper: $('timer-wrapper'),
    timerRing: $('timer-ring'),
    timerText: $('timer-text'),
    questionText: $('question-text'),
    optionsGrid: $('options-grid'),
    feedbackBox: $('answer-feedback-box'),
    feedbackIconWrap: $('feedback-icon-wrap'),
    feedbackTitle: $('feedback-title'),
    feedbackFact: $('feedback-fact'),
    nextBtn: $('next-question-btn'),
    nextBtnLabel: $('next-btn-label'),
    autoAdvanceBar: $('auto-advance-bar'),

    // Screen 3
    resultHeroCard: $('result-hero-card'),
    resultTierBadge: $('result-tier-badge'),
    resultPlayerName: $('result-player-name'),
    resultSubtitle: $('result-subtitle'),
    statScore: $('stat-score'),
    statScoreMax: $('stat-score-max'),
    statAccuracy: $('stat-accuracy'),
    statCorrectCount: $('stat-correct-count'),
    statTime: $('stat-time'),
    statRankSummary: $('stat-rank-summary'),
    statLifelinesCount: $('stat-lifelines-count'),
    statLifelinesList: $('stat-lifelines-list'),
    reviewToggle: $('result-review-toggle'),
    reviewPanel: $('answer-review-panel'),
    reviewList: $('answer-review-list'),
    playAgainBtn: $('play-again-btn'),
    topPodiumCard: $('top-podium-card'),
    topPodiumGrid: $('top-podium-grid'),
    lbBackWelcomeBtn: $('lb-back-welcome-btn'),
    lbEmptyPlayBtn: $('lb-empty-play-btn'),
    lbTotalEntries: $('lb-total-entries'),
    lbTbody: $('leaderboard-tbody'),
    lbEmpty: $('leaderboard-empty'),

    // Modals & Hidden Admin
    confirmHomeModal: $('confirm-home-modal'),
    confirmHomeCancel: $('confirm-home-cancel'),
    confirmHomeProceed: $('confirm-home-proceed'),
    adminDrawer: $('admin-drawer'),
    adminCloseBtn: $('admin-close-btn'),
    adminLockView: $('admin-lock-view'),
    adminUnlockedView: $('admin-unlocked-view'),
    adminLoginForm: $('admin-login-form'),
    adminIdInput: $('admin-id-input'),
    adminPwInput: $('admin-password-input'),
    adminPwToggle: $('admin-pw-toggle'),
    adminPwError: $('admin-pw-error'),
    adminStatCount: $('admin-stat-count'),
    adminStatHigh: $('admin-stat-high'),
    adminStatAvg: $('admin-stat-avg'),
    adminStatAvgTime: $('admin-stat-avgtime'),
    exportXlsxBtn: $('export-xlsx-btn'),
    exportCsvBtn: $('export-csv-btn'),
    adminSeedDemoBtn: $('admin-seed-demo-btn'),
    adminRecordsPreview: $('admin-records-preview'),
    clearDataBtn: $('clear-data-btn'),
    clearDataLabel: $('clear-data-label'),
    clearConfirmHint: $('clear-confirm-hint'),
    adminLockBtn: $('admin-lock-btn'),
    confettiCanvas: $('confetti-canvas')
  };

  /* ----------------------------------------------------------------
     HELPERS
     ---------------------------------------------------------------- */
  const escapeHtml = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

  function formatDate(ts) {
    if (!ts) return '—';
    return new Date(ts).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true });
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || (I18N.en && I18N.en[key]) || key;
  }

  function qField(q, field) {
    if (!q) return '';
    if (state.lang === 'gu' && q[field + '_gu']) return q[field + '_gu'];
    return q[field];
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      const isAct = btn.getAttribute('data-lang-btn') === state.lang;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });
    updateSoundUI();
    if (els.ladderMaxTotal) els.ladderMaxTotal.textContent = `${MAX_TOTAL_PTS.toLocaleString('en-IN')} ${t('pts')}`;

    if (state.screen === 'quiz' && state.quizQuestions[state.qIndex]) {
      const q = state.quizQuestions[state.qIndex];
      const pts = MILESTONE_POINTS[state.qIndex];
      els.qCategoryBadge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-[#69C200]"></span>${escapeHtml(qField(q, 'category'))}`;
      els.qValueBadge.textContent = `${pts.toLocaleString('en-IN')} ${t('pts')}`;
      els.questionText.textContent = qField(q, 'text');
      els.qStatusCaption.textContent = t(state.qStatusKey || 'qStatusDefault');
      const opts = qField(q, 'options');
      els.optionsGrid.querySelectorAll('button[data-opt-idx]').forEach(btn => {
        const idx = Number(btn.getAttribute('data-opt-idx'));
        const span = btn.querySelector('.opt-text-label');
        if (span && opts[idx] !== undefined) span.textContent = opts[idx];
      });
      if (!els.doubleTapBanner.classList.contains('hidden')) {
        els.doubleTapBannerText.textContent = state.doubleTapAttemptsUsed > 0 ? t('doubleActive2') : t('doubleActive1');
      }
      if (state.lastFeedback && !els.feedbackBox.classList.contains('hidden')) {
        const fb = state.lastFeedback;
        const correctLabel = opts[q.answer];
        els.feedbackTitle.textContent = fb.isCorrect
          ? `${t('correctPrefix')} +${fb.pts.toLocaleString('en-IN')} ${t('pts')}`
          : `${fb.timedOut ? t('timeUpPrefix') : t('wrongPrefix')} ${correctLabel}`;
        els.feedbackFact.textContent = qField(q, 'fact');
        els.nextBtnLabel.textContent = state.qIndex === 9 ? t('viewResults') : t('nextQuestion');
      }
      renderLadders();
    } else if (state.screen === 'result') {
      if (state.lastResult && !els.resultHeroCard.classList.contains('hidden')) renderResultHero(state.lastResult);
      renderReviewList();
      renderLeaderboard();
    }
  }

  function setLanguage(lang) {
    if (lang !== 'en' && lang !== 'gu') return;
    if (state.lang === lang) return;
    state.lang = lang;
    try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) {}
    Sound.unlock();
    Sound.uiClick();
    applyLanguage();
  }

  function initialsOf(name) {
    const parts = String(name || 'GM').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'GM';
    const a = Array.from(parts[0]);
    if (parts.length === 1) return a.slice(0, 2).join('').toUpperCase();
    const b = Array.from(parts[parts.length - 1]);
    return (a[0] + b[0]).toUpperCase();
  }

  function showToast(message, variant = 'info') {
    const styles = {
      info: 'bg-[#241C13] border-[#D5B074]/50 text-[#F5EFE6]',
      success: 'bg-[#4C8E00] border-[#82E016]/60 text-white',
      warning: 'bg-[#8F6522] border-[#F0D6A6]/60 text-white',
      error: 'bg-rose-700 border-rose-400/50 text-white'
    };
    const el = document.createElement('div');
    el.className = `px-4 py-2.5 rounded-xl border shadow-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all duration-300 ease-stage ${styles[variant] || styles.info}`;
    el.style.opacity = '0';
    el.style.transform = 'translateY(10px)';
    el.textContent = message;
    $('toast-container').appendChild(el);
    requestAnimationFrame(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; });
    setTimeout(() => {
      el.style.opacity = '0'; el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 300);
    }, 2800);
  }

  function switchScreen(target) {
    Object.entries(els.screens).forEach(([k, node]) => {
      if (k === target) {
        node.classList.add('active');
        requestAnimationFrame(() => requestAnimationFrame(() => node.classList.add('visible')));
      } else {
        node.classList.remove('visible', 'active');
      }
    });
    state.screen = target;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateSoundUI() {
    const muted = Sound.isMuted();
    els.soundIconSlot.innerHTML = svgIcon(muted ? 'volume-x' : 'volume-2', 15, muted ? 'text-[#D5B074]/50' : 'text-[#82E016]');
    els.soundLabel.textContent = muted ? t('muted') : t('soundOn');
    els.soundToggleBtn.setAttribute('aria-pressed', String(muted));
  }

  function syncPlayerCounts() {
    const count = Store.load().length;
    els.headerPlayerCount.textContent = count;
    els.welcomeLbBadge.textContent = count;
  }

  /* ----------------------------------------------------------------
     KEYPAD
     ---------------------------------------------------------------- */
  function buildKeypad() {
    const r1 = ['Q','W','E','R','T','Y','U','I','O','P'];
    const r2 = ['A','S','D','F','G','H','J','K','L'];
    const r3 = ['Z','X','C','V','B','N','M'];
    const make = ch => `<button type="button" data-key="${ch}" class="podium-key h-10 sm:h-11 rounded-xl font-display font-bold text-sm sm:text-base flex items-center justify-center cursor-pointer">${ch}</button>`;
    els.kpRow1.innerHTML = r1.map(make).join('');
    els.kpRow2.innerHTML = r2.map(make).join('');
    els.kpRow3.innerHTML = `
      <div class="w-[6%] sm:w-[7%] shrink-0"></div>
      <div class="flex-1 grid grid-cols-7 gap-1 sm:gap-1.5">${r3.map(make).join('')}</div>
      <button type="button" data-key="BACKSPACE" class="podium-key podium-key-util w-[14%] sm:w-[13%] h-10 sm:h-11 rounded-xl flex items-center justify-center cursor-pointer shrink-0" aria-label="Backspace">
        ${svgIcon('delete', 17)}
      </button>
    `;
  }

  function setNameValue(val) {
    const cleaned = val
      .replace(/[a-z]/g, ch => ch.toUpperCase())
      .replace(/[^A-Z\u0A80-\u0AFF\s]/g, '')
      .replace(/^\s+/, '')
      .replace(/\s{2,}/g, ' ')
      .slice(0, MAX_NAME_LEN);
    state.playerName = cleaned;
    els.nameHidden.value = cleaned;
    els.nameDisplayText.textContent = cleaned;
    els.nameCharCount.textContent = `${cleaned.length} / ${MAX_NAME_LEN}`;
    const hasAny = cleaned.length > 0;
    els.namePlaceholder.classList.toggle('hidden', hasAny);
    els.nameQuickClear.classList.toggle('hidden', !hasAny);
    els.nameQuickClear.classList.toggle('flex', hasAny);
    els.startQuizBtn.disabled = cleaned.trim().length < 2;
  }

  function handleKeyAction(key) {
    Sound.unlock();
    if (key === 'CLEAR') { Sound.keyTick(true); setNameValue(''); }
    else if (key === 'BACKSPACE') { Sound.keyTick(true); setNameValue(state.playerName.slice(0, -1)); }
    else if (key === 'SPACE') { Sound.keyTick(false); if (state.playerName.length > 0 && !state.playerName.endsWith(' ')) setNameValue(state.playerName + ' '); }
    else if (/^[A-Z]$/.test(key)) { Sound.keyTick(false); setNameValue(state.playerName + key); }
  }

  function flashVirtualKey(keyChar) {
    const btn = els.touchKeypad.querySelector(`[data-key="${keyChar}"]`);
    if (!btn) return;
    btn.classList.add('is-pressed');
    setTimeout(() => btn.classList.remove('is-pressed'), 110);
  }

  /* ----------------------------------------------------------------
     QUIZ ENGINE & LIFELINES
     ---------------------------------------------------------------- */
  function clearTimers() {
    if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
    if (state.elapsedInterval) { clearInterval(state.elapsedInterval); state.elapsedInterval = null; }
    if (state.autoAdvanceTimeout) { clearTimeout(state.autoAdvanceTimeout); state.autoAdvanceTimeout = null; }
  }

  function startQuiz() {
    const cleanName = state.playerName.trim();
    if (cleanName.length < 2) { showToast(t('toastMinLetters'), 'warning'); return; }
    if (!Q_BANK.primary || Q_BANK.primary.length < 10) {
      showToast('Please ensure data/questions.js has 10 primary questions.', 'error');
      return;
    }

    Sound.unlock();
    Sound.uiClick();
    clearTimers();

    state.playerName = cleanName;
    state.currentRecordId = null;
    state.lastResult = null;
    state.lastFeedback = null;
    state.quizQuestions = Q_BANK.primary.slice(0, 10).map(q => ({
      ...q,
      options: [...q.options],
      ...(q.options_gu ? { options_gu: [...q.options_gu] } : {})
    }));
    state.backupPool = (Q_BANK.backup || []).map(q => ({
      ...q,
      options: [...q.options],
      ...(q.options_gu ? { options_gu: [...q.options_gu] } : {})
    }));
    state.qIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.totalTimeSec = 0;
    state.lifelines = { fifty: false, change: false, double: false };
    state.usedLifelinesList = [];
    state.doubleTapActive = false;
    state.doubleTapAttemptsUsed = 0;
    state.history = [];

    els.quizPlayerAvatar.textContent = initialsOf(cleanName);
    els.quizPlayerName.textContent = cleanName;
    if (els.ladderMaxTotal) els.ladderMaxTotal.textContent = `${MAX_TOTAL_PTS.toLocaleString('en-IN')} ${t('pts')}`;
    updateLifelineButtons();
    renderLadders();
    switchScreen('quiz');
    loadQuestion();
  }

  function updateLifelineButtons() {
    const busy = state.locked || state.flipInProgress;
    els.ll5050.disabled = state.lifelines.fifty || busy;
    els.ll5050.classList.toggle('is-used', state.lifelines.fifty);

    els.llChange.disabled = state.lifelines.change || busy || state.backupPool.length === 0 || state.doubleTapAttemptsUsed > 0;
    els.llChange.classList.toggle('is-used', state.lifelines.change);

    els.llDouble.classList.toggle('is-active', state.doubleTapActive);
    els.llDouble.classList.toggle('is-used', state.lifelines.double && !state.doubleTapActive);
    els.llDouble.disabled = (state.lifelines.double && !state.doubleTapActive) || state.doubleTapActive || busy;
  }

  function renderLadders() {
    let desktopHtml = '';
    for (let i = 9; i >= 0; i--) {
      const pts = MILESTONE_POINTS[i];
      const hist = state.history[i];
      const isCurrent = i === state.qIndex && !hist;
      const isMilestone = i === 4 || i === 9;
      let rowCls = isMilestone
        ? 'border-[#D5B074]/40 text-[#F0D6A6] bg-[#756146]/18'
        : 'border-white/10 text-[#f5ebd9]/85 bg-white/[0.04]';
      let badge = `<span class="w-5 h-5 rounded-md bg-white/10 text-[10px] font-bold flex items-center justify-center tabular-nums">${i + 1}</span>`;

      if (isCurrent) {
        rowCls = 'border-[#82E016] bg-gradient-to-r from-[#69C200]/35 via-[#D5B074]/22 to-transparent text-white shadow-[0_0_16px_rgba(105,194,0,0.28)]';
        badge = `<span class="w-5 h-5 rounded-md bg-[#69C200] text-[#0E1803] text-[10px] font-black flex items-center justify-center tabular-nums">${i + 1}</span>`;
      } else if (hist && hist.isCorrect) {
        rowCls = 'border-[#69C200]/35 bg-[#69C200]/14 text-[#A9FF3E]';
        badge = `<span class="w-5 h-5 rounded-md bg-[#69C200] text-[#0E1803] flex items-center justify-center">${svgIcon('check', 12)}</span>`;
      } else if (hist && !hist.isCorrect) {
        rowCls = 'border-rose-400/25 bg-rose-500/12 text-rose-300/80';
        badge = `<span class="w-5 h-5 rounded-md bg-rose-600/80 text-white flex items-center justify-center">${svgIcon('x', 11)}</span>`;
      }

      desktopHtml += `
        <li class="flex items-center justify-between px-2.5 py-2 rounded-xl border text-xs transition-all ${rowCls}">
          <div class="flex items-center gap-2.5">
            ${badge}
            <span class="font-semibold">${isMilestone ? (i === 9 ? t('grandFinaleWord') : t('milestoneWord')) : t('stageWord') + ' ' + (i + 1)}</span>
          </div>
          <span class="font-display font-extrabold tabular-nums">${pts.toLocaleString('en-IN')}</span>
        </li>
      `;
    }
    els.desktopLadder.innerHTML = desktopHtml;
    els.ladderScoreTotal.textContent = `${state.score.toLocaleString('en-IN')} ${t('pts')}`;
    els.ladderAccuracyChip.textContent = `${state.correctCount}/${state.history.length}`;
    els.quizScorePill.textContent = `${state.score.toLocaleString('en-IN')} ${t('pts')}`;

    els.mobileLadderStrip.innerHTML = MILESTONE_POINTS.map((pts, i) => {
      const hist = state.history[i];
      const isCurrent = i === state.qIndex && !hist;
      let cls = 'bg-white/10 text-[#D5B074]/80 border-[#D5B074]/20';
      if (isCurrent) cls = 'bg-[#69C200] text-[#0E1803] border-[#96F226] font-black shadow-sm';
      else if (hist && hist.isCorrect) cls = 'bg-[#4C8E00] text-white border-[#69C200]';
      else if (hist && !hist.isCorrect) cls = 'bg-rose-600/80 text-white border-rose-400';
      return `<span class="inline-flex items-center justify-center px-2.5 h-7 rounded-lg border text-[11px] font-bold tabular-nums shrink-0 ${cls}">Q${i + 1}</span>`;
    }).join('');
  }

  function updateTimerVisual() {
    const ratio = Math.max(0, state.timeLeft / QUESTION_TIME_LIMIT);
    els.timerRing.style.strokeDashoffset = TIMER_CIRCUMFERENCE * (1 - ratio);
    els.timerText.textContent = Math.max(0, Math.ceil(state.timeLeft));

    if (state.timeLeft > QUESTION_TIME_LIMIT * 0.5) {
      els.timerRing.style.stroke = '#69C200';
      els.timerText.className = 'font-display font-black text-2xl sm:text-[26px] text-white tabular-nums';
      els.timerWrapper.classList.remove('timer-urgent');
    } else if (state.timeLeft > 10) {
      els.timerRing.style.stroke = '#D5B074';
      els.timerText.className = 'font-display font-black text-2xl sm:text-[26px] text-[#F0D6A6] tabular-nums';
      els.timerWrapper.classList.remove('timer-urgent');
    } else {
      els.timerRing.style.stroke = '#E11D48';
      els.timerText.className = 'font-display font-black text-2xl sm:text-[26px] text-rose-400 tabular-nums';
      els.timerWrapper.classList.add('timer-urgent');
    }
  }

  function startQuestionTimer(initialRemaining = QUESTION_TIME_LIMIT) {
    if (state.timerInterval) clearInterval(state.timerInterval);
    if (state.elapsedInterval) clearInterval(state.elapsedInterval);

    state.timeLeft = initialRemaining;
    state.questionStartTs = Date.now() - (QUESTION_TIME_LIMIT - initialRemaining) * 1000;
    updateTimerVisual();
    let lastTickSec = Math.ceil(initialRemaining);

    state.timerInterval = setInterval(() => {
      if (state.locked) return;
      state.timeLeft = Math.max(0, QUESTION_TIME_LIMIT - (Date.now() - state.questionStartTs) / 1000);
      updateTimerVisual();

      const wholeSec = Math.ceil(state.timeLeft);
      if (wholeSec <= 10 && wholeSec > 0 && wholeSec < lastTickSec) {
        lastTickSec = wholeSec;
        Sound.timerTick(wholeSec);
      }
      if (state.timeLeft <= 0) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
        handleTimeOut();
      }
    }, 100);

    state.elapsedInterval = setInterval(() => {
      if (state.locked) return;
      els.quizElapsedLive.textContent = Store.formatTime(
        state.totalTimeSec + Math.min(QUESTION_TIME_LIMIT, (Date.now() - state.questionStartTs) / 1000)
      );
    }, 250);
  }

  function loadQuestion(isChanged = false) {
    if (state.autoAdvanceTimeout) { clearTimeout(state.autoAdvanceTimeout); state.autoAdvanceTimeout = null; }

    const q = state.quizQuestions[state.qIndex];
    const pts = MILESTONE_POINTS[state.qIndex];

    state.locked = false;
    state.flipInProgress = false;
    state.eliminatedIndices.clear();
    state.doubleTapActive = false;
    state.doubleTapAttemptsUsed = 0;
    state.qStatusKey = 'qStatusDefault';
    state.lastFeedback = null;
    if (!isChanged) state.changedCurrent = false;

    els.doubleTapBanner.classList.add('hidden');
    els.quizQNum.textContent = state.qIndex + 1;
    els.qCategoryBadge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-[#69C200]"></span>${escapeHtml(qField(q, 'category'))}`;
    els.qValueBadge.textContent = `${pts.toLocaleString('en-IN')} ${t('pts')}`;
    els.qChangedBadge.classList.toggle('hidden', !state.changedCurrent);
    els.qStatusCaption.textContent = t('qStatusDefault');
    els.questionText.textContent = qField(q, 'text');
    els.feedbackBox.classList.add('hidden');
    els.autoAdvanceBar.style.transition = 'none';
    els.autoAdvanceBar.style.width = '100%';

    const letters = ['A', 'B', 'C', 'D'];
    const opts = qField(q, 'options');
    els.optionsGrid.innerHTML = opts.map((opt, idx) => `
      <div class="kbc-wire-bg">
        <button type="button" data-opt-idx="${idx}" class="kbc-opt-outer focus:outline-none">
          <div class="kbc-opt-inner">
            <span class="kbc-opt-letter">${letters[idx]}</span>
            <span class="opt-text-label font-display font-semibold text-sm sm:text-[15.5px] leading-snug text-[#FAF6EE] flex-1">${escapeHtml(opt)}</span>
          </div>
        </button>
      </div>
    `).join('');

    updateLifelineButtons();
    renderLadders();
    startQuestionTimer(QUESTION_TIME_LIMIT);
  }

  function selectAnswer(idx) {
    if (state.locked || state.flipInProgress || state.eliminatedIndices.has(idx)) return;
    state.locked = true;
    updateLifelineButtons();

    const buttons = [...els.optionsGrid.querySelectorAll('button[data-opt-idx]')];
    buttons.forEach(b => { b.disabled = true; });
    const chosenBtn = buttons[idx];
    if (chosenBtn) chosenBtn.classList.add('state-locked');
    state.qStatusKey = state.doubleTapActive && state.doubleTapAttemptsUsed === 0 ? 'qStatusChecking1' : 'qStatusLocking';
    els.qStatusCaption.textContent = t(state.qStatusKey);
    Sound.lockIn();

    const q = state.quizQuestions[state.qIndex];
    const isCorrect = idx === q.answer;
    const pts = MILESTONE_POINTS[state.qIndex];
    const lockStartTs = Date.now();

    setTimeout(() => {
      if (chosenBtn) chosenBtn.classList.remove('state-locked');

      // Double Tap: 1st Pick Wrong -> Allow 2nd Pick
      if (!isCorrect && state.doubleTapActive && state.doubleTapAttemptsUsed === 0) {
        state.doubleTapAttemptsUsed = 1;
        state.eliminatedIndices.add(idx);
        if (chosenBtn) { chosenBtn.classList.add('state-wrong'); chosenBtn.style.opacity = '0.52'; }
        buttons.forEach((b, i) => { if (!state.eliminatedIndices.has(i)) b.disabled = false; });

        state.questionStartTs += Date.now() - lockStartTs;
        const rem = Math.max(0, QUESTION_TIME_LIMIT - (Date.now() - state.questionStartTs) / 1000);
        if (rem < 10) startQuestionTimer(10);

        els.doubleTapBanner.classList.remove('hidden');
        els.doubleTapBannerText.textContent = t('doubleActive2');
        state.qStatusKey = 'qStatusDoubleSecond';
        els.qStatusCaption.textContent = t('qStatusDoubleSecond');
        Sound.secondChance();
        showToast(t('toastDoubleMiss'), 'warning');

        state.locked = false;
        updateLifelineButtons();
        return;
      }

      // Final Answer Resolution
      const elapsedThisQ = Math.min(QUESTION_TIME_LIMIT, Math.max(0.5, (lockStartTs - state.questionStartTs) / 1000));
      state.totalTimeSec += elapsedThisQ;
      els.quizElapsedLive.textContent = Store.formatTime(state.totalTimeSec);
      if (state.timerInterval) { clearInterval(state.timerInterval); state.timerInterval = null; }
      if (state.elapsedInterval) { clearInterval(state.elapsedInterval); state.elapsedInterval = null; }
      els.timerWrapper.classList.remove('timer-urgent');

      state.doubleTapActive = false;
      els.doubleTapBanner.classList.add('hidden');
      updateLifelineButtons();

      buttons.forEach((btn, i) => {
        if (i === q.answer) btn.classList.add('state-correct');
        else if (i === idx && !isCorrect) btn.classList.add('state-wrong');
        else if (!btn.classList.contains('state-eliminated')) btn.classList.add('state-dimmed');
      });

      if (isCorrect) { state.score += pts; state.correctCount += 1; Sound.correct(); }
      else Sound.wrong();

      state.history.push({
        qNum: state.qIndex + 1,
        qRef: q,
        question: q.text,
        category: q.category,
        options: q.options,
        chosen: idx,
        correct: q.answer,
        isCorrect,
        timedOut: false,
        pointsAwarded: isCorrect ? pts : 0,
        timeTaken: elapsedThisQ,
        fact: q.fact
      });

      renderLadders();
      showAnswerFeedback(isCorrect, false, qField(q, 'fact'), qField(q, 'options')[q.answer], pts);
    }, 650);
  }

  function handleTimeOut() {
    if (state.locked) return;
    state.locked = true;
    state.doubleTapActive = false;
    els.doubleTapBanner.classList.add('hidden');
    updateLifelineButtons();

    state.totalTimeSec += QUESTION_TIME_LIMIT;
    els.quizElapsedLive.textContent = Store.formatTime(state.totalTimeSec);
    els.timerWrapper.classList.remove('timer-urgent');
    Sound.wrong();

    const q = state.quizQuestions[state.qIndex];
    const buttons = [...els.optionsGrid.querySelectorAll('button[data-opt-idx]')];
    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add('state-correct');
      else if (!btn.classList.contains('state-eliminated')) btn.classList.add('state-dimmed');
    });

    state.history.push({
      qNum: state.qIndex + 1,
      qRef: q,
      question: q.text,
      category: q.category,
      options: q.options,
      chosen: -1,
      correct: q.answer,
      isCorrect: false,
      timedOut: true,
      pointsAwarded: 0,
      timeTaken: QUESTION_TIME_LIMIT,
      fact: q.fact
    });

    renderLadders();
    showAnswerFeedback(false, true, qField(q, 'fact'), qField(q, 'options')[q.answer], MILESTONE_POINTS[state.qIndex]);
  }

  function showAnswerFeedback(isCorrect, timedOut, factText, correctLabel, pts) {
    state.lastFeedback = { isCorrect, timedOut, pts };
    els.feedbackBox.classList.remove('hidden', 'border-[#69C200]/70', 'border-rose-500/70');
    if (isCorrect) {
      els.feedbackBox.classList.add('border-[#69C200]/70');
      els.feedbackIconWrap.className = 'w-10 h-10 rounded-xl bg-[#69C200] text-[#0E1803] flex items-center justify-center shrink-0 mt-0.5 shadow-md';
      els.feedbackIconWrap.innerHTML = svgIcon('check-circle-2', 22);
      els.feedbackTitle.className = 'font-display font-black text-base sm:text-lg leading-tight text-[#98F52C]';
      els.feedbackTitle.textContent = `${t('correctPrefix')} +${pts.toLocaleString('en-IN')} ${t('pts')}`;
      state.qStatusKey = 'qStatusReadFact';
      els.qStatusCaption.textContent = t('qStatusReadFact');
    } else {
      els.feedbackBox.classList.add('border-rose-500/70');
      els.feedbackIconWrap.className = 'w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-md';
      els.feedbackIconWrap.innerHTML = svgIcon(timedOut ? 'clock' : 'x-circle', 22);
      els.feedbackTitle.className = 'font-display font-black text-base sm:text-lg leading-tight text-rose-300';
      els.feedbackTitle.textContent = `${timedOut ? t('timeUpPrefix') : t('wrongPrefix')} ${correctLabel}`;
      state.qStatusKey = 'qStatusNextLuck';
      els.qStatusCaption.textContent = t('qStatusNextLuck');
    }

    els.feedbackFact.textContent = factText;
    els.nextBtnLabel.textContent = state.qIndex === 9 ? t('viewResults') : t('nextQuestion');

    els.autoAdvanceBar.style.transition = 'none';
    els.autoAdvanceBar.style.width = '100%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      els.autoAdvanceBar.style.transition = `width ${AUTO_ADVANCE_MS - 200}ms linear`;
      els.autoAdvanceBar.style.width = '0%';
    }));
    state.autoAdvanceTimeout = setTimeout(advanceQuestion, AUTO_ADVANCE_MS);
  }

  function advanceQuestion() {
    if (state.autoAdvanceTimeout) { clearTimeout(state.autoAdvanceTimeout); state.autoAdvanceTimeout = null; }
    if (state.qIndex < 9) { state.qIndex += 1; loadQuestion(); }
    else finishQuiz();
  }

  function useFiftyFifty() {
    if (state.lifelines.fifty || state.locked || state.flipInProgress) return;
    state.lifelines.fifty = true;
    state.usedLifelinesList.push('50:50');
    Sound.lifeline();

    const q = state.quizQuestions[state.qIndex];
    const candidates = [0, 1, 2, 3].filter(i => i !== q.answer && !state.eliminatedIndices.has(i));
    candidates.sort(() => Math.random() - 0.5);
    const buttons = els.optionsGrid.querySelectorAll('button[data-opt-idx]');
    candidates.slice(0, 2).forEach(idx => {
      state.eliminatedIndices.add(idx);
      if (buttons[idx]) { buttons[idx].disabled = true; buttons[idx].classList.add('state-eliminated'); }
    });
    updateLifelineButtons();
    showToast(t('toastFifty'), 'warning');
  }

  function useChangeQuestion() {
    if (state.lifelines.change || state.locked || state.flipInProgress || state.doubleTapAttemptsUsed > 0 || state.backupPool.length === 0) return;
    state.lifelines.change = true;
    state.flipInProgress = true;
    state.usedLifelinesList.push('Change Question');
    Sound.lifeline();
    updateLifelineButtons();

    state.quizQuestions[state.qIndex] = state.backupPool.shift();
    state.changedCurrent = true;
    els.questionCard.classList.remove('flip-anim');
    void els.questionCard.offsetWidth;
    els.questionCard.classList.add('flip-anim');

    setTimeout(() => loadQuestion(true), 280);
    showToast(t('toastChange'), 'success');
  }

  function useDoubleTap() {
    if (state.lifelines.double || state.locked || state.flipInProgress) return;
    state.lifelines.double = true;
    state.doubleTapActive = true;
    state.doubleTapAttemptsUsed = 0;
    state.usedLifelinesList.push('Double Tap');
    Sound.lifeline();

    els.doubleTapBanner.classList.remove('hidden');
    els.doubleTapBannerText.textContent = t('doubleActive1');
    state.qStatusKey = 'qStatusDoubleStart';
    els.qStatusCaption.textContent = t('qStatusDoubleStart');
    updateLifelineButtons();
    showToast(t('toastDouble'), 'success');
  }

  /* ----------------------------------------------------------------
     RESULT, PODIUM & LEADERBOARD
     ---------------------------------------------------------------- */
  function renderResultHero(info) {
    const { record, accuracy, roundedTime, rank, totalCount } = info;
    els.resultPlayerName.textContent = record.name;
    els.statScore.textContent = record.score.toLocaleString('en-IN');
    if (els.statScoreMax) els.statScoreMax.textContent = `${t('outOf')} ${MAX_TOTAL_PTS.toLocaleString('en-IN')} ${t('pts')}`;
    els.statAccuracy.textContent = `${accuracy}%`;
    els.statCorrectCount.textContent = `${record.correct} ${t('ofTenCorrect')}`;
    els.statTime.textContent = Store.formatTime(roundedTime);
    els.statRankSummary.textContent = state.lang === 'gu'
      ? `રેન્ક #${rank} / ${totalCount}`
      : `Rank #${rank} of ${totalCount}`;
    els.statLifelinesCount.textContent = `${record.lifelinesUsed} / 3`;
    els.statLifelinesList.textContent = record.lifelinesUsed > 0 ? record.lifelinesDetail : t('noneUsed');

    let tier = t('tierRising');
    let sub = t('subRising');
    if (accuracy >= 80) { tier = t('tierMaestro'); sub = t('subMaestro'); }
    else if (accuracy >= 60) { tier = t('tierChampion'); sub = t('subChampion'); }
    else if (accuracy >= 40) { tier = t('tierExplorer'); sub = t('subExplorer'); }
    els.resultTierBadge.textContent = tier;
    els.resultSubtitle.textContent = sub;
  }

  function renderReviewList() {
    els.reviewList.innerHTML = state.history.map(item => {
      const q = item.qRef;
      const cat = q ? qField(q, 'category') : item.category;
      const text = q ? qField(q, 'text') : item.question;
      const opts = q ? qField(q, 'options') : item.options;
      return `
        <div class="rounded-2xl border p-3.5 text-xs ${item.isCorrect ? 'bg-[#69C200]/12 border-[#69C200]/40' : 'bg-rose-500/10 border-rose-400/35'}">
          <div class="flex items-start justify-between gap-2 mb-1">
            <span class="font-bold text-[#F0D6A6]">Q${item.qNum}. ${escapeHtml(cat)}</span>
            <span class="font-display font-extrabold tabular-nums shrink-0 ${item.isCorrect ? 'text-[#92EC25]' : 'text-rose-300'}">
              ${item.isCorrect ? '+' + item.pointsAwarded : (item.timedOut ? t('timeUpBadge') : '0 ' + t('pts'))}
            </span>
          </div>
          <p class="font-medium text-white leading-snug">${escapeHtml(text)}</p>
          <p class="mt-1.5 text-[#E8DECE]/90">
            <strong class="text-[#92EC25]">${escapeHtml(t('ansLabel'))}</strong> ${escapeHtml(opts[item.correct])}
            ${!item.isCorrect && item.chosen >= 0 ? ` &bull; <strong class="text-rose-300">${escapeHtml(t('youLabel'))}</strong> ${escapeHtml(opts[item.chosen])}` : ''}
          </p>
        </div>
      `;
    }).join('');
  }

  function finishQuiz() {
    clearTimers();
    const accuracy = Math.round((state.correctCount / 10) * 100);
    const roundedTime = Math.round(state.totalTimeSec);
    const record = {
      id: 'gmdc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      name: state.playerName,
      lang: state.lang.toUpperCase(),
      score: state.score,
      correct: state.correctCount,
      total: 10,
      accuracy,
      timeSec: roundedTime,
      lifelinesUsed: state.usedLifelinesList.length,
      lifelinesDetail: state.usedLifelinesList.length ? state.usedLifelinesList.join(', ') : 'None',
      timestamp: Date.now()
    };

    const entries = Store.load();
    entries.push(record);
    if (!Store.save(entries)) showToast('Storage limit reached. Export & clear old records.', 'error');
    state.currentRecordId = record.id;
    syncPlayerCounts();

    const sorted = Store.sort(entries);
    const rank = sorted.findIndex(e => e.id === record.id) + 1;
    state.lastResult = { record, accuracy, roundedTime, rank, totalCount: sorted.length };

    els.resultHeroCard.classList.remove('hidden');
    els.lbBackWelcomeBtn.classList.add('hidden');
    renderResultHero(state.lastResult);

    els.reviewPanel.classList.add('hidden');
    renderReviewList();

    renderLeaderboard();
    switchScreen('result');

    if (accuracy >= CELEBRATION_ACCURACY) { Sound.victory(); launchConfetti(); }
    else Sound.uiClick();
  }

  function openStandaloneLeaderboard() {
    Sound.unlock();
    Sound.uiClick();
    state.currentRecordId = null;
    els.resultHeroCard.classList.add('hidden');
    els.lbBackWelcomeBtn.classList.remove('hidden');
    renderLeaderboard();
    switchScreen('result');
  }

  function renderPodium(sorted) {
    if (sorted.length < 2) { els.topPodiumCard.classList.add('hidden'); return; }
    els.topPodiumCard.classList.remove('hidden');
    const top = [sorted[1], sorted[0], sorted[2] || null];
    const meta = [
      { h: 'h-20 sm:h-24', bar: 'from-[#C7BEB0] to-[#6E6557]', ring: 'border-[#E6DFD3]', label: '2nd' },
      { h: 'h-28 sm:h-32', bar: 'from-[#F0D6A6] via-[#D5B074] to-[#756146]', ring: 'border-[#82E016]', label: '1st' },
      { h: 'h-16 sm:h-20', bar: 'from-[#A57A4B] to-[#563C21]', ring: 'border-[#C89C57]', label: '3rd' }
    ];
    els.topPodiumGrid.innerHTML = top.map((p, idx) => {
      if (!p) return '<div></div>';
      const m = meta[idx];
      const isMe = state.currentRecordId && p.id === state.currentRecordId;
      return `
        <div class="flex flex-col items-center text-center">
          <div class="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#1C1610] border-2 ${m.ring} flex items-center justify-center font-display font-black text-sm sm:text-base text-white shadow-lg mb-2">${escapeHtml(initialsOf(p.name))}</div>
          <p class="font-display font-bold text-xs sm:text-sm text-white truncate max-w-full px-1">${escapeHtml(p.name)}${isMe ? ' ★' : ''}</p>
          <p class="text-[11px] font-extrabold text-[#82E016] tabular-nums mb-2">${Number(p.score).toLocaleString('en-IN')} ${t('pts')}</p>
          <div class="w-full ${m.h} rounded-t-2xl bg-gradient-to-b ${m.bar} border-t border-white/40 flex items-center justify-center shadow-lg">
            <span class="font-display font-black text-lg sm:text-2xl text-[#14100A]">${m.label}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderLeaderboard() {
    const sorted = Store.sort(Store.load());
    els.lbTotalEntries.textContent = `${sorted.length} ${sorted.length === 1 ? t('entryOne') : t('entryMany')}`;
    renderPodium(sorted);

    if (!sorted.length) {
      els.lbTbody.innerHTML = '';
      els.lbEmpty.classList.remove('hidden');
      return;
    }
    els.lbEmpty.classList.add('hidden');
    els.lbTbody.innerHTML = sorted.map((entry, idx) => {
      const rank = idx + 1;
      const isCurrent = state.currentRecordId && entry.id === state.currentRecordId;
      let rankBadge = `<span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/10 text-[#D5B074] font-display font-bold text-xs tabular-nums">${rank}</span>`;
      if (rank === 1) rankBadge = `<span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br from-[#F0D6A6] to-[#B88B44] text-[#14100A] font-display font-black text-xs shadow tabular-nums">1</span>`;
      else if (rank === 2) rankBadge = `<span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#E6DFD3] text-[#14100A] font-display font-black text-xs tabular-nums">2</span>`;
      else if (rank === 3) rankBadge = `<span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#A57A4B] text-white font-display font-black text-xs tabular-nums">3</span>`;

      return `
        <tr class="${isCurrent ? 'bg-[#69C200]/16 ring-2 ring-inset ring-[#82E016]/70' : 'hover:bg-white/[0.04]'} transition-colors">
          <td class="py-3.5 px-4 sm:px-6">${rankBadge}</td>
          <td class="py-3.5 px-4">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-display font-bold text-white">${escapeHtml(entry.name)}</span>
              ${isCurrent ? `<span class="px-2 py-0.5 rounded-full bg-[#69C200] text-[#0E1803] text-[10px] font-black uppercase tracking-wider">${escapeHtml(t('youBadge'))}</span>` : ''}
              ${entry.demo ? `<span class="px-1.5 py-0.5 rounded bg-white/10 text-[#D5B074]/80 text-[9px] font-bold uppercase tracking-wider">Demo</span>` : ''}
            </div>
          </td>
          <td class="py-3.5 px-4 text-right font-display font-extrabold text-[#F0D6A6] tabular-nums">
            ${Number(entry.score || 0).toLocaleString('en-IN')} <span class="text-[10px] text-[#D5B074]/70">${t('pts')}</span>
          </td>
          <td class="py-3.5 px-4 text-center hidden sm:table-cell">
            <span class="inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold tabular-nums ${entry.accuracy >= 70 ? 'bg-[#69C200]/20 text-[#92EC25]' : 'bg-white/10 text-[#E8DECE]'}">
              ${entry.accuracy}% (${entry.correct}/10)
            </span>
          </td>
          <td class="py-3.5 px-4 text-right font-semibold text-[#E8DECE] tabular-nums whitespace-nowrap">${Store.formatTime(entry.timeSec)}</td>
          <td class="py-3.5 px-4 text-xs text-[#D5B074]/85 hidden md:table-cell">${escapeHtml(entry.lifelinesDetail || 'None')}</td>
          <td class="py-3.5 px-4 sm:px-6 text-right text-xs text-[#D5B074]/65 tabular-nums hidden lg:table-cell whitespace-nowrap">${formatDate(entry.timestamp)}</td>
        </tr>
      `;
    }).join('');
  }

  function returnToWelcome() {
    clearTimers();
    state.currentRecordId = null;
    setNameValue('');
    syncPlayerCounts();
    switchScreen('welcome');
  }

  /* ----------------------------------------------------------------
     HIDDEN ORGANIZER ADMIN PANEL (ID + Password in data/config.js)
     ---------------------------------------------------------------- */
  function openAdminDrawer() {
    Sound.unlock();
    Sound.uiClick();
    els.adminPwError.classList.add('hidden');
    els.adminDrawer.classList.add('open');
    if (state.adminUnlocked) renderAdminDashboard();
    else {
      els.adminLockView.classList.remove('hidden');
      els.adminUnlockedView.classList.add('hidden');
      els.adminIdInput.value = '';
      els.adminPwInput.value = '';
      setTimeout(() => els.adminIdInput.focus(), 220);
    }
  }

  function closeAdminDrawer() {
    els.adminDrawer.classList.remove('open');
    resetClearConfirm();
  }

  function renderAdminDashboard() {
    els.adminLockView.classList.add('hidden');
    els.adminUnlockedView.classList.remove('hidden');

    const sorted = Store.sort(Store.load());
    const count = sorted.length;
    els.adminStatCount.textContent = count;
    els.adminStatHigh.textContent = (count ? sorted[0].score : 0).toLocaleString('en-IN');
    els.adminStatAvg.textContent = (count ? Math.round(sorted.reduce((s, r) => s + r.score, 0) / count) : 0).toLocaleString('en-IN');
    els.adminStatAvgTime.textContent = Store.formatTime(count ? Math.round(sorted.reduce((s, r) => s + r.timeSec, 0) / count) : 0);
    els.exportXlsxBtn.disabled = count === 0;
    els.exportCsvBtn.disabled = count === 0;

    if (!count) {
      els.adminRecordsPreview.innerHTML = `<div class="p-5 text-center text-xs text-[#756146]">No records stored yet.</div>`;
    } else {
      els.adminRecordsPreview.innerHTML = sorted.slice(0, 25).map((r, i) => `
        <div class="px-3.5 py-2.5 flex items-center justify-between text-xs gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <span class="font-bold text-[#9C8768] w-5 tabular-nums">#${i + 1}</span>
            <span class="font-bold text-[#241C13] truncate">${escapeHtml(r.name)}</span>
          </div>
          <div class="flex items-center gap-3 shrink-0 tabular-nums">
            <span class="font-extrabold text-[#4C8E00]">${r.score.toLocaleString('en-IN')}</span>
            <span class="text-[#756146] min-w-[54px] whitespace-nowrap text-right">${Store.formatTime(r.timeSec)}</span>
          </div>
        </div>
      `).join('');
    }
  }

  function loadDemoRecords() {
    const existing = Store.load();
    const now = Date.now();
    const demos = [
      { id: 'demo_1_' + now, name: 'AARAV PATEL', lang: 'EN', score: 9200, correct: 9, total: 10, accuracy: 90, timeSec: 68, lifelinesUsed: 1, lifelinesDetail: '50:50', timestamp: now - 18000000, demo: true },
      { id: 'demo_2_' + now, name: 'DRISHTI SHAH', lang: 'EN', score: 8500, correct: 8, total: 10, accuracy: 80, timeSec: 74, lifelinesUsed: 2, lifelinesDetail: '50:50, Double Tap', timestamp: now - 14400000, demo: true },
      { id: 'demo_3_' + now, name: 'ROHAN DESAI', lang: 'EN', score: 7800, correct: 8, total: 10, accuracy: 80, timeSec: 96, lifelinesUsed: 3, lifelinesDetail: '50:50, Change Question, Double Tap', timestamp: now - 10800000, demo: true },
      { id: 'demo_4_' + now, name: 'MEERA JOSHI', lang: 'EN', score: 6500, correct: 7, total: 10, accuracy: 70, timeSec: 89, lifelinesUsed: 1, lifelinesDetail: 'Change Question', timestamp: now - 7200000, demo: true },
      { id: 'demo_5_' + now, name: 'VIKRAM GOHIL', lang: 'EN', score: 5000, correct: 6, total: 10, accuracy: 60, timeSec: 112, lifelinesUsed: 2, lifelinesDetail: '50:50, Double Tap', timestamp: now - 3600000, demo: true }
    ];
    Store.save([...existing, ...demos]);
    syncPlayerCounts();
    renderAdminDashboard();
    if (state.screen === 'result') renderLeaderboard();
    showToast('Added 5 demo entries.', 'info');
  }

  function resetClearConfirm() {
    if (state.clearConfirmTimer) { clearTimeout(state.clearConfirmTimer); state.clearConfirmTimer = null; }
    els.clearDataLabel.textContent = 'Clear All Leaderboard Entries';
    els.clearConfirmHint.classList.add('hidden');
    els.clearDataBtn.classList.remove('bg-rose-600', 'text-white', 'border-rose-600');
    els.clearDataBtn.classList.add('bg-rose-50', 'text-rose-700', 'border-rose-200');
  }

  function launchConfetti() {
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const palette = ['#69C200', '#7ee00b', '#d0a76c', '#e7cca0', '#756145', '#FFFFFF'];
    const particles = Array.from({ length: 105 }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6), y: canvas.height * 0.28,
      vx: (Math.random() - 0.5) * 15, vy: -Math.random() * 14 - 5,
      size: 5 + Math.random() * 6, color: palette[Math.floor(Math.random() * palette.length)],
      rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 0.24, life: 1
    }));
    let frame = 0;
    (function draw() {
      frame++; ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      particles.forEach(p => {
        p.vy += 0.34; p.x += p.vx; p.y += p.vy; p.vx *= 0.99; p.rot += p.vrot; p.life -= 0.008;
        if (p.life > 0 && p.y < canvas.height + 20) {
          alive++; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
          ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65); ctx.restore();
        }
      });
      if (alive > 0 && frame < 190) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    })();
  }

  /* ----------------------------------------------------------------
     EVENT BINDINGS
     ---------------------------------------------------------------- */
  function bindEvents() {
    els.soundToggleBtn.addEventListener('click', () => { Sound.toggleMute(); updateSoundUI(); });

    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang-btn')));
    });

    els.headerBrandBtn.addEventListener('click', () => {
      Sound.unlock();
      if (state.screen === 'quiz' && state.history.length < 10) { Sound.uiClick(); els.confirmHomeModal.classList.add('open'); }
      else { Sound.uiClick(); returnToWelcome(); }
    });

    els.headerLbBtn.addEventListener('click', () => {
      if (state.screen === 'quiz') { showToast(t('toastFinishFirst'), 'info'); return; }
      openStandaloneLeaderboard();
    });

    // Hidden Admin Trigger #1: 5 quick taps on footer company name
    els.secretFooterTrigger.addEventListener('click', () => {
      state.secretTapCount += 1;
      clearTimeout(state.secretTapTimer);
      state.secretTapTimer = setTimeout(() => { state.secretTapCount = 0; }, 2200);
      if (state.secretTapCount >= 5) { state.secretTapCount = 0; openAdminDrawer(); }
    });

    // Hidden Admin Trigger #2: URL hash #admin
    window.addEventListener('hashchange', () => {
      if (location.hash.toLowerCase() === '#admin') openAdminDrawer();
    });

    els.adminCloseBtn.addEventListener('click', closeAdminDrawer);
    els.adminDrawer.addEventListener('click', e => { if (e.target === els.adminDrawer) closeAdminDrawer(); });

    els.confirmHomeCancel.addEventListener('click', () => els.confirmHomeModal.classList.remove('open'));
    els.confirmHomeProceed.addEventListener('click', () => { els.confirmHomeModal.classList.remove('open'); returnToWelcome(); });

    els.touchKeypad.addEventListener('click', e => {
      const btn = e.target.closest('button[data-key]');
      if (!btn) return;
      const key = btn.getAttribute('data-key');
      handleKeyAction(key);
      flashVirtualKey(key);
    });
    els.nameDisplayBox.addEventListener('click', () => els.nameHidden.focus());
    els.nameQuickClear.addEventListener('click', e => { e.stopPropagation(); handleKeyAction('CLEAR'); });
    els.nameHidden.addEventListener('input', () => { if (state.screen === 'welcome') setNameValue(els.nameHidden.value); });

    els.startQuizBtn.addEventListener('click', startQuiz);
    els.viewLbBtn.addEventListener('click', openStandaloneLeaderboard);

    // Keyboard shortcuts + Hidden Admin Trigger #3: Ctrl+Shift+A / Cmd+Shift+A
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        openAdminDrawer();
        return;
      }
      if (els.adminDrawer.classList.contains('open')) { if (e.key === 'Escape') closeAdminDrawer(); return; }
      if (els.confirmHomeModal.classList.contains('open')) { if (e.key === 'Escape') els.confirmHomeModal.classList.remove('open'); return; }

      if (state.screen === 'welcome') {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        if (/^[a-zA-Z]$/.test(e.key)) { e.preventDefault(); const u = e.key.toUpperCase(); handleKeyAction(u); flashVirtualKey(u); }
        else if (e.key === 'Backspace') { e.preventDefault(); handleKeyAction('BACKSPACE'); flashVirtualKey('BACKSPACE'); }
        else if (e.key === ' ') { e.preventDefault(); handleKeyAction('SPACE'); flashVirtualKey('SPACE'); }
        else if (e.key === 'Escape') { handleKeyAction('CLEAR'); flashVirtualKey('CLEAR'); }
        else if (e.key === 'Enter' && !els.startQuizBtn.disabled) { e.preventDefault(); startQuiz(); }
      } else if (state.screen === 'quiz') {
        const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
        const lower = e.key.toLowerCase();
        if (!state.locked && !state.flipInProgress && lower in map) { e.preventDefault(); selectAnswer(map[lower]); }
        else if (state.locked && !els.feedbackBox.classList.contains('hidden') && e.key === 'Enter') { e.preventDefault(); advanceQuestion(); }
      }
    });

    els.optionsGrid.addEventListener('click', e => {
      const btn = e.target.closest('button[data-opt-idx]');
      if (!btn || btn.disabled || state.flipInProgress) return;
      selectAnswer(Number(btn.getAttribute('data-opt-idx')));
    });
    els.nextBtn.addEventListener('click', () => { Sound.uiClick(); advanceQuestion(); });

    els.ll5050.addEventListener('click', useFiftyFifty);
    els.llChange.addEventListener('click', useChangeQuestion);
    els.llDouble.addEventListener('click', useDoubleTap);

    els.playAgainBtn.addEventListener('click', () => { Sound.uiClick(); returnToWelcome(); });
    els.lbBackWelcomeBtn.addEventListener('click', () => { Sound.uiClick(); returnToWelcome(); });
    els.lbEmptyPlayBtn.addEventListener('click', () => { Sound.uiClick(); returnToWelcome(); });
    els.reviewToggle.addEventListener('click', () => { Sound.uiClick(); els.reviewPanel.classList.toggle('hidden'); });

    // Hidden Admin Login (ID + Password)
    els.adminPwToggle.addEventListener('click', () => {
      const isPw = els.adminPwInput.type === 'password';
      els.adminPwInput.type = isPw ? 'text' : 'password';
      els.adminPwToggle.innerHTML = svgIcon(isPw ? 'eye-off' : 'eye', 16);
    });
    els.adminLoginForm.addEventListener('submit', e => {
      e.preventDefault();
      const enteredId = els.adminIdInput.value.trim();
      const enteredPw = els.adminPwInput.value.trim();
      if (enteredId.toLowerCase() === ADMIN_ID.toLowerCase() && enteredPw === ADMIN_PASSCODE) {
        state.adminUnlocked = true;
        els.adminPwError.classList.add('hidden');
        Sound.correct();
        renderAdminDashboard();
      } else {
        Sound.wrong();
        els.adminPwError.classList.remove('hidden');
        els.adminPwInput.select();
      }
    });

    els.exportXlsxBtn.addEventListener('click', () => {
      const res = Store.exportExcel(Store.sort(Store.load()));
      if (!res.ok) { showToast('No records to export.', 'warning'); return; }
      if (res.mode === 'xlsx') { Sound.correct(); showToast('Excel report (.xlsx) downloaded!', 'success'); }
      else showToast('SheetJS unavailable offline — exported CSV backup.', 'warning');
    });
    els.exportCsvBtn.addEventListener('click', () => {
      if (Store.exportCSV(Store.sort(Store.load()))) showToast('CSV backup downloaded.', 'success');
      else showToast('No records to export.', 'warning');
    });
    els.adminSeedDemoBtn.addEventListener('click', loadDemoRecords);
    els.clearDataBtn.addEventListener('click', () => {
      const count = Store.load().length;
      if (!count) { showToast('Leaderboard is already empty.', 'info'); return; }
      if (!state.clearConfirmTimer) {
        els.clearDataLabel.textContent = `Confirm Delete (${count} Entries)?`;
        els.clearConfirmHint.classList.remove('hidden');
        els.clearDataBtn.classList.remove('bg-rose-50', 'text-rose-700', 'border-rose-200');
        els.clearDataBtn.classList.add('bg-rose-600', 'text-white', 'border-rose-600');
        state.clearConfirmTimer = setTimeout(resetClearConfirm, 5000);
      } else {
        resetClearConfirm();
        Store.save([]);
        state.currentRecordId = null;
        syncPlayerCounts();
        renderAdminDashboard();
        if (state.screen === 'result') renderLeaderboard();
        Sound.keyTick(true);
        showToast('All leaderboard records cleared.', 'success');
      }
    });
    els.adminLockBtn.addEventListener('click', () => {
      state.adminUnlocked = false;
      resetClearConfirm();
      els.adminUnlockedView.classList.add('hidden');
      els.adminLockView.classList.remove('hidden');
      els.adminIdInput.value = '';
      els.adminPwInput.value = '';
      showToast('Organizer panel locked.', 'info');
    });
  }

  /* ----------------------------------------------------------------
     KIOSK LOCKDOWN: Block F12, DevTools, Save, Print, View Source,
     Right-Click, Drag & Copy (keeps Ctrl+Shift+A for Organizer Panel!)
     ---------------------------------------------------------------- */
  function enableKioskProtection() {
    // Block right-click context menu
    document.addEventListener('contextmenu', e => e.preventDefault(), true);

    // Block drag-and-drop saving of images/links
    document.addEventListener('dragstart', e => e.preventDefault(), true);

    // Block copy & cut outside text input fields (so Admin login still works)
    ['copy', 'cut'].forEach(evtName => {
      document.addEventListener(evtName, e => {
        const tag = (e.target && e.target.tagName) || '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
      }, true);
    });

    // Block F12, DevTools, Save, Print, View Source & inspection shortcuts
    document.addEventListener('keydown', e => {
      const key = (e.key || '').toLowerCase();
      const ctrlOrCmd = e.ctrlKey || e.metaKey;
      const tag = (e.target && e.target.tagName) || '';
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA';

      // Always keep Ctrl+Shift+A / Cmd+Shift+A working for Organizer Panel
      if (ctrlOrCmd && e.shiftKey && key === 'a') return;

      // F12 (DevTools)
      if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+Shift+<DevTools keys> or Mac Cmd+Option+<keys>
      const devToolsKeys = ['i', 'j', 'c', 'k', 'e', 'm', 's'];
      if ((ctrlOrCmd && e.shiftKey && devToolsKeys.includes(key)) ||
          (e.metaKey && e.altKey && ['i', 'j', 'c', 'k', 'u'].includes(key))) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+S (Save), Ctrl+P (Print), Ctrl+U (View Source), Ctrl+G/H (History/Find), Ctrl+Shift+U
      if (ctrlOrCmd && !e.shiftKey && ['s', 'p', 'u', 'h'].includes(key)) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Block Ctrl+C / Ctrl+X / Ctrl+A outside inputs
      if (ctrlOrCmd && !isInput && ['c', 'x', 'a'].includes(key)) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    }, true);
  }

  function init() {
    enableKioskProtection();
    startAmbientParticles();
    buildKeypad();
    hydrateIcons();
    syncPlayerCounts();
    bindEvents();
    applyLanguage();
    setNameValue('');
    if (location.hash.toLowerCase() === '#admin') openAdminDrawer();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
