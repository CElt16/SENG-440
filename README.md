# Assessor's Desk · TMMi Level 3 evidence-sorting game

A browser game for learning **TMMi Level 3** and the **TAMAR** assessment method.
The learner joins an assessment team at *Kestrel Pay*, a fictional fintech. They sort evidence documents onto
the Level 3 goals, stamp goals N/P/L/F, roll the ratings up with the TAMAR rules, decide the maturity
level and recommend improvements.

SENG 440 · TMMi Learning Materials · co-group CO5 · team G13

**Play online:** https://celt16.github.io/SENG-440/ (GitHub Pages, see below)

## At a glance

| | |
|---|---|
| Target learner | Software engineering students who know basic testing terms and the TMMi levels, or junior testers |
| Time | 30–45 minutes, alone, on a laptop or tablet |
| Content | K4 Test Organization, Test Training Program, Test Process and Integration · K5 Peer Reviews, Non-Functional Testing · K6 TAMAR planning, rating, maturity level decision |
| Structure | Pre-test (8 questions) → case briefing → 8 missions → dossier → post-test → certificate |
| Sources | TMMi Framework v2.0 (June 2026), TAMAR R1.3. Page references are shown in the game |
| Languages | English and Turkish: **Türkçe / English** button in the top bar, or add `?lang=tr` to the link. TMMi process area, goal and practice names stay in English in both |

## Run it

- **Online:** open the GitHub Pages link.
- **Locally:** download the repository and double-click `index.html`. You don't need a server or an install.
  Without internet the game uses a system font instead of the web fonts.

Progress is saved in the browser (`localStorage`). **Restart** in the top bar clears it.

## Files

| File | What it is |
|---|---|
| `index.html` | The game engine: screens, building map, drag-and-drop evidence wall, scoring, feedback, tests, certificate |
| `content.js` | **All learning content**: case, characters, 18 evidence items, expert answers with TMMi/TAMAR basis, 7 misconceptions, learning outcomes, pre-/post-test, pilot data |
| `content.tr.js` | Turkish texts for `content.js`, keyed by path (for example `tasks.1.items.0.why`). Answers and ids always come from `content.js` |

To change the content, edit `content.js` only. The engine reads everything from it. The comments at the top of
each section explain the fields.

## Publish with GitHub Pages

1. Create a new **public** repository on GitHub. Upload `index.html`, `content.js`, `content.tr.js`, `README.md` and
   `.nojekyll`, or push them with git.
2. Open **Settings → Pages** and set *Source: Deploy from a branch* with *Branch: `main`* and folder `/ (root)`. Click **Save**.
3. After about a minute the game is live at https://celt16.github.io/SENG-440/.

## Pilot result code

At the end, the certificate shows a line like `CO5-G13 | pre 3/8 | post 7/8 | tasks 30/31 | 34 min | misconceptions: M1`.
Pilot participants copy it and send it to the team. It contains no names.

## AI use

The game code and a first draft of the content were produced with an AI assistant (Claude, Anthropic) and reviewed by
the team. See the declarations file of the submission for details.
