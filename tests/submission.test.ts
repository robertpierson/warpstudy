import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { expect, test } from 'vitest';
const D = 'submission/', text = (f: string) => readFileSync(D + f, 'utf8'), words = (s: string) => s.replace(/\]\([^)]*\)/g, ']').split(/\s+/).filter((w) => /\w/.test(w)).length;
const probe = (f: string) => JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', f], { encoding: 'utf8' }));
test('every file is there and fits', () => {
  for (const f of ['story.md', 'tagline.txt', 'built-with.txt', 'links.txt', 'SUBMIT.md', 'gallery/cover.png', 'gallery/captions.txt', 'video/demo.mp4', 'video/captions.srt', 'video/thumbnail.png', 'video/youtube.txt']) expect(existsSync(D + f), f).toBe(true);
  expect(text('tagline.txt').trim().length).toBeLessThan(140); expect(text('built-with.txt').trim().split('\n').length).toBeLessThanOrEqual(25);
  const pics = readdirSync(D + 'gallery').filter((f) => /^\d.*\.png$/.test(f)); expect(pics.length).toBe(10);
  for (const f of [...pics, 'cover.png']) { const b = readFileSync(D + 'gallery/' + f); expect([b.readUInt32BE(16), b.readUInt32BE(20)], f).toEqual([1500, 1000]); expect(b.length).toBeLessThan(5e6); expect(text('gallery/captions.txt')).toContain(f); }
  for (const f of readdirSync(D + 'gallery').filter((f) => f.endsWith('.gif'))) expect(statSync(D + 'gallery/' + f).size).toBeLessThan(5e6);
});
test('the story has its headings, its length and no em dashes', () => {
  const s = text('story.md'); expect(words(s)).toBeGreaterThanOrEqual(700); expect(words(s)).toBeLessThanOrEqual(1000); expect(s).not.toMatch(/[—–]/);
  expect([...s.matchAll(/^## (.+)$/gm)].map((m) => m[1])).toEqual(['Inspiration', 'What it does', 'What makes it different', 'How we teach (and why it works)', 'What we left out on purpose', 'How we built it', 'Challenges we ran into', "Accomplishments that we're proud of", 'What we learned', 'How we tested it', "What's next"]);
});
test('the video plays to the end with sound', () => {
  const v = probe(D + 'video/demo.mp4'), pic = v.streams.find((s: { codec_type: string }) => s.codec_type === 'video'); expect(Number(v.format.duration)).toBeGreaterThan(100); expect(Number(v.format.duration)).toBeLessThan(180);
  expect([pic.width, pic.height, pic.codec_name]).toEqual([1920, 1080, 'h264']); expect(v.streams.some((s: { codec_type: string }) => s.codec_type === 'audio')).toBe(true);
  expect(execFileSync('ffmpeg', ['-v', 'error', '-i', D + 'video/demo.mp4', '-f', 'null', '-'], { encoding: 'utf8' })).toBe('');
}, 60000);
test('no key, password or private path in any file or any commit', () => {
  // Built from pieces so this file does not match itself. ocr/ is tesseract.js unchanged, whose packed binary looks like a key by chance.
  const bad = ['sk-' + '[A-Za-z0-9_-]{20,}', 'gh[pousr]' + '_[A-Za-z0-9]{30,}', 'AKIA' + '[0-9A-Z]{16}', 'AIza' + '[0-9A-Za-z_-]{35}', '-----BEGIN' + ' [A-Z ]*PRIVATE KEY', '[Uu]sers[/\\\\]+' + 'rober[/\\\\]', '@' + 'gmail\\.com'].join('|');
  const git = (...a: string[]) => { try { return execFileSync('git', a, { encoding: 'utf8', maxBuffer: 5e8 }); } catch (e) { if ((e as { status: number }).status === 1) return ''; throw e; } };
  expect(git('grep', '-lIE', '--untracked', bad)).toBe(''); expect(git('log', '--all', '--format=%h', '-G' + bad, '--', '.', ':!submission/video/demo.mp4', ':!ocr')).toBe(''); expect(git('log', '--all', '--format=%ae %ce')).not.toMatch(/gmail/);
}, 60000);
