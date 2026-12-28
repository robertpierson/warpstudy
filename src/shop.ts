// Coins, prizes and what you own. No screens in here, so all of it can be tested.
import { ITEMS, KINDS, type Item } from './items.ts';
import { MONEY, XP, type Rarity } from './tuning.ts';
import { S, keep, today, type Equip } from './save.ts';
import { rng, shuffle } from './rng.ts';
import { seasonLevel } from './learn.ts';
export type Kind = keyof Equip;
export type Piece = { kind: Kind; item: Item; key: string };
export const PIECES: Piece[] = KINDS.flatMap((kind) => ITEMS[kind].map((item) => ({ kind, item, key: `${kind}:${item.id}` })));
export const pieceOf = (key: string) => PIECES.find((p) => p.key === key);
export const RARITIES = Object.keys(MONEY.price) as Rarity[];
/** The judges' switch. It lasts until the page closes and never touches what the player really owns. */
export const visit = { all: false };
export const owns = (key: string) => S.owned.includes(key);
export const canWear = (key: string) => visit.all || owns(key);
export const price = (p: Piece) => MONEY.price[p.item.rarity];
export function wear(p: Piece) { if (!canWear(p.key)) return false; S.eq = { ...S.eq, [p.kind]: p.item.id }; keep(); return true; }
export function unlockVisit(on: boolean) { visit.all = on; if (!on) for (const k of KINDS) if (!owns(`${k}:${S.eq[k]}`)) S.eq = { ...S.eq, [k]: ITEMS[k][0].id }; keep(); }
/** A prize. Something you already have turns into coins instead. */
export type Prize = { piece?: Piece; coins: number; repeat: boolean };
function give(key: string, back: number): Prize { const piece = pieceOf(key); if (!piece) return { coins: 0, repeat: false }; if (!owns(key)) { S.owned.push(key); return { piece, coins: 0, repeat: false }; } S.coins += back; return { piece, coins: back, repeat: true }; }
export function buy(p: Piece): 'ok' | 'own' | 'short' { if (owns(p.key)) return 'own'; if (S.coins < price(p)) return 'short'; S.coins -= price(p); S.owned.push(p.key); keep(); return 'ok'; }
const starters = new Set(KINDS.map((k) => `${k}:${ITEMS[k][0].id}`));
const pool = Object.fromEntries(RARITIES.map((r) => [r, PIECES.filter((p) => p.item.rarity === r && !starters.has(p.key))])) as Record<Rarity, Piece[]>;
/** Fixed odds, the same for everyone, every time. */
export function roll(r: () => number = Math.random): Piece { let x = r(); const rarity = RARITIES.find((k) => (x -= MONEY.odds[k]) < 0) ?? 'common'; return pool[rarity][Math.floor(r() * pool[rarity].length)]; }
export function openCrate(r?: () => number): Prize | null { if (S.coins < MONEY.crate) return null; S.coins -= MONEY.crate; const p = give(roll(r).key, MONEY.repeat); keep(); return p; }
/** Four things you don't have, mostly ones you could afford soon. Changes after each race, not on a timer. */
export function picked(): Piece[] {
  const near = Math.max(300, S.coins * 1.3), left = shuffle(PIECES.filter((p) => !owns(p.key)), rng(`pick${S.races}`)), out: Piece[] = [];
  for (const ok of [(p: Piece) => price(p) <= near, () => true]) for (const p of left) if (out.length < 4 && !out.includes(p) && ok(p) && !out.some((o) => o.kind === p.kind)) out.push(p);
  return out;
}
type Gift = { key?: string; coins?: number };
const list = (s: string): Gift[] => s.split(' ').map((x) => (x.includes(':') ? { key: x } : { coins: Number(x) }));
/** Season 1, one reward a level. Bigger ones at 10, 20, 30 and 40. */
export const SEASON = { name: 'First Light', gifts: list(`40 banner:sunset trail:sparks 50 skin:plum victory:nod 60 launch:leaf banner:star ship:duck
 60 trail:blocks victory:shimmy 70 skin:arctic beam:twin trail:aurora launch:sling banner:moon ship:beetle
 80 victory:loop trail:notes 80 skin:melon beam:bolt 90 launch:zigzag banner:planet ship:moth
 90 trail:petals victory:spin 100 skin:chevron beam:rings banner:sun launch:waltz trail:stardust skin:nova`.replace(/\s+/g, ' ')) };
/** 28 visits. It counts days you came, so a missed day loses nothing. */
export const GIFTS = list('30 30 banner:garden 40 trail:morse 40 skin:peach 30 40 victory:hop 40 launch:hops 50 beam:wave 40 40 banner:tide 50 trail:rings 50 skin:sunburst 40 50 victory:puff 50 trail:snow 60 trail:helix');
export const giftWaiting = (day = today()) => S.giftDay !== day;
const back = (g: Gift) => { const p = g.key && pieceOf(g.key); return p ? Math.round(price(p) / 2) : 0; };
const hand = (g: Gift): Prize => { if (g.key) return give(g.key, back(g)); S.coins += g.coins ?? 0; return { coins: g.coins ?? 0, repeat: false }; };
export function openGift(day = today()): Prize | null { if (!giftWaiting(day)) return null; const g = GIFTS[S.gifts % GIFTS.length]; S.gifts++; S.giftDay = day; const p = hand(g); keep(); return p; }
export const rewardsWaiting = () => Math.max(0, seasonLevel() - S.claimed);
/** Hands over the next season reward. They wait forever and never leave. */
export function claimNext(): (Prize & { level: number }) | null { if (S.claimed >= Math.min(seasonLevel(), XP.seasonLevels)) return null; const g = SEASON.gifts[S.claimed++], p = hand(g); keep(); return { ...p, level: S.claimed }; }
