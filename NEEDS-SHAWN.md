# Things that need Shawn

Nothing here stops the game from working. In order of worth:

1. **Submit on Devpost.** `submission/SUBMIT.md` says what goes in each box.
2. **Upload the video to YouTube.** The title and description are in `submission/video/youtube.txt`.
3. **MoonlightC.** Its built-in engine (llama-server) answers on `http://127.0.0.1:39391`, but only while MoonlightC has a local model loaded, and it was not answering while I built this. The smallest change it needs is a switch like "Let local apps use my model" that starts the engine and keeps it on. The game already tries that address first when you press Connect MoonlightC. I tested that path with a stand-in server, not with the real app.
