// Lists every English line the menus can show. node --experimental-strip-types --no-warnings tools/strings.mjs [missing]
import { parseSync } from 'vite'; import { readdirSync, readFileSync } from 'node:fs';
export function found() {
  const out = new Map(), odd = new Set();
  for (const f of readdirSync('src', { recursive: true }).map((f) => 'src/' + String(f).replaceAll('\\', '/')).filter((f) => f.endsWith('.ts') && !/film|maker|items|render/.test(f))) {
    const src = readFileSync(f, 'utf8'), { program } = parseSync(f, src), lits = (n) => { if (n.type === 'Literal' && typeof n.value === 'string') out.set(n.value, f); else if (n.type === 'ConditionalExpression') { lits(n.consequent); lits(n.alternate); } else if (n.type === 'LogicalExpression') { lits(n.left); lits(n.right); } else if (n.type === 'ParenthesizedExpression') lits(n.expression); else odd.add(`${f}: ${src.slice(n.start, n.end).slice(0, 90)}`); };
    const go = (n) => { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) return n.forEach(go); if (n.type === 'VariableDeclarator' && /^(BRAGS|OOPS|YES|WHY|WHY_TEXT|GRADES|PARTS|RARE|KIND_NAMES|KIND_ONE|CHEERS|STATE|MODES|DIFFICULTY|LEVELS)$/.test(n.id?.name ?? '') && n.init) { const deep = (v) => { if (Array.isArray(v)) v.forEach(deep); else if (v && typeof v === 'object') { if (v.type === 'Literal' && typeof v.value === 'string' && /^[A-Z"].*[a-z]/.test(v.value)) out.set(v.value, f); else if (v.type === 'Property') deep(v.value); else Object.values(v).forEach(deep); } }; deep(n.init); } if (n.type === 'CallExpression' && n.callee.name === 'T' && n.arguments[0]) lits(n.arguments[0]); for (const k in n) if (k !== 'type') go(n[k]); }; go(program.body);
  }
  return { out, odd: [...odd] };
}
if (process.argv[1]?.endsWith('strings.mjs')) { const { out, odd } = found(), { lines: ES } = await import('../src/lang/es.ts'), miss = [...out.keys()].filter((k) => !(k in ES)); console.log(miss.map((k) => JSON.stringify(k)).join('\n')); console.log('--- not plain text:\n' + odd.join('\n')); console.log(`${out.size} lines, ${miss.length} missing`); }
