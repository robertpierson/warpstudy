# WarpStudy

Learn it, then fly it. WarpStudy turns a topic, or your own notes, into a short lesson and then a spaceship race. The less help you need, the farther your ship goes, all the way to the edge of the universe. Nobody gets knocked out, and speed never scores.

It runs in a browser with no account, no ads and no tracking. **[Play it](https://robertpierson.github.io/warpstudy/)**, or get the [Windows app](https://github.com/robertpierson/warpstudy/releases/latest). To see a star light up right away, open [the preview that pretends it is tomorrow](https://robertpierson.github.io/warpstudy/play.html#tomorrow).

## Run it

```
npm install
npm run dev
```

The front page is `index.html` and the game is `play.html`. `npm run build` makes a `dist` folder of plain files that works from any address or sub-folder. `node tools/desktop.mjs` packs that folder into one Windows program. `npm test` checks the types, runs the unit tests, builds the game and plays it in a real browser.

## How it works

- **Lesson first.** A guess before the lesson, one big idea, 3 to 5 small cards, then the race.
- **Teach your co-pilot.** Blip is sure of everything and often wrong. You decide if Blip is right and set it straight. After a race, Blip only knows what you know. Teaching someone else is a real way to learn: in a [2009 study](https://purl.stanford.edu/zm369yx3532), eighth graders who taught a computer character spent more time learning and learned more. I read the summary of that study, not the whole paper, and this version of the idea has not been tested.
- **A wrong guess turns into a clue.** You drop one level and keep going. The first clue is a nudge, the second is the next step, and the third gets you most of the way. None of them gives the answer.
- **Still stuck? You get an example.** The line in the notes that explains it, then a similar problem solved one step per tap, then your own question again. The clock waits.
- **"What went wrong?"** After a known mistake you pick from three reasons, twice a race at most. It costs nothing.
- **The fix-it lap.** Each idea you missed comes back once with new facts, three at most. Getting it right wins back half of what you lost on it.
- **New world questions.** The last question puts an idea somewhere it never appeared. There is one for each of the 43 lesson cards.
- **Still know it?** Ideas come back after 1, 3, 7 and 14 days. A right first answer on a later day lights that idea's star. A lit star never goes out, and there is no streak.
- **Look-alikes.** Each ready lesson ends on two things that are easy to mix up, side by side. No score.
- **Ask someone who got it.** In a friend race, if a friend got a question you missed, your results name them and copy a message for you. The game sends nothing.
- **Call your flight.** Before launch you can guess how many you'll get with no clue. It pays nothing.
- **Results are about ideas first.** Knew it, Fixed it or Still shaky, with one tap to practice a shaky one. Distance and coins come after.
- **Everyone gets the same questions.** Your ship flies 100, 80, 60 or 40 for each one, depending on how much help you used. It flies 30 when you get it after an example, and 20 when you are shown the answer.
- **Code checks the answers, never an AI.** Numbers use exact fractions. Math like `x(3x + 2)` is compared with `3x^2 + 2x` at 18 points.

## Your own notes

- **Scan them.** Point a camera at the page. The game finds the edges, takes the picture when you hold still, flattens it and reads it. If most of it can't be read, it says so and makes nothing up.
- **Open a file.** PDF, Word, slides, photos or plain text. It works out a title and the questions. All of the reading happens on your device.

- **Play now** makes a race out of your notes with no AI chat. It only asks what the notes say, in their own words.
- **Use any AI chat**: copy the request, paste it into the chat you already use, and bring the reply back.
- **Connect my AI** talks to an AI on your own computer (MoonlightC, Ollama, or any server that speaks the OpenAI style). Nothing leaves your computer.

Every question an AI writes has to pass checks in code: its line must be in the notes, its math must work out, its clues can't give the answer away, and its wrong choices must be wrong. A question that fails is tried once more and then dropped. The checks can't prove a question is right or well written, so there is a page to look every one over first.

I ran this for real on December 28, 2026 with a local model (qwen3.5:9b through Ollama) and six kinds of notes: algebra, biology, economics, Python, a history outline and weather notes full of typos. 101 of 114 questions passed the checks (89%). The worst deck was algebra at 14 of 19, the best were Python and weather at 19 of 19. Each deck took about three minutes. Reading them by hand still turned up repeated situations and one "why" question that didn't fit its answer, which is why the look-over page is there. I also tried a small AI running inside the browser. It took almost five minutes a deck on a strong graphics card and only 12 of 19 questions passed, so it isn't in the game.

The hidden page at `play.html#maker` shows every check for your own notes.

## Languages

The menus come in 14 languages: English, Spanish, French, Portuguese, German, Italian, Vietnamese, Filipino, Russian, Arabic, Hindi, Chinese, Japanese and Korean. The ready samples are in English. So are the privacy and safety lines, except in Spanish, because a wrong translation there could mislead someone.

## Racing a friend

The whole race is inside the link: the questions, the settings and up to 6 recorded ships. No server holds anything. A friend's run comes back as a code under 150 characters. Links have a checksum, so a cut-off one says so instead of breaking.

Live races are off until you turn them on in Settings, because players' devices connect directly and can see each other's network address. Turn it on and friends with the same link fly at the same time, with four set cheers and no chat. If a network blocks it, nothing breaks and the recorded ships fly as usual.

## Ships, coins and the season

Nothing you wear changes who wins, and nothing costs real money. Coins come from distance flown, a new best and fixed mistakes. They buy ships, skins, trails, beams, launch styles, victory moves and name banners: 155 things in all, drawn by code in this repository. A few only come from the season or the daily gifts. A question already paid twice in one day pays nothing more, so repeating easy ones doesn't earn.

Crates cost 200 coins. The odds are printed on the page and never change: 42% common, 28% uncommon, 18% rare, 8% epic, 3% legendary, 1% cosmic. A test opens 100,000 of them and compares. The prize is saved before the animation starts, so skipping it is always safe.

XP comes from learning, never from winning. The season has 40 levels and no end date, and the daily gift counts the days you came, so missing one loses nothing.

Judges: the hangar has an "Unlock everything for this visit" switch.

## How the code is laid out

The rules are pure functions in `src/engine.ts`, and every number is in `src/tuning.ts`. The scene is three.js drawn very small and scaled up, with all words in normal HTML on top.

## What the answer checker can't do

It checks that two expressions are equal, not that one is simplified. Proofs, graphs, matrices, vectors, inequalities, intervals, lists of solutions, series, piecewise and complex answers are asked as choices instead.

## Who made it

A college senior designed WarpStudy and directed Claude Code, which wrote the code, the art, the lessons and the questions. Lessons made with AI can be wrong. Every question and its answer is in [QUESTIONS.md](QUESTIONS.md), with sources and how they were checked. If you find a mistake, please [open an issue](https://github.com/robertpierson/warpstudy/issues).

## What was not tested

- Real students. Nobody has used this in a class yet.
- Real phones. Phone sizes were tested in a desktop browser.
- Live races between two different networks. Two separate browsers on one computer found each other, raced and cheered over the real internet service.
- Real handwriting through a real camera. The scanner read seven made pages (one printed, five in handwriting-style fonts, one scribble) and refused the scribble, as it should. Real handwriting is harder.
- The menus in 13 languages other than English. AI wrote them all and no native speaker has read them. Safety lines, and lines a second check doubted, show in English: about 1 in 10 in most languages, 1 in 6 in Chinese and 1 in 3 in Hindi. Lessons stay in the language of your notes.
- The online helper with a real AI service. It is off, and it was tested with a pretend one.
- A real screen reader. Keyboard play, labels and spoken messages were tested by code.

[SIMULATION.md](SIMULATION.md) has the balance numbers. They come from computer players with guessed skill, not from people.

MIT license. See [CREDITS.md](CREDITS.md) and [LEGAL-CHECK.md](LEGAL-CHECK.md).
