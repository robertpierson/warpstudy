
---

# How these were checked

1. The game's own code works out every math answer: sums with exact fractions, slopes by small steps.
2. All 170 questions in the first four topics were solved a second time from scratch by a separate Claude helper that saw only the notes and the questions. All 170 answers matched. It also flagged nine questions for wording, and those were rewritten. For the four later topics (fractions, photosynthesis, supply and demand, language models) the same was done again: 192 of 192 answers matched. It flagged one question with two fair answers and several with loose wording, and those were rewritten. The ninth topic, Make a ten, was checked the same way: 54 of 54 matched, and five were reworded to be easier to read.
3. The facts were compared with the pages below, which were opened and read on December 28, 2026.

No teacher or student has checked them yet. If you find a mistake, please open an issue on GitHub.

## Sources

**How cells divide**
- Mitosis and meiosis: [National Human Genome Research Institute, Mitosis](https://www.genome.gov/genetics-glossary/Mitosis) and [Meiosis](https://www.genome.gov/genetics-glossary/Meiosis)
- Phases, cytokinesis and checkpoints: [OpenStax Concepts of Biology, 6.2 The Cell Cycle](https://openstax.org/books/concepts-biology/pages/6-2-the-cell-cycle)
- Checkpoints and cancer: [OpenStax Concepts of Biology, 6.3 Cancer and the Cell Cycle](https://openstax.org/books/concepts-biology/pages/6-3-cancer-and-the-cell-cycle)
- Chromosome numbers: [NHGRI Chromosomes Fact Sheet](https://www.genome.gov/about-genomics/fact-sheets/Chromosomes-Fact-Sheet) for humans, and [Wikipedia's list of chromosome counts](https://en.wikipedia.org/wiki/List_of_organisms_by_chromosome_count) for the animals and the pea. The animal numbers rest mostly on that one list.
- Some books, OpenStax included, add a fifth phase called prometaphase. The lesson uses the four most schools teach.

**Why World War One started**
- Dates and order: [Wikipedia, July Crisis](https://en.wikipedia.org/wiki/July_Crisis) and [HISTORY, Austria-Hungary declares war on Serbia](https://www.history.com/this-day-in-history/july-28/austria-hungary-declares-war-on-serbia)
- Alliances, militarism, imperialism and nationalism as causes: [Wikipedia, Causes of World War I](https://en.wikipedia.org/wiki/Causes_of_World_War_I)
- Historians still argue about how much each cause mattered. The lesson keeps to the order of events and the causes most schools teach.

**Photosynthesis**
- The recipe, stomata, chloroplasts, the two stages and why hot, dry days slow it down: OpenStax Concepts of Biology, [5.1 Overview](https://openstax.org/books/concepts-biology/pages/5-1-overview-of-photosynthesis), [5.2 The Light-Dependent Reactions](https://openstax.org/books/concepts-biology/pages/5-2-the-light-dependent-reactions-of-photosynthesis) and [5.3 The Calvin Cycle](https://openstax.org/books/concepts-biology/pages/5-3-the-calvin-cycle)
- Green light and chlorophyll: [National Geographic Education, Photosynthesis](https://education.nationalgeographic.org/resource/photosynthesis/)
- The lesson counts whole molecules and leaves out many small steps. Real leaves use a little green light too.

**Supply and demand**
- The laws of demand and supply, equilibrium, surplus and shortage: [OpenStax Principles of Economics 3e, 3.1](https://openstax.org/books/principles-economics-3e/pages/3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services)
- Shifts, substitutes and complements: [OpenStax Principles of Economics 3e, 3.2](https://openstax.org/books/principles-economics-3e/pages/3-2-shifts-in-demand-and-supply-for-goods-and-services) and [Wikipedia, Supply and demand](https://en.wikipedia.org/wiki/Supply_and_demand)
- The stories and prices are made up. Real markets have more going on than one curve.

**How AI language models work**
- Tokens, next-token guesses, training and context: [Google, Machine Learning Crash Course: LLMs](https://developers.google.com/machine-learning/crash-course/llm), with its pages on [transformers](https://developers.google.com/machine-learning/crash-course/llm/transformers) and [tuning](https://developers.google.com/machine-learning/crash-course/llm/tuning)
- Context window, fine-tuning and tokens in short definitions: [Anthropic glossary](https://platform.claude.com/docs/en/about-claude/glossary)
- Hallucination and bias: [Wikipedia, Large language model](https://en.wikipedia.org/wiki/Large_language_model)
- The percentages in the questions are made up to show the idea.

**Fractions**
- The words and methods follow [OpenStax Prealgebra 2e, 4.1 Visualize Fractions](https://openstax.org/books/prealgebra-2e/pages/4-1-visualize-fractions). The answers are checked by exact math.

**Percent changes** and **Derivatives** are worked out from the rules, so the check is the math itself.

## The solved examples

Every question has a solved example with other facts, opened after the third clue. All are in our own words, and none is copied. The game's code works out every number answer again, and checks that no example uses the same facts as its question or its twin (`tests/examples.test.ts`). Nothing is fetched while someone plays. The history, biology, economics and computer examples use the same pages as their lessons above. Outside facts that only the examples use, read on December 28, 2026:

- Chromosome numbers for yeast (32), cats (38) and potatoes (48): [Wikipedia, List of organisms by chromosome count](https://en.wikipedia.org/wiki/List_of_organisms_by_chromosome_count)
- Sea stars can grow a lost arm back: [NOAA, Are starfish really fish?](https://oceanservice.noaa.gov/facts/starfish.html)
- Everyday stories, prices and made-up countries are ours.

## How it teaches

These pages were opened and read on December 28, 2026. They are about the methods. None of them tested this game.

- Quizzing yourself (0.37), spreading practice out (0.20) and mixing topics (0.40) helped in a review of 53 school studies with 7,303 students. The gains are modest. Quizzing was clearest for facts, and there was no clear gain for concepts or for using ideas in new places: [The Economy of Meaning, October 2026](https://theeconomyofmeaning.com/2026/10/31/do-retrieval-practice-spaced-practice-and-interleaving-work-in-real-classrooms/). This is a summary of the paper. I did not read the paper itself.
- Quizzing with different examples led to 68% right on new questions, against 53% with the same example, in lab studies with college students: [The Learning Scientists, September 2026](https://www.learningscientists.org/blog/2026/9/17), about a 2017 study by Butler and others.
- Mixed math practice led to 61% against 38% on a surprise test a month later, in 54 seventh grade classes: [Rohrer and Hartwig](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-spaced-and-interleaved-mathematics-practice-rohrer-hartwig.pdf)
- Mistakes people were sure about are more likely to be fixed by feedback, but some come back after a week. That is why a missed "Call it" returns first: [Duke Today, 2012](https://today.duke.edu/2012/02/hypercorrection)
- Many Duolingo students said they practiced "just to keep the tree gold": [Settles and Meeder, 2016](https://aclanthology.org/P16-1174.pdf). That is why stars never fade.
- Growth mindset programs had a small overall effect (0.05) across 63 studies with 97,672 students, and it was not significant after correcting for bias: [Macnamara and Burgoyne, preprint](https://artscimedia.case.edu/wp-content/uploads/sites/141/2022/11/15112145/Macnamara-Burgoyne-2022-Preprint.pdf). Other researchers disagree with that review. The game has no such messages.

The 43 new world questions and the 9 look-alike pairs use the facts listed above, or numbers we made up. A local model (qwen3.5:9b) solved the 43 without seeing our answers. It matched on 42. On the other one it said a plant takes in carbon dioxide through its roots, which is wrong.
