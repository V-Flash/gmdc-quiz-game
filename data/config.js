/* =====================================================================
 * GMDC QUIZ CONFIGURATION (EASY TO EDIT)
 * ---------------------------------------------------------------------
 * Edit any setting below, save the file, and refresh index.html.
 * No coding knowledge or build step is required!
 * ===================================================================== */

window.GMDC_CONFIG = {
  // -------------------------------------------------------------------
  // 1. HIDDEN ORGANIZER / ADMIN PANEL LOGIN
  //    How to open the hidden panel (never shown to players):
  //      • Option A: Press  Ctrl + Shift + A  (Cmd + Shift + A on Mac)
  //      • Option B: Open   index.html#admin  in your browser address bar
  //      • Option C: Tap "Gujarat Mineral Development Corporation Ltd."
  //                  in the bottom footer 5 times quickly.
  // -------------------------------------------------------------------
  adminId: 'admin',           // Default Admin ID
  adminPassword: 'gmdc2026',  // Default Admin Password

  // -------------------------------------------------------------------
  // 2. GAMEPLAY SETTINGS
  // -------------------------------------------------------------------
  defaultLanguage: 'en',      // 'en' (English) or 'gu' (ગુજરાતી)
  questionTimeSeconds: 30,    // Countdown timer per question (seconds)
  maxNameLength: 24,          // Max characters allowed for player name
  autoAdvanceMs: 6200,        // Auto-advance after showing fact (ms)

  // Points earned for Q1 through Q10 (total = 10,000 PTS)
  milestonePoints: [200, 300, 500, 700, 800, 1000, 1200, 1500, 1800, 2000],

  // Minimum accuracy (%) to trigger confetti + victory fanfare
  celebrationAccuracy: 60,

  // -------------------------------------------------------------------
  // 3. LOCAL STORAGE KEYS (change these to start a brand-new event)
  // -------------------------------------------------------------------
  storageKeys: {
    leaderboard: 'gmdc_kbc_leaderboard_v1',
    muted: 'gmdc_kbc_muted_v1',
    language: 'gmdc_kbc_lang_v1'
  },

  // -------------------------------------------------------------------
  // 4. EVENT / EXCEL REPORT LABELS
  // -------------------------------------------------------------------
  eventTitle: 'GMDC Mineral & Energy Challenge',
  organization: 'Gujarat Mineral Development Corporation Ltd. (gmdcltd.com)'
};
