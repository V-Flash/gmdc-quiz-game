# GMDC Mineral & Energy Challenge — Folder Structure Guide

A KBC-style interactive kiosk/browser quiz inspired by **`https://www.gmdcltd.com/`** (`#69C200` eco-lime green, `#D5B074` sandstone gold, `#756146` mineral bronze).  
**Zero server or build step needed** — just double-click `index.html` to play in Chrome, Edge, or Safari!

---

## 📁 Folder Structure

```text
gmdc-quiz/
├── index.html          ← Double-click this file to launch the game
├── css/
│   └── style.css       ← GMDC × KBC theme (#d0a76c, #756145, #69C200)
├── data/
│   ├── config.js       ← EDIT HERE: Admin ID, Password, timer seconds, points
│   └── questions.js    ← EDIT HERE: All 10 primary + 5 backup questions & answers
├── js/
│   ├── audio.js        ← Web Audio API sound effects (no MP3 files needed)
│   ├── storage.js      ← localStorage leaderboard + Excel (.xlsx) & CSV export
│   └── app.js          ← Game engine, touch keypad, lifelines & kiosk lockdown
└── README.md           ← This guide
```

---

## ✏️ How to Change Questions & Answers

Open **`data/questions.js`** in Notepad / VS Code / any text editor:

```js
{
  id: 'q1',
  category: 'Corporate Heritage',
  text: 'Your question text here?',
  options: ['Option A text', 'Option B text', 'Option C text', 'Option D text'],
  answer: 1, // 0 = A, 1 = B, 2 = C, 3 = D
  fact: 'Short "Did You Know?" explanation shown after the player answers.'
}
```

- `primary` holds the **10 main questions** (keep 10 items).
- `backup` holds the **replacement questions** used by the **Change Question** lifeline.
- Save the file and press **F5** (Refresh) in your browser to see your changes immediately.

---

## 🔐 Hidden Admin Panel (NOT visible to players)

To keep the player/kiosk screen completely clean, there is **no Admin button** anywhere in the UI.

### 3 Ways to Open the Admin Panel:
1. **Keyboard Shortcut:** Press **`Ctrl + Shift + A`** (`Cmd + Shift + A` on Mac).
2. **URL Hash:** Open `index.html#admin` in the browser address bar.
3. **Secret Touch Gesture:** Tap **`Gujarat Mineral Development Corporation Ltd.`** in the bottom footer **5 times quickly**.

### Default Login Credentials:
- **Organizer ID:** `admin`
- **Password:** `gmdc2026`

### How to Change the Admin ID, Password, Timer, or Points:
Open **`data/config.js`** and edit:

```js
adminId: 'admin',           // Change your Organizer ID
adminPassword: 'gmdc2026',  // Change your Organizer Password
questionTimeSeconds: 30,    // Timer per question
milestonePoints: [200, 300, 500, 700, 800, 1000, 1200, 1500, 1800, 2000],
```

Save and refresh!

---

## 🎯 Lifelines Included
1. **50:50** — Removes two incorrect options.
2. **Change Question** — Swaps to a fresh bonus question from `backup` and resets the 30s timer.
3. **Double Tap (`2× Tap`)** — Lets the player select **2 answers** on the same question! If the 1st pick misses, it stays marked red and prompts them for a 2nd pick (ensuring at least 10 seconds remain).
