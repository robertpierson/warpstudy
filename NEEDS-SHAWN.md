# Things that need Shawn

Nothing here stops the game from working. In order of worth:

1. **Submit on Devpost.** `submission/SUBMIT.md` says what goes in each box.
2. **Upload the video to YouTube.** The title and description are in `submission/video/youtube.txt`.
3. **MoonlightC.** Its built-in engine (llama-server) answers on `http://127.0.0.1:39391`, but only while MoonlightC has a local model loaded, and it was not answering while I built this. The smallest change it needs is a switch like "Let local apps use my model" that starts the engine and keeps it on. The game already tries that address first when you press Connect MoonlightC. I tested that path with a stand-in server, not with the real app.
4. **Using your own AI from the live website.** On `http://127.0.0.1` it works with no setup. From the website, Ollama must be told to trust that one address: set the Windows user environment variable `OLLAMA_ORIGINS` to `https://robertpierson.github.io` (never `*`), then restart Ollama. I did not change it, because it is a system setting. Chrome will also ask you to allow the site to reach this computer.
5. **Vercel is blocked.** Making a new project answered "Your Team exceeded our fair use limits and has been blocked." I did not try to get round it. The live site is on GitHub Pages.
6. **Your own runs.** Open `#record` on the site, fly each ready topic, press Save my runs, and give the file to Claude Code. Until then no "Shawn, recorded" ship appears anywhere, because I won't make one up.
