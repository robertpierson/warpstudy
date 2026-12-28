# Decisions
- Name: WarpStudy, no NAME.txt found.
- PROMPT.md stays out of git: it is a private brief. goal-command.txt was in Downloads, copied nowhere.
- Pixel scene is three.js for ships plus one CPU-drawn palette layer for town, trails and particles. Same 32 colors, far less code than meshes for everything.
- Packages: vite, typescript, vitest, @playwright/test, @axe-core/playwright, three, @types/three (types for three), tesseract.js, @tesseract.js-data/eng, trystero. ffmpeg was already installed.
- From Daily Digs I borrow two ideas, redrawn: the crate that rattles harder for rarer things, and tapping a character for its own move.
- Decks from an outside AI pass a stricter check than the ready topics: a pick-one question with a number for its answer needs proof too, and a typed answer must be 3 words or fewer and appear in the notes. Nobody can guess a typed answer that was never taught.
- The local model is given one note line per question, least-used line first. Before that it wrote the same question over and over. A failed question is tried once more with the reason, then dropped.
- "Connect MoonlightC" is the first choice because its engine does have a local address, even though it was not running to test with. NEEDS-SHAWN.md says so.
- Links carry the questions and never the notes when they have to be shortened, so the note line can't be looked up again on the other end. The other checks still run on every question in every link.
- A run code belongs to a race by its room code. If a player sends two runs under the same nickname, the newer one replaces the older.
- PLAY NOW decks travel as the notes plus a seed, because the same notes always make the same questions.
- The film page (film.html, src/film) is only for making the video and is not part of the website.

- Collection: 16 ships, 44 skins (stopped before 60 because more started to look alike), 25 trails, 10 beams, 12 launches, 12 victory moves, 20 banners. Each set was looked at on one sheet.
- Crates never give the seven starter items, since everyone already has them.
- A season or gift item you already own pays half its price in coins instead.
- The judges' switch is never saved. After a reload, borrowed items go back to the starter ones.
- "Picked for you" changes after each race instead of on a timer, so it can't push anyone to hurry.
