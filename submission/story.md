## Inspiration

Ask an AI for help with homework and you get a wall of text. You read it, it makes sense, and by the next morning most of it is gone.

There is good evidence that this is a real problem. In a [field experiment with nearly a thousand high school math students](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education), the group with a plain AI chat did 48% better while practicing with it, then 17% worse than everyone else on an exam without it. A version built to hold back answers did not have that drop.

I run a nonprofit that teaches AI literacy, so I see both sides of this. I wanted something where the AI does the preparing and the student does the thinking.

## What it does

WarpStudy teaches you one idea in a few minutes, then you race a spaceship with it.

You start with a guess, before you know anything. Then come one big idea and three to five small cards, each with a real example and a choice. After that, your page of notes lifts off a rooftop, folds into a paper plane, and opens into your ship.

Every right answer flies you farther. If you use a clue or guess wrong, you fly less for that question, but you never stop and you are never knocked out. A perfect race reaches the edge of the universe. Then the first idea comes back with new facts, so you can see if it stuck.

There are nine ready topics, from adding past ten to derivatives. You can also paste your own notes, and the game builds a lesson and a race from them with no AI at all. Then send a friend a link, and they race your recorded ship on the same questions.

It runs in a browser, or as a Windows app. There is no account, no ads and no tracking.

## How we teach (and why it works)

**You guess first.** In [five experiments on pretesting](https://pubmed.ncbi.nlm.nih.gov/19751074/), people who tried questions before reading did better later, even on the ones they had missed. Those studies used one essay about vision, so I don't claim the same size of effect here.

**You pull answers out of your head.** In a [well-known 2006 study](https://pubmed.ncbi.nlm.nih.gov/16507066/), students who practiced recalling a passage remembered more after a week than students who reread it. After five minutes, rereading had looked better. At least half the medium and hard questions are typed for this reason.

**A wrong guess is where the teaching happens.** Common mistakes have their own reply. If you say $40 for "10% off $50, then 10% off again", the game says the second cut comes off $45, not $50.

**Speed never scores.** When the clock runs out you get a clue. You can slow it down or turn it off, and nobody is told why.

## How we built it

I designed the game and directed Claude Code, which wrote the code, the art, the music and the questions. I want to be open about that.

It is plain TypeScript. The ships are real 3D shapes drawn very small in 32 colors and scaled up, so they look like pixel art but can still turn, bank and fold. All the words are normal HTML, so a keyboard or a screen reader can use them. Every sound is made from simple waves in the browser. The 3D story in the video was built by a script in Blender.

An AI never decides if you are right. Code does. It reads "sixty-four" and "128/2" as 64, and it knows x(3x + 2) equals 3x² + 2x because it compares them at 18 points.

## Challenges we ran into

**Folding paper.** The page has to become a plane and then a ship in midair, with your words still on it. Scattering triangles looked like an explosion. Cutting the page along its creases first is what made it look like paper.

**Being fair about answers.** "sulfite" is one letter from "sulfate", and it is a different thing. So a near miss is never marked right. You get told to check your spelling and you fix it yourself.

**Making help cost something, but not too much.** I tested the rules with 6,000 simulated races for each matchup.

## Accomplishments that we're proud of

The launch. The page that folds into the ship has the real words of your lesson on it, so what you studied is the thing you fly.

I am also proud that taking every clue, clicking at random and doing nothing all lose to an honest weak player in the simulation, every time.

## What we learned

A race is a good reason to answer a question, but only if a mistake doesn't end it. Most of the design is about what happens in the ten seconds after you get something wrong.

## How we tested it

- Every math answer is worked out again by the game's own code.
- A separate AI helper solved all 416 questions in the ready topics without seeing the answers. All 416 matched. It flagged some for loose wording, and one had two fair answers. Those were rewritten.
- 357 automatic tests cover the rules, the clock and the answer checker. More tests play the real game in a browser, including one full race with only the keyboard.
- In the simulation, a clearly better player wins 81% of races and a slightly better one wins 62%. These are computer players with guessed skill.

Real students have not tested it yet. That is the biggest thing missing.

## What's next

Put it in front of a real class and measure it. The game already has a test page: six questions before a lesson, six different ones after. Have teachers check the ready topics. Then add more of them.
