# Things that need Shawn

Nothing here stops the game from working. In order of worth:

1. **Submit on Devpost.** `submission/SUBMIT.md` says what goes in each box.
2. **Upload the video to YouTube.** The title and description are in `submission/video/youtube.txt`.
3. **MoonlightC.** The button works with the engine MoonlightC uses. On December 28 I started that engine (llama-server) myself, on MoonlightC's address and with its settings, with the model qwen3.5:9b. The game connected and wrote a full lesson from weather notes: 16 questions kept, 3 thrown out, in about three minutes. Your MoonlightC app was open, but it had not downloaded its engine yet, so I have not seen the two talk to each other. To do that: in MoonlightC open Settings, Local models, Get the engine, chat with a model once, then press Connect MoonlightC in the game.
4. **Using your own AI from the live website.** The Windows app works with no setup. From the website, Ollama must be told to trust that one address: set the Windows user environment variable `OLLAMA_ORIGINS` to `https://robertpierson.github.io` (never `*`), then restart Ollama. I did not change it, because it is a system setting. Chrome will also ask you to allow the site to reach this computer.
5. **Vercel is paused.** Your other sites there (MoonlightC and Daily Digs too) answer "Payment required". I changed nothing on Vercel. This game is on GitHub Pages, as you chose.
6. **The online helper is off.** It lets someone with no AI of their own get a lesson written on a server. I tested it with a pretend AI service only, never on a real host or with a real key. To turn it on:
   - Host this repository somewhere that runs `api/deck.ts` (Vercel does, once your account is unblocked).
   - In the host's settings, add `AI_API_KEY` (never put it in the code), `AI_PROVIDER` (`anthropic` or `openai`), `AI_MODEL` (a model name from that provider) and `SITE_ORIGIN` (`https://robertpierson.github.io`).
   - Set a spending limit in the provider's own dashboard first. The helper allows 5 requests an hour per person and 100 a day (`AI_PER_HOUR`, `AI_PER_DAY`), but those counts live in memory and start over when the host restarts it, and a script can pretend to be the website. The provider's limit is the real stop.
   - In `play.html`, put the helper's full address in `<meta name="helper" content="">`, then publish again. The button appears on the notes page.
   - Read the provider's rules about age first. Google's Gemini API terms do not allow it in an app that people under 18 are likely to use, so pick a provider whose terms fit.
7. **Try a live race across two homes.** I tested it with two separate browsers on this computer, connecting through the real internet service. I could not test two different networks. Some school networks will block it, and then the recorded ships fly as usual.
8. **The Windows app is not signed.** Windows will say it doesn't know the publisher. A signing certificate costs money, so I left it.
9. **Your own runs.** Open `play.html#record` on the site, fly each ready topic, press Save my runs, and give the file to Claude Code. Until then no "Shawn, recorded" ship appears anywhere, because I won't make one up.
