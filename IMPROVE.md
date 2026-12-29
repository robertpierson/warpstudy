# Improve loop

Each round I (Claude) play the whole game as someone else, write down the five worst things, and fix them. The scores are my own guesses, out of 10. No real person has scored anything here.

## Round 1: a judge with 90 seconds

Fun 8, looks 9, teaching 7, clarity 8, bugs 8.

| The worst things | What I did |
|---|---|
| The lesson was only words, and "a wall of text" is the thing this game is against ([picture](shots/improve/1a-words-only.png)) | All 38 lesson cards now have a small picture. It shows the setup with a question mark, and fills in when you get it ([picture](shots/improve/1c-after.png)) |
| The "Save my progress" bar sat over every screen until it was answered ([picture](shots/improve/1b-save-bar.png)) | It now waits on the menu and the results |
| The panel blinked when you got a card right, so your eyes lost their place | It stays still and only the picture moves |
| "Use my notes", the most useful part, was below the topics where a judge in a hurry never looks | It is now a tile next to them |
| Gallery picture 7 showed "after" but not "before" | It is taken from a run where the first guess was wrong |

After: fun 8, looks 9, teaching 9, clarity 9, bugs 8.

## Round 2: a bored 13-year-old who skips the lesson and mashes buttons

Fun 8, looks 9, teaching 8, clarity 7, bugs 7.

| The worst things | What I did |
|---|---|
| A dead end. After the last clue, with the clock off, the only way on was to make up a wrong answer ([picture](shots/improve/2a-dead-end.png)) | "Show me how" is there after the last clue. It flies the same 60 as a miss |
| Typing "idk" counted as a wrong guess, then said "You already tried that one" forever | "idk", "?", "no idea" and the like now ask for a clue: "Fair enough. Here's a clue." |
| Skipping the lesson and doing badly gave no way back to it ([picture](shots/improve/2b-results.png)) | "See the lesson" is on the results, next to what you missed |
| "Your guess: Not that one." said nothing | It only shows when there is a real reason to give |
| Short names on the map had slid off their ship, from a fix I made in stage 8 | The name only moves as far as it needs to |

After: fun 8, looks 9, teaching 9, clarity 9, bugs 9.

## Round 3: a 7-year-old

Fun 8, looks 9, teaching 6, clarity 6, bugs 8.

| The worst things | What I did |
|---|---|
| No ready topic was for early grades, so the first lesson was percents | A ninth topic, "Make a ten", with egg boxes: 52 race questions and 5 lesson cards ([picture](shots/improve/3c-lesson.png)) |
| The level was only in Settings and far down the launch pad | It is at the top of the topic page, and Early grades puts "Make a ten" first ([picture](shots/improve/3a-level.png)) |
| "Read it to me" was a small button in a corner | At the early level it is big and sits under every question ([picture](shots/improve/3b-race.png)) |
| On a phone, four one-digit answers took four full rows and went off the screen | Short answers sit side by side |
| "+200" landed on top of the zone's name on a phone | It appears above it |

A separate helper solved the 54 new questions without seeing the answers. All 54 matched. It said five were worded too hard for a 7-year-old, and I rewrote them.

After: fun 8, looks 9, teaching 9, clarity 9, bugs 9.

## Round 4: a blind player with only the keyboard and the live region

I played from the menu to the results with Tab, Enter and typing, and logged only the focused control and what the live region said. This is not the same as a real screen reader, which I could not test.

Fun 8, looks n/a, teaching 6, clarity 7, bugs 7.

| The worst things | What I did |
|---|---|
| Each lesson card moved focus to its question, so the example above it was never heard ([picture](shots/improve/4a-example-first.png)) | The example is said when the card opens |
| "The big idea" said only its title | It says the idea and the comparison |
| A Shield or Scout was offered after the last question, when it can't be used, and took the focus | It is only offered when a question is left to use it on |
| The choice of Shield or Scout was never said | "Two clean answers in a row. Pick one." is part of the message |
| New questions didn't say their number or worth, and the launch pad said its title twice but not how long the race takes | Both are said once |

After: fun 8, teaching 9, clarity 9, bugs 9.

## Round 5: someone with terrible notes

I pasted seven kinds: a lecture scribble, copied slides, one long breath with no full stops, Spanish, three lines, junk, and a word list.

Fun 8, looks 9, teaching 6, clarity 7, bugs 7.

| The worst things | What I did |
|---|---|
| One long breath with six real facts got "I couldn't find any facts in there" | It is cut where a new fact starts, still word for word, and makes a race ([picture](shots/improve/5a-long-breath.png)) |
| Notes with no heading were named after their first line, which gave away the first answer | They are named after the word they use most |
| The guess before the lesson was word for word the same as lesson card 1 ([picture](shots/improve/5b-lesson.png)) | It asks the same fact another way when it can |
| "golgi --> packages proteins" was not read as a pair | Arrows count now |
| "1793–94" was cut in half, and "doesnt" was offered as an answer | Neither happens |

After: fun 8, looks 9, teaching 8, clarity 9, bugs 9. These lessons are still only the student's own lines. A real lesson needs an AI, and the page says so.

I also let a script try to break it: about 2,000 random clicks, junk answers, half links, broken saves, reloads and window sizes over five fixed seeds. Nothing crashed, no screen came up empty, and no typed code ran. One thing did turn up in the zoom test: the planet name kept fading behind the pause menu. It is cleared now.

## Round 6: a calculus student

I did the Derivatives lesson and hard races on a laptop and a phone, typing the way students do, and tried 36 spellings of right answers.

Fun 8, looks 9, teaching 8, clarity 7, bugs 6.

| The worst things | What I did |
|---|---|
| "e^3x + 3xe^3x" was marked wrong and cost a level. Only one pair of missing brackets was ever tried ([picture](shots/improve/6a-brackets.png)) | It asks for brackets, and costs nothing |
| After a right answer the page never showed the answer ([picture](shots/improve/6b-answer.png)) | It does for typed math |
| In the hill picture the bottom was flat too, so "at the bottom" was not really wrong | The hill climbs from its first step |
| Typing f'(x)= got "I can't read "'" here" | It says to type only the answer |
| The eight math keys took two rows on a phone and pushed the clue button down | They fit on one row |

A security review of my last commit also found that a huge junk line could make the notes page slow. Each cut now looks at a small window, and a test times it.

After: fun 8, looks 9, teaching 9, clarity 9, bugs 9. "sin x" without brackets still gets a free "try again", as the plan for this game asks.

## Round 7: a player on mute

Two races on a phone and a laptop with the sound off from the first screen. I checked every sound the game makes against what shows on screen at the same moment.

Fun 8, looks 8, teaching 9, clarity 7, bugs 8.

| The worst things | What I did |
|---|---|
| No way to turn the sound off from the menu. You had to find Settings, or start a race | A sound button sits by "Still the town" ([picture](shots/improve/7a-mute.png)) |
| On a phone, "Your best behind 120" ran under the next planet's name and the fan's speech bubble ([picture](shots/improve/7b-labels.png)) | It sits above both |
| The results said "After: not yet" when no first guess was made. After what? | It says "Last question: not yet" |
| Nothing is carried by sound alone | Kept. Right, wrong, clues, calls, passing and time warnings all have words |

After: fun 8, looks 9, teaching 9, clarity 9, bugs 9.

## Round 8: Shawn looked at it

These are Shawn's own complaints, not mine.

| What was wrong | What I did |
|---|---|
| The logo looked bad. My second try had stripes, shadows and speed lines and was still too much | Flat letters on one line. The A is a paper plane |
| The menu looked bad: a stack of plain buttons over the town | One big Play button, and five places along the bottom with their own small pictures |
| The site dropped you straight into the game | A front page where you can answer four real questions and fly before you press Play |
| The video's story was flat | The story is now 3D, with the real game in the middle |
| Playing meant using the browser | There is a Windows app too |
| A connected AI showed its file path as its name | It says "The model loaded there" |

## Round 9: understanding, not scores

Shawn's five changes, then the problems I found while testing them.

| What was wrong | What I did |
|---|---|
| Some second and third clues only said the first one again | Every clue now adds a step |
| Three clues and a miss ended in the answer | A solved example, then the same question once more |
| Results opened with distance | They open with ideas: Knew it, Fixed it, Still shaky |
| With the lap added, missing on purpose won 18% in the simulation | The tailwind starts later. It wins 8% now |
| Five "same idea, new facts" questions were filed under a different idea | The lap only takes a question on the same idea, and one was rewritten |
| When a Shield covered the miss, the lap said "wins back 0" and then "+0" | It says you lost no distance and this one is just for you |
| The lowest level was called Easy, which stings when you miss | It is called Gentle |
| With pasted notes, one "idea" was several lines, so missing one line and getting another could say Fixed it | Each line is its own idea, and the results name the line |
| After a pause, the keyboard lost its place inside an example | It goes back to the heading |

Then random players flew 37 races through the real screens at three sizes. No crash, no dead end, nothing off the edge of the screen.

## Round 10: Shawn's add-on, and the town

| What was wrong | What I did |
|---|---|
| The town and its characters got in the way | A plain space dock. The ship is the star, and people are one astronaut shape in different colors |
| Nothing asked if you still knew an idea later | "Still know it?" on a later day, with a star for each idea |
| The last question was often close to one you had just seen | A new world question, about something that never appeared |
| A friend's run only told you who won | It also tells you who to ask about the question you missed |
| The fractions star picture was hard to read | A pie with one piece out |

## Round 11: Shawn plays it

| What was wrong | What I did |
|---|---|
| The right answer was second on four of the five questions in the first lesson, in the same place every time | The order is new each time a page opens, and the right answer never sits in one place three times running. The race was already even: over 1,071 test races each place came up about equally often |
| The race settings were a long page after you had already pressed Play | They are on the menu, next to your ship: topic, length, difficulty, level, clock and your guess. Play starts right away |
| Scanning wanted a photo file, and guessed at messy writing | A live camera finds the page, takes the picture by itself, and says so when it can't read it |
| The front page's four sample questions always showed answers in the same order | They move too |
| The game opened on ready topics, not on your notes | The lobby asks for your notes first. Samples are one small button |
| The shop looked like a locker | A daily shop with six rarities that go in order, and a clock until the next one |
| Daily gifts were dull, and ships were all named alike | Things you can only get from gifts or the season, and a name for each ship, like XR-7 Swiftwing |
| Friends had its own page, and settings were thin | Three party places in the lobby with an invite button. Settings fill the screen, in eight parts |
| There was no first visit | A name, a grade that sets the difficulty, and a first paint job. All of it can be skipped |
| Menus came in two languages | 14, written by an AI on this computer and not yet read by native speakers |
| The question box covered too much of the race | It is smaller and sits lower |
| The music sounded like a speech was coming | Bouncy arcade music |
| A strange beam came out of the ship at the end | The ship dashes through a tear at the edge instead |
| It was good, but not something kids would pick | Blip, a co-pilot who is sure and often wrong. You teach it |
