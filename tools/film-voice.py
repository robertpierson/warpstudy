# Speaks each line of tools/film-lines.json with Chatterbox (MIT, Resemble AI). The voice is an AI, and the sound carries its inaudible AI watermark.
# python tools/film-voice.py <out folder> <friend's reference voice.wav> [line numbers to redo]. Records several takes, drops the ones a listener model mishears, keeps the liveliest.
import json, os, re, sys, wave
import numpy as np, torch, librosa
from chatterbox.tts import ChatterboxTTS
from transformers import pipeline
out, friend = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True); lines = json.load(open('tools/film-lines.json', encoding='utf8')); only = [int(x) for x in sys.argv[3:]] or range(len(lines))
tts = ChatterboxTTS.from_pretrained('cuda'); hear = pipeline('automatic-speech-recognition', 'openai/whisper-small.en', device=0, dtype=torch.float16)
words = lambda s: re.sub(r"[^a-z' ]", ' ', s.lower().replace('-', ' ')).split()
def far(a, b):
    d = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        p, d[0] = d[0], i
        for j, y in enumerate(b, 1): p, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, p + (x != y))
    return d[-1]
lf = f'{out}/lens.json'; lens = json.load(open(lf)) if os.path.exists(lf) else {}
for i in only:
    l = lines[i]; say = l.get('spoken', l['text']); best = None
    for k in range(6):
        torch.manual_seed(100 * k + i); mood = (0.65, 0.8, 0.95)[k % 3]
        a = tts.generate(say, exaggeration=mood, cfg_weight=0.35 if mood < 0.9 else 0.3, temperature=0.8, audio_prompt_path=friend if l.get('voice') == 'friend' else None).squeeze().cpu().numpy(); a, _ = librosa.effects.trim(a, top_db=32); a = np.concatenate([a, np.zeros(1200, a.dtype)])
        got = hear({'raw': librosa.resample(a, orig_sr=tts.sr, target_sr=16000), 'sampling_rate': 16000})['text']; miss = far(words(say), words(got)); f, _, _ = librosa.pyin(a, fmin=65, fmax=420, sr=tts.sr); f = f[~np.isnan(f)]; life = float(np.std(12 * np.log2(f / np.median(f)))) if len(f) > 9 else 0.0; rate = len(words(say)) / (len(a) / tts.sr)
        score = -3 * miss + min(life, 5) - 2 * max(0, 2.2 - rate) - 2 * max(0, rate - 4.6)
        if best is None or score > best[0]: best = (score, a, got.strip(), miss, life, rate)
    if l.get('voice') == 'friend': tts = ChatterboxTTS.from_pretrained('cuda')
    _, a, got, miss, life, rate = best; a = a / np.abs(a).max() * 0.85
    w = wave.open(f'{out}/{i}.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(tts.sr); w.writeframes((a * 32767).astype(np.int16).tobytes()); w.close(); lens[str(i)] = round(len(a) / tts.sr, 2); json.dump(lens, open(lf, 'w')); print(i, lens[str(i)], f'wrong {miss} pitch {life:.1f} speed {rate:.1f}', '|', got, flush=True)
