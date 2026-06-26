const ideas = [
  {
    title: "Daily Habit Tracker",
    desc: "Check off habits each day and watch your streaks grow. Cap it at 5–7 habits to keep it sustainable. Store everything in localStorage — no backend needed. Add a weekly summary that shows which habits you crushed and which ones slipped.",
    time: "Half day",
    stack: "HTML + localStorage"
  },
  {
    title: "Pomodoro Focus Timer",
    desc: "25-minute work sessions, 5-minute breaks, and a longer 15-minute rest every 4 cycles. Include a soft audio chime, a daily session counter, and a task-name field so you remember what you were actually working on.",
    time: "Half day",
    stack: "HTML + Web Audio API"
  },
  {
    title: "Water Intake Tracker",
    desc: "Log glasses of water toward a configurable daily goal with a clean progress bar and a streak of days you hit your target. Add a gentle nudge when you're behind pace for the time of day. Resets at midnight automatically.",
    time: "Half day",
    stack: "HTML + localStorage"
  },
  {
    title: "Mood Journal",
    desc: "Pick an emoji mood, write one sentence, and log it with a timestamp. View a calendar of past moods to spot patterns over weeks and months. Private and local — no accounts, no syncing. One sentence keeps it sustainable long-term.",
    time: "Half day",
    stack: "HTML + localStorage"
  },
  {
    title: "Recipe Saver",
    desc: "Paste in any recipe, tag it with cuisine and cook time, and build a searchable collection. Add a 'make this tonight' shuffle button that filters by what's quick or what you haven't made recently. No database — just localStorage JSON.",
    time: "Weekend",
    stack: "HTML + localStorage + JSON"
  },
  {
    title: "Budget Snapshot",
    desc: "Log income and expenses by category — rent, food, fun. See a running monthly balance and a simple bar chart of where money went. One-click CSV export. No accounts, no subscriptions — just your numbers, nothing else.",
    time: "Weekend",
    stack: "HTML + Canvas + localStorage"
  },
  {
    title: "Book Tracker",
    desc: "Three shelves: Reading, Done, and Want to Read. Add books with author and a short note. Track page progress on current reads. Optionally pull cover art from the free Open Library API with a fallback to a colored placeholder.",
    time: "Half day",
    stack: "HTML + Open Library API"
  },
  {
    title: "Plant Watering Log",
    desc: "Add plants with a name, photo (optional), and watering interval in days. See which plants need water today and how overdue the rest are. A satisfying 'watered it' button resets the clock. Optional push notification reminders.",
    time: "Weekend",
    stack: "HTML + Notifications API + localStorage"
  },
  {
    title: "Workout Logger",
    desc: "Log exercises with sets, reps, and weight. Group by date. Show a personal-record badge when you beat your previous best on any lift. Export full history as CSV. Fast to use, no accounts — just a log you'll actually stick with.",
    time: "Weekend",
    stack: "HTML + localStorage + CSV export"
  },
  {
    title: "Travel Bucket List",
    desc: "Add destinations with a note on why you want to go and a status: Dream, Planning, or Been There. Show visited spots as dots on a simple SVG world map. Sort by continent. A quiet visual record of a whole travel life.",
    time: "Half day",
    stack: "HTML + SVG + localStorage"
  },
  {
    title: "Daily Gratitude Log",
    desc: "Write exactly three things you're grateful for each morning. View a searchable history by date or keyword. Surface a random past entry as a reminder that things have been good before. Three items is the constraint that makes it last.",
    time: "Half day",
    stack: "HTML + localStorage"
  },
  {
    title: "Pantry Inventory",
    desc: "Track pantry items with name, quantity, and a low-stock threshold. Items go red when running low. One-click shopping list of everything below threshold, formatted for print. Ends the 'do we have pasta?' moment forever.",
    time: "Weekend",
    stack: "HTML + localStorage + print CSS"
  }
];

const objections = [
  {
    q: "I don't have time to maintain active repos",
    a: "A dormant repo with one good project beats zero repos. Employers read the code, not the commit graph."
  },
  {
    q: "My code isn't good enough to show publicly",
    a: "Everyone's first commits look rough. Shipping imperfect work teaches more than polishing forever in private."
  },
  {
    q: "I don't have anything interesting to show",
    a: "A grocery list app you actually shipped is more impressive than a theoretical distributed system you only planned."
  },
  {
    q: "My employer owns everything I build at work",
    a: "Build one small thing unrelated to your job. A plant watering tracker doesn't compete with your employer."
  },
  {
    q: "LinkedIn is enough for my career",
    a: "LinkedIn tells. GitHub shows. One pushed project is worth a hundred skill endorsements."
  },
  {
    q: "I'm not a developer — I'm a PM, founder, or designer",
    a: "The most effective people in tech can both spec and ship. GitHub proves you can do both."
  },
  {
    q: "I'll set it up once I have something polished",
    a: "Waiting for perfect is how you end up with nothing. Push the rough draft — you can clean it up after."
  },
  {
    q: "Open source feels like giving away free labor",
    a: "Your repo doesn't need contributors or a license. It's a portfolio, not a public service."
  },
  {
    q: "I don't know Git well enough to look competent",
    a: "You only need three commands: add, commit, push. Claude can write all of them for you."
  },
  {
    q: "My work speaks for itself through results and reputation",
    a: "Results are invisible until someone can see the work. GitHub makes the invisible visible to everyone, not just your current network."
  }
];

// ── State ──────────────────────────────────
let currentIdeaIdx  = null;
let currentObjIdx   = null;

// ── Helpers ────────────────────────────────
function randomExcluding(len, exclude) {
  if (len === 1) return 0;
  let idx;
  do { idx = Math.floor(Math.random() * len); } while (idx === exclude);
  return idx;
}

// ── Render ─────────────────────────────────
function renderIdea() {
  currentIdeaIdx = randomExcluding(ideas.length, currentIdeaIdx);
  const idea = ideas[currentIdeaIdx];

  const card = document.getElementById('card');
  card.classList.remove('fade');
  void card.offsetWidth; // force reflow to restart animation
  card.classList.add('fade');

  document.getElementById('idea-index').textContent = String(currentIdeaIdx + 1).padStart(2, '0');
  document.getElementById('idea-title').textContent = idea.title;
  document.getElementById('idea-desc').textContent  = idea.desc;
  document.getElementById('idea-time').textContent  = `⏱  ${idea.time}`;
  document.getElementById('idea-stack').textContent = `⚙  ${idea.stack}`;

  renderObjection();
}

function renderObjection() {
  currentObjIdx = randomExcluding(objections.length, currentObjIdx);
  const obj = objections[currentObjIdx];

  document.getElementById('objection-text').innerHTML =
    `<div class="obj-q">${obj.q}</div>` +
    `<div class="obj-a">${obj.a}</div>`;
}

function buildModal() {
  document.getElementById('modal-list').innerHTML = objections
    .map((obj, i) =>
      `<div class="obj-row">` +
        `<div class="obj-row-num">${String(i + 1).padStart(2, '0')}</div>` +
        `<div class="obj-row-q">${obj.q}</div>` +
        `<div class="obj-row-a">${obj.a}</div>` +
      `</div>`
    )
    .join('');
}

// ── Modal helpers ──────────────────────────
function openModal()  { document.getElementById('modal').classList.add('open');    }
function closeModal() { document.getElementById('modal').classList.remove('open'); }

// ── Event listeners ────────────────────────
document.getElementById('next-btn').addEventListener('click', renderIdea);

document.getElementById('see-all-btn').addEventListener('click', openModal);

document.getElementById('modal-close').addEventListener('click', closeModal);

document.getElementById('modal').addEventListener('click', function (e) {
  if (e.target === this) closeModal();
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeModal();
  if ((e.key === 'Enter' || e.key === ' ') && document.activeElement !== document.getElementById('see-all-btn')) {
    renderIdea();
  }
});

// ── Init ───────────────────────────────────
buildModal();
renderIdea();
