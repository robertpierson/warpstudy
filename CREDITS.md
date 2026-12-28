# Credits

All art, animation, music and sound effects in the game are drawn or played by its own code. There are no image, font, music or sound files from anywhere else. The text uses the fonts already on your device.

The lessons and questions were written by Claude Code (Anthropic) for this game. Their sources are at the end of [QUESTIONS.md](QUESTIONS.md).

## Packages inside the game

| Package | License | Used for |
|---|---|---|
| [three](https://github.com/mrdoob/three.js) | MIT | Turning, banking and folding the ships |
| [wordlist-english](https://github.com/jacksonrayhamilton/wordlist-english) | MIT, built from the [SCOWL](http://wordlist.aspell.net/) word lists | Telling a typo from a different real word |

## Packages used to build and test it

vite, typescript, vitest, @playwright/test, @axe-core/playwright (MIT, Apache-2.0 and MPL-2.0). They are not part of the game that is served.
