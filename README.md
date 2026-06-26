# Vibe Ideas

A retro-terminal-style project idea generator for things to build with Claude Code.

## What it does

Click **Next Idea** to cycle through 12 lifestyle app project ideas — each one scoped to a half day or a weekend. Every load shows a different idea (never the same one twice in a row) alongside a random GitHub profile objection with its counterargument.

Click **see all objections** to open a modal with all 10 objection/counterargument pairs.

## The 12 project ideas

All ideas are general-purpose lifestyle apps designed to be vibe-coded solo with Claude Code:

| # | Project | Time |
|---|---------|------|
| 1 | Daily Habit Tracker | Half day |
| 2 | Pomodoro Focus Timer | Half day |
| 3 | Water Intake Tracker | Half day |
| 4 | Mood Journal | Half day |
| 5 | Recipe Saver | Weekend |
| 6 | Budget Snapshot | Weekend |
| 7 | Book Tracker | Half day |
| 8 | Plant Watering Log | Weekend |
| 9 | Workout Logger | Weekend |
| 10 | Travel Bucket List | Half day |
| 11 | Daily Gratitude Log | Half day |
| 12 | Pantry Inventory | Weekend |

## Design decisions

- **Plain HTML/CSS/JS** — no framework, no build step, deploys to GitHub Pages from `main`
- **Retro terminal aesthetic** with clean typography — dark background, neon green accents, JetBrains Mono, scanline overlay
- **Hardcoded data** — ideas and objections are in `app.js`, easy to edit or extend
- **No repeat** — random selection always excludes the previously shown item
- **Keyboard support** — `Enter`/`Space` to next idea, `Escape` to close modal

## GitHub profile objections covered

Ten common objections to having a GitHub profile with universally understood counterarguments — shown one at a time as a footnote, viewable all at once in the modal.

## Stack

```
index.html   — structure
style.css    — terminal aesthetic, layout, modal, animations
app.js       — idea data, objection data, randomizer logic
```

## Live site

[mattmaximum.github.io/vibe-ideas-demo](https://mattmaximum.github.io/vibe-ideas-demo)
