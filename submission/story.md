## Inspiration

Ask an AI for help with homework and you get a wall of text. It makes sense, and by the next morning most of it is gone.

There is good evidence that this is a real problem. In a [field experiment with nearly a thousand high school math students](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education), the group with a plain AI chat did 48% better while practicing with it, then 17% worse than everyone else on an exam without it. A version that held back answers did not have that drop.

I run a nonprofit that teaches AI literacy. I wanted something where the AI does the preparing and the student does the thinking.

## What it does

WarpStudy turns your notes into a short lesson, then a spaceship race with a black hole behind you. The black hole eats what you forget. You fly in and take it back.

You guess first, before you know anything. Then come a few small cards, each with a real example and a choice. After that, your page of notes lifts off, folds into a paper plane, and opens into your ship.

Every right answer flies you farther. Miss an idea and the black hole swallows it and grows. A clue or a wrong guess means you fly less, but you are never knocked out. If three clues aren't enough, you get a solved problem like yours, one step per tap, and then your own question again.

At the end you fly into the black hole. Each idea it ate comes back once with new facts, and a right answer pulls it out. Then one last question puts an idea somewhere it has never been.

It gets hungry overnight too. Ideas you haven't used in a while drift back toward it. Remember one and its star lights up in your sky. [This link pretends it is tomorrow](https://robertpierson.github.io/warpstudy/play.html#tomorrow).

It starts with your notes. Point your camera at the page, or open a PDF, a Word file or slides, and the game builds a lesson and a race from them on your own device. If your handwriting is too messy, it says so.

Some of the lesson cards lie to you on purpose, and you have to catch the mistake and fix it. Friends can join your party with a code before you pick the notes, or you can send a link and they race your recorded ship. If they got a question you missed, your results say who to ask.

It runs in a browser, or as a Windows app. No account, no ads, no tracking.

## How we teach (and why it works)

These methods have evidence behind them. The game itself has not been tested with students yet.

**You pull answers out of your head, on more than one day.** A [2026 review of 53 school studies](https://theeconomyofmeaning.com/2026/10/31/do-retrieval-practice-spaced-practice-and-interleaving-work-in-real-classrooms/) found modest gains from quizzing yourself, spreading practice out, and mixing topics. Quizzing was clearest for facts, and not shown for using ideas in new places.

**So we ask in new places.** In [lab studies with college students](https://www.learningscientists.org/blog/2026/9/17), being quizzed with different examples led to 68% right on new questions, against 53% when the same example came back.

**We mix what looks alike.** Across [54 seventh grade classes](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-spaced-and-interleaved-mathematics-practice-rohrer-hartwig.pdf), mixed math practice led to 61% against 38% on a surprise test a month later.

**A wrong guess is where the teaching happens.** Say $40 for "10% off $50, then 10% off again", and the game asks what went wrong. Then it tells you: the second cut comes off $45, not $50.

**Speed never scores.** When the clock runs out you get a clue. You can turn it off.

## What we left out on purpose

**Streaks**, because missing a day should not feel like losing. **Fading stars**, because Duolingo's own researchers wrote that [many students practiced "just to keep the tree gold"](https://aclanthology.org/P16-1174.pdf). **Growth mindset messages**, because a [review of 63 studies](https://artscimedia.case.edu/wp-content/uploads/sites/141/2022/11/15112145/Macnamara-Burgoyne-2022-Preprint.pdf) found a tiny effect that did not hold up after correcting for bias.

## How we built it

I designed the game and directed Claude Code, which wrote the code, the art, the music and the questions.

It is plain TypeScript. The ships are real 3D shapes drawn very small in 32 colors, so they look like pixel art but can still turn and fold. All the words are normal HTML, so a keyboard can reach them. The story in the video and the shop's chest and present were built by scripts in Blender, and the voice in the video is a free AI voice.

An AI never decides if you are right. Code does. It knows x(3x + 2) equals 3x² + 2x because it compares them at 18 points.

## Challenges we ran into

**Making help cost something, but not too much.** Taking ideas back from the black hole first made missing on purpose a decent plan. I changed the numbers until it wasn't.

## Accomplishments that we're proud of

The launch. The page that folds into the ship has the real words of your lesson on it.

## What we learned

A race is a good reason to answer a question, but only if a mistake doesn't end it.

## How we tested it

- AI models solved 459 ready questions without seeing our answers. All but one matched, and there the model was wrong. A few questions have changed since.
- 484 automatic tests cover the rules. Another 68 play the real game in a browser.
- In a simulation, a clearly better player wins 88% of races, and missing on purpose wins 8%. These are computer players with guessed skill.

Real students have not tested it yet. That is the biggest thing missing.

## What's next

Test it with a class. Each student flies the same topics, but only half of their ideas come back on later days. The other half do not. Two weeks later, everyone gets new world questions on all of them. If the ideas that came back are not clearly ahead, the flight is not working and I change it.
