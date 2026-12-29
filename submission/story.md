## Inspiration

You ask an AI for homework help and it gives you a giant wall of text. You read it, it makes sense, and by the next morning it's gone.

That's not just me complaining. In a [field experiment with nearly a thousand high school math students](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education), the kids with a plain AI chat did 48% better while they were practicing with it. Then they did 17% worse than everyone else on an exam without it. A version that held back the answers didn't have that drop.

I run a nonprofit that teaches AI literacy. I wanted something where the AI does the boring prep and you do the actual thinking.

## What it does

WarpStudy turns your notes into a short lesson, then a spaceship race with a black hole behind you.

You guess first. You'll probably be wrong, and that's fine. Then you get a few cards with real examples, and your page of notes folds into a paper plane, and the plane turns into your ship.

Every right answer flies you farther. Miss one and the black hole eats that idea and gets bigger. Clues and wrong guesses mean you fly less, but you never get knocked out. If three clues still don't help, it solves a problem like yours one step at a time, then gives you your question again.

It gets hungry overnight too. Stuff you haven't used in a while drifts back toward it. Remember one and its star lights up in your sky. [This link pretends it's tomorrow](https://warpstudy.netlify.app/play.html#tomorrow).

You don't pick from a list of topics. You use your own notes. Point your camera at the page, or open a PDF, a Word file or slides, and it builds the lesson and the race on your own device. If your handwriting is too messy, it tells you.

Some of the lesson cards lie to you on purpose, and you have to catch it and fix it. Friends can join your party with a code, or you can send a link and they race your recorded ship.

It runs in your browser. No account, no ads, no tracking.

## What makes it different

Most study games reward what you already know. WarpStudy is built around what you got wrong.

Every idea you miss feeds the black hole behind your ship. To finish, you fly into it and try to win each idea back with new facts, so memorizing the old answer won't save you. Then one last question puts an idea somewhere you've never seen it.

Your mistakes aren't a penalty at the end. They are the last level.

## How we teach (and why it works)

The methods have evidence behind them. The game itself hasn't been tested with students yet.

**You pull answers out of your own head, on more than one day.** A [2026 review of 53 school studies](https://theeconomyofmeaning.com/2026/10/31/do-retrieval-practice-spaced-practice-and-interleaving-work-in-real-classrooms/) found modest gains from quizzing yourself, spreading it out, and mixing topics. Quizzing was clearest for facts. It wasn't shown to help with using ideas in new places.

**So we ask in new places.** In [lab studies with college students](https://www.learningscientists.org/blog/2026/9/17), people quizzed with different examples got 68% right on new questions. People who saw the same example again got 53%.

**We mix up stuff that looks the same.** Across [54 seventh grade classes](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-spaced-and-interleaved-mathematics-practice-rohrer-hartwig.pdf), mixed math practice got 61% against 38% on a surprise test a month later.

**The wrong guess is where you learn it.** Say $40 for "10% off $50, then 10% off again" and the game asks what went wrong. Then it tells you: the second cut comes off $45, not $50.

**Going fast gets you nothing.** When the clock runs out you get a clue. You can turn it off.

## What we left out on purpose

**Streaks**, because missing one day shouldn't feel like losing. **Fading stars**, because Duolingo's own researchers wrote that [many students practiced "just to keep the tree gold"](https://aclanthology.org/P16-1174.pdf). **"You can do it" mindset messages**, because a [review of 63 studies](https://artscimedia.case.edu/wp-content/uploads/sites/141/2022/11/15112145/Macnamara-Burgoyne-2022-Preprint.pdf) found a tiny effect that didn't hold up after correcting for bias.

## How we built it

I designed the game and directed Claude Code, which wrote the code, the art, the music and the questions. It helped write this page too.

It's plain TypeScript. The ships are real 3D shapes drawn super small in 32 colors, so they look like pixel art but can still turn and fold. All the words are normal HTML, so you can play with a keyboard. The cartoon parts of the video were made by scripts in Blender, and the voice is a free AI voice.

An AI never decides if you're right. Code does. It knows x(3x + 2) equals 3x² + 2x because it checks both at 18 points.

## Challenges we ran into

**Making help cost something, but not too much.** At first you could miss on purpose, take everything back from the black hole, and it was actually a decent plan. I changed the numbers until it wasn't.

## Accomplishments that we're proud of

The page that folds into your ship has your lesson's real words on it.

## What we learned

A race is a good reason to answer a question, but only if one mistake doesn't end it.

## How we tested it

- AI models solved 459 ready questions without seeing our answers. All but one matched, and on that one the model was wrong. A few questions have changed since.
- 484 automatic tests check the rules. Another 68 play the real game in a browser.
- In a simulation, a clearly better player wins 88% of races, and missing on purpose wins 8%. Those are computer players with guessed skill.

Real students haven't tested it yet. That's the biggest thing missing.

## What's next

Test it with a class. Everyone flies the same topics, but only half of their ideas come back on later days. Two weeks later everyone gets new questions on all of them. If the ideas that came back aren't clearly ahead, the flight isn't working and I change it.
