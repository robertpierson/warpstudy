# PLAN
Tick only after running it and seeing it work. Anything that needs Shawn goes in NEEDS-SHAWN.md. Clock: stop features 6:30 PM, final 8:30 PM Central, Dec 28 2026.

## Setup and rules
- [x] APP_NAME in one file, used everywhere (NAME.txt wins if present; none found)
- [ ] DECISIONS.md, NEEDS-SHAWN.md, CREDITS.md, LEGAL-CHECK.md kept up to date
- [ ] Static site, relative paths, no keys, no trackers, no outside fonts
- [ ] Untrusted input: size and shape checks, textContent only, no innerHTML or eval
- [x] No WebGL gives a simple 2D sky and the game still plays

## Stage 1: engine, answers, renderer, first race
- [x] tuning.ts holds every number
- [x] Engine: levels 100/80/60/30, clue, wrong guess, choice down two, time-out, worked answer at 30
- [x] Call it, clean answers, Shield, Scout, Wormhole, Second look, Tailwind with leader distance in the event
- [x] Races under 10 scale by 10/n; coins use plain distance
- [x] Events merge by player and question; shuffled or repeated gives the same state
- [x] Clock: typical time, 1.75 to 5 times, round up to 5, max 480, 2.5x default; 35 s / 75 s / 270 s examples
- [x] Clock: top up to half, pauses, one-fifth notice, settings Normal/1.5x/2x/Off/Ready button
- [x] Answers: numbers with exact fractions, words with fair spelling help, formulas, choices
- [x] Expressions: parser, 18 points, every try-again rule, + C
- [x] Simulation table on the real engine; bad strategies lose to an honest weak player at least 70%
- [x] 20,000 random matches test
- [x] Pixel renderer: 32 colors, whole-number scale, 4 hard bands, outline, fold light, Bayer sky
- [x] 2 ships looking as good as pixel-look-test.png
- [x] Percent changes race in lanes with the map bar

## Stage 2: menu, lesson, launch, zones, sound, results
- [x] Menu first: Play, Use my notes, Friends, Hangar, Season, Settings; nothing starts alone
- [x] Night rooftop town, street party, parked ship, still switch, neighbors after races (up to 12)
- [x] Menu characters react to a poke, each its own way (from the ReEnvision sign-in idea)
- [x] Play shows ready topics, Percent changes first; lesson two taps from the menu
- [x] Lesson: before question, big idea, comparison, cards with example, choice, rule, why, name; 45 words at most per screen; skip link
- [x] Lobby: solo or friends, difficulty, clock; Quick flight of 5 always offered and first
- [x] Launch: page with real words, folds, paper plane, opens to blank ship, paint sweep, engines; 6 s then 1.5 s; any key skips; reduced motion 4 stills
- [x] 11 zones each change the sky, say their name and have their own arrival
- [x] End beams, and the big edge-of-the-universe ending
- [x] Map bar: every ship with real icon and name, bump rows, tap or Tab+Enter to view a ship, card, Back to me, clock pause in solo
- [x] Markers: signs every 50, bests, next zone, skill flags, missed glow, pop-ups, off-screen arrows, Fewer markers
- [x] Phone: your lane and 3 nearest; shrinks when the keyboard opens
- [x] Solo: your best as an outlined ship, gates and cheers at zones, "Fly once to set your best"
- [x] Results order: distance, before/after, best, one fixed thing, everyone with highlight; Fly again first
- [x] What you missed, Fly these again with twins, returns after 1, 3, 7, 14 days
- [x] WebAudio: engine hum, music layer per zone, edge chord, separate sliders, mute

## Stage 3: topics, levels, math typing, saving, first submission
- [x] Percent changes deck (with the exact example questions)
- [x] How cells divide deck
- [x] Why World War One started deck
- [x] Derivatives deck (big problems)
- [x] Every question solved a second time blind; QUESTIONS.md; facts checked against 2 sources
- [x] Learner levels Early to College set length and reading speed; rough time shown
- [x] Difficulty Easy/Medium/Hard mixes and coin multipliers; says so when a deck is short
- [x] Guess-from-wording player scores under Cruise
- [x] Math buttons, MathML preview, "I read:" words, [[ ]] in questions
- [x] Scratch pad to type or draw
- [x] Saves after every answer; come back later; your best; Export, Import, Delete everything
- [x] First full submission folder, repo and site online

## Stage 4: notes and AI
- [x] PLAY NOW by every listed rule
- [x] Copy and paste request and reply
- [x] Deck checks (JSON repair, source, math check, clues, mistakes, choices, seconds)
- [x] Look it over, with counts and the plain warning
- [x] Ollama and OpenAI-style connector, small steps, retry once, progress, Cancel, clear errors
- [x] MoonlightC looked at; first choice if honest; note for Shawn
- [ ] #maker page; decks from 6 kinds of notes; true pass rate in README
- [x] AI jobs: level, lesson, questions, twins, explain a wrong guess, replacements
- [x] What I've learned about you, with reset

## Stage 5: friends
- [x] Link with topic or notes or deck, runs, checksum; cut-off message
- [x] Under 1,900 characters or trimmed or .txt race file; Paste a race
- [x] Recorded ships move with your question number
- [x] Send your run back code under 150 characters; last 20 races; Pass it on
- [x] #record page

## Stage 6: collection and progress
- [ ] Coins, paid twice a day rule, shop, picked for you, crates with odds and refund
- [ ] 16 ships, up to 60 skins, 24 trails, 10 beams, 12 launch styles, 12 victory moves, 20 banners, checked on contact sheets
- [ ] Hangar: big turning ship, Test fire, filters, unlock everything for this visit
- [ ] XP, pilot level badge frames, Season 1 of 40 levels, missions, daily reward trail of 28
- [ ] All listed animations, off with reduced motion
- [ ] 45-minute stopping point line

## Stage 7: more
- [ ] Fractions, Photosynthesis, Supply and demand, How AI language models work
- [ ] AI in this browser (experimental) or left out with the reason
- [ ] Server helper, off, tested with a fake provider
- [ ] Photo reading on the device
- [ ] Live races (off by default, warning), 4 cheers, away gliding

## Stage 8: polish and submission
- [ ] English and Spanish menus, checked twice
- [ ] Save bar, Privacy page, About page, Credits page
- [ ] #test page with 6 before and 6 after
- [ ] axe clean, keyboard only, mute, clock off, reduced motion, 360 px, 200% zoom, high contrast
- [ ] 60 fps with effects that lower themselves
- [ ] Screens scored, all 8 or more, shots/ saved
- [ ] README with limits and what was not tested
- [ ] submission/: story.md, tagline.txt, built-with.txt, links.txt, SUBMIT.md, 8 gallery + cover + GIF
- [ ] video/demo.mp4 100 to 140 s with sound, captions.srt, thumbnail, title and description
- [ ] Submission checks test; no key or private text in folder or git
- [ ] Live site opened in a fresh browser and a race played
- [ ] Improve loop 5 times or past 8:30 PM
- [ ] MORNING.md

## Notes to self
- Repo root: ~/warpstudy. PROMPT.md is gitignored (private brief).
- MoonlightC engine: llama-server on 127.0.0.1:39391 only while a local model is loaded.
- Borrowed from Daily Digs (redrawn): crate rattles harder the rarer it is; tap a character for its own move.
