## Inspiration

Ask an AI for help with homework and you get a wall of text. It makes sense, and by the next morning most of it is gone.

There is good evidence that this is a real problem. In a [field experiment with nearly a thousand high school math students](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education), the group with a plain AI chat did 48% better while practicing with it, then 17% worse than everyone else on an exam without it. A version that held back answers did not have that drop.

I run a nonprofit that teaches AI literacy. I wanted something where the AI does the preparing and the student does the thinking.

## What it does

WarpStudy teaches you one idea in a few minutes, then you race a spaceship with it.

You start with a guess, before you know anything. Then come three to five small cards, each with a real example and a choice. After that, your page of notes lifts off the launch pad, folds into a paper plane, and opens into your ship.

Every right answer flies you farther. A clue or a wrong guess means you fly less for that question, but you are never knocked out. Each clue is a bigger help than the last. If three aren't enough, you get a solved problem like yours, one step per tap, and then your own question again.

After the last question comes the fix-it lap. Each idea you missed returns once with new facts, and getting it right wins back part of the distance. The results open with what you understand now. Fixing a mistake gets the biggest cheer in the game.

There are nine ready topics, from adding past ten to derivatives. You can also paste your own notes, and the game builds a lesson and a race from them with no AI at all. Then send a friend a link, and they race your recorded ship on the same questions.

It runs in a browser, or as a Windows app. No account, no ads, no tracking.

## How we teach (and why it works)

**You guess first.** In [five experiments on pretesting](https://pubmed.ncbi.nlm.nih.gov/19751074/), people who tried questions before reading did better later, even on the ones they had missed. Those studies used one essay about vision, so the effect here may differ.

**You pull answers out of your head.** In a [well-known 2006 study](https://pubmed.ncbi.nlm.nih.gov/16507066/), students who practiced recalling a passage remembered more after a week than students who reread it. That is why at least half the medium and hard questions are typed.

**A wrong guess is where the teaching happens.** Common mistakes have their own reply. If you say $40 for "10% off $50, then 10% off again", the game first asks what went wrong and gives you three reasons to pick from. Then it tells you: the second cut comes off $45, not $50.

**Speed never scores.** When the clock runs out you get a clue. You can slow it down or turn it off.

## How we built it

I designed the game and directed Claude Code, which wrote the code, the art, the music and the questions.

It is plain TypeScript. The ships are real 3D shapes drawn very small in 32 colors and scaled up, so they look like pixel art but can still turn, bank and fold. All the words are normal HTML, so a keyboard or a screen reader can use them. Every sound is made from simple waves in the browser. The 3D story in the video was built by a script in Blender.

An AI never decides if you are right. Code does. It reads "sixty-four" and "128/2" as 64, and it knows x(3x + 2) equals 3x² + 2x because it compares them at 18 points.

## Challenges we ran into

**Folding paper.** The page has to become a plane and then a ship in midair, with your words still on it. Cutting the page along its creases first is what made it look like paper.

**Being fair about answers.** "sulfite" is one letter from "sulfate", and it is a different thing. So a near miss is never marked right. You're told to check your spelling.

**Making help cost something, but not too much.** I tested the rules with 6,000 simulated races for each matchup. The fix-it lap first made missing on purpose a decent plan, so I changed the numbers until it wasn't.

## Accomplishments that we're proud of

The launch. The page that folds into the ship has the real words of your lesson on it.

I am also proud that taking every clue, opening every example, clicking at random and doing nothing all lose to an honest weak player in the simulation, every time.

## What we learned

A race is a good reason to answer a question, but only if a mistake doesn't end it. Most of the design is about what happens in the ten seconds after you get something wrong.

## How we tested it

- Every math answer is worked out again by the game's own code.
- A separate AI helper solved all 416 questions in the ready topics without seeing the answers. All 416 matched. It flagged some for loose wording, and one had two fair answers. Those were rewritten, and I have replaced one more since.
- 396 automatic tests cover the rules, the clock and the answer checker. Another 58 play the real game in a browser, including one full race with only the keyboard.
- In the simulation, a clearly better player wins 88% of races and a slightly better one wins 65%. Missing on purpose wins 8%. These are computer players with guessed skill.

Real students have not tested it yet. That is the biggest thing missing.

## What's next

Put it in front of a real class and measure it. The game already has a test page: six questions before a lesson, six different ones after. Have teachers check the ready topics.
