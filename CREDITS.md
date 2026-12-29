# Credits

All art, animation, music and sound effects in the game are drawn or played by its own code. There are no image, font, music or sound files from anywhere else. The text uses the fonts already on your device.

The lessons and questions were written by Claude Code (Anthropic) for this game. Their sources are at the end of [QUESTIONS.md](QUESTIONS.md).

## Packages inside the game

| Package | License | Used for |
|---|---|---|
| [three](https://github.com/mrdoob/three.js) | MIT | Turning, banking and folding the ships |
| [wordlist-english](https://github.com/jacksonrayhamilton/wordlist-english) | MIT, built from the [SCOWL](http://wordlist.aspell.net/) word lists | Telling a typo from a different real word |
| [PP-OCRv5 latin mobile](https://huggingface.co/PaddlePaddle/latin_PP-OCRv5_mobile_rec_onnx) by PaddlePaddle | Apache-2.0 | The model that reads letters in a scan, on your device |
| [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) | MIT | Runs that model in the browser |
| [PDF.js](https://github.com/mozilla/pdf.js) | Apache-2.0 | Opens PDF notes on your device |
| [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | Apache-2.0 | Made the short sample that the friend's voice in the video copies. Not in the game |
| [Chatterbox](https://github.com/resemble-ai/chatterbox) | MIT | The AI voice in the video, by Resemble AI. Not in the game |
| [misaki](https://github.com/hexgrad/misaki) | MIT | Turns the video's script into sounds for that voice. Not in the game |
| [trystero](https://github.com/dmotz/trystero) | MIT | Connecting players in a live race |

## Packages used to build and test it

vite, typescript, vitest, @playwright/test, @axe-core/playwright and electron-builder (MIT, Apache-2.0 and MPL-2.0). They are not part of the game that is served.

## The Windows app

The app is the same game inside [Electron](https://github.com/electron/electron) (MIT), which contains Chromium. Their full license texts are packed with it.

## The video

The menu icons, coins, chest and present were modelled by code in Blender too (`tools/props3d.py`). The story scenes were modelled and animated by code in [Blender](https://www.blender.org/) (`tools/story3d.py`). Every model in them was made for this film, and the ships are the game's own. The sound is the game's own.
