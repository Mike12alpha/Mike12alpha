// Builds the animated SVG cards the profile README shows, in a light and a dark set.
//   node scripts/build-cards.mjs             all cards
//   node scripts/build-cards.mjs --activity  only the activity card (the daily job runs this)
// No dependencies. GitHub shows these through <img>, so they hold no scripts and
// no outside files: only CSS and SMIL animation, with a still state for reduced motion.
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const USER = 'Mike12alpha';
const SITE = 'https://mike12alpha.github.io';
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'cards');

const THEMES = {
  dark: { bg: '#0B1118', surf: '#121D28', line: '#2C5467', fg: '#F5F8FC', soft: '#C3CEDB', mut: '#9FB3C2', acc: '#9CE6F3', onAcc: '#0B1118' },
  light: { bg: '#F4F7FA', surf: '#FFFFFF', line: '#C5D3DF', fg: '#0B1118', soft: '#2A3A48', mut: '#4B5F70', acc: '#0B6B80', onAcc: '#FFFFFF' },
};

const SANS = "-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

const MARK = [
  'M0 568 L68 80 L301 298 L521 60 L481 50 L622 0 L593 131 L568 96 L178 568 L92 568 L245 365 L131 249 L88 568 Z',
  'M272 483 L343 394 L343 568 L296 568 L296 483 Z',
  'M363 369 L526 178 L708 568 L616 568 L486 287 L403 389 L503 389 Q513 389 521 406 L524 413 Q537 442 517 460 L452 520 L560 520 L586 568 L363 568 L363 532 L460 440 Q467 432 455 432 L363 432 Z',
];

export const CASES = [
  { slug: 'ai-project-delivery-copilot', title: 'AI Project Delivery Copilot', sub: 'A multi-agent delivery workspace that turns project context into reviewable, accountable action.', accent: '#45C6E8', steps: ['Project context', 'Hybrid retrieval', 'Orchestrator + specialists', 'Approval ledger', 'Project state'] },
  { slug: 'financial-operating-system', title: 'Financial Operating System', sub: 'A permission-aware ledger bringing personal, family and small-business financial records into one coherent platform.', accent: '#59D7AA', steps: ['Personal / shared spaces', 'AI draft + human review', 'Double-entry ledger', 'Planning & wealth', 'Business books'] },
  { slug: 'multimodal-lost-found', title: 'Multimodal Lost & Found', sub: 'Combining visual, semantic, geographic and time signals to identify potential matches without delegating ownership decisions to AI.', accent: '#F099D1', steps: ['Lost / found reports', 'Image + text embeddings', 'Spatial / time scoring', 'Ownership verification', 'Human release'] },
  { slug: 'ai-work-code-orchestration', title: 'AI Work & Code Orchestration', sub: 'A continuity layer for keeping AI-assisted work understandable when tasks, sessions or tools change.', accent: '#69ADF8', steps: ['Work / Code request', 'Local orchestration', 'Continuity store', 'Reviewable checkpoint', 'Resume next session'] },
  { slug: 'remote-talent-platform', title: 'Remote Talent Platform', sub: 'A connected hiring, freelance and workforce lifecycle platform designed around transparent evidence and fair review.', accent: '#A6A0FF', steps: ['Opportunity discovery', 'Skill evidence', 'Hiring / freelance workflows', 'Human trust review', 'Engagement records'] },
  { slug: 'clinical-documentation-workspace', title: 'Clinical Documentation Workspace', sub: 'A web-first patient lifecycle and care coordination system with role-scoped records and reviewable clinical documentation.', accent: '#76D9DB', steps: ['Referral & history', 'Pre-op documentation', 'Theatre records', 'Post-op follow-up', 'Signed audit trail'] },
  { slug: 'enterprise-hr-operations', title: 'Enterprise HR Operations', sub: 'A modular people-operations system unifying attendance, leave, payroll, employee services and controlled document issuance.', accent: '#F4BC74', steps: ['Employee lifecycle', 'Attendance & leave', 'Payroll approval', 'Document studio', 'Audit & reports'] },
  { slug: 'internship-operations-portal', title: 'Internship Operations Portal', sub: 'A policy-aware workspace for onboarding, attendance, mentoring, evaluation and reporting throughout an internship programme.', accent: '#9BBDF8', steps: ['Onboarding', 'Training & attendance', 'Mentor assessment', 'Evidence & policy gate', 'HR reporting'] },
];

// start and end as year fractions; end null = current
const CAREER = [
  { org: 'Glosix Group', role: 'General Manager · Lead AI Engineer', from: 2023.25, to: null },
  { org: 'Speed Auto Systems', role: 'General Manager', from: 2023.58, to: null },
  { org: 'Karzansoft', role: 'Business Manager', from: 2023.58, to: 2026.0 },
  { org: 'Pakistan Army', role: 'Commissioned Officer (Captain)', from: 2019.5, to: 2023.5 },
  { org: 'NUST', role: 'BS Software Engineering', from: 2015.67, to: 2019.83 },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function wrap(text, max) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > max && line) {
      lines.push(line);
      line = word;
    } else line = (line + ' ' + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}

function svg(w, h, t, title, desc, css, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title>
<desc id="d">${esc(desc)}</desc>
<style>
text{font-family:${SANS}}
.m{font-family:${MONO}}
@keyframes up{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes fade{from{opacity:0}to{opacity:1}}
.up{animation:up .7s cubic-bezier(.2,.7,.2,1) both}
.still{display:none}
${css}
@media (prefers-reduced-motion: reduce){
*{animation:none!important}
.mv{display:none}
.still{display:inline}
}
</style>
<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="14" fill="${t.bg}" stroke="${t.line}"/>
${body}
</svg>
`;
}

function header(t) {
  const cx = 690;
  const cy = 132;
  const rings = [
    { rx: 150, ry: 96, label: 'propose' },
    { rx: 118, ry: 75, label: 'validate' },
    { rx: 88, ry: 56, label: 'approve' },
  ];
  const lanes = [
    `M452 34 C540 40 590 86 ${cx} ${cy}`,
    `M440 118 C520 110 600 120 ${cx} ${cy}`,
    `M456 226 C540 214 600 170 ${cx} ${cy}`,
    `M846 44 C800 70 740 100 ${cx} ${cy}`,
    `M846 220 C800 196 740 160 ${cx} ${cy}`,
  ];
  const css = `
@keyframes draw{from{stroke-dashoffset:3200;fill-opacity:0}60%{fill-opacity:0}to{stroke-dashoffset:0;fill-opacity:1}}
@keyframes ring{0%,100%{stroke:${t.line};stroke-width:1}8%,26%{stroke:${t.acc};stroke-width:1.6}34%{stroke:${t.line};stroke-width:1}}
@keyframes lab{0%,100%{fill:${t.mut}}8%,26%{fill:${t.acc}}34%{fill:${t.mut}}}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.mk path{fill:${t.fg};stroke:${t.acc};stroke-width:6;stroke-dasharray:3200;animation:draw 2.6s ease-out both}
.rg{fill:none;stroke:${t.line};animation:ring 7.5s linear infinite}
.lb{fill:${t.mut};animation:lab 7.5s linear infinite}
.rule{transform-origin:64px 0;animation:grow 1s .5s cubic-bezier(.2,.7,.2,1) both}`;
  const body = `
${rings.map((r, i) => `<ellipse class="rg" style="animation-delay:${2.6 + i * 2.5}s" cx="${cx}" cy="${cy}" rx="${r.rx}" ry="${r.ry}"/>`).join('\n')}
<g class="mv">
${lanes.map((p, i) => `<circle r="${i % 2 ? 3 : 3.6}" fill="${t.acc}" opacity="0"><animateMotion dur="5s" begin="${2.4 + i * 1.1}s" repeatCount="indefinite" path="${p}" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".4 0 .6 1"/><animate attributeName="opacity" dur="5s" begin="${2.4 + i * 1.1}s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.15;.8;1"/></circle>`).join('\n')}
</g>
<g class="mk" transform="translate(${cx - 53} ${cy - 44}) scale(.15)">
${MARK.map((d) => `<path d="${d}"/>`).join('\n')}
</g>
<g class="m" font-size="11" text-anchor="middle">
${rings.map((r, i) => `<rect x="${cx - 33}" y="${cy - r.ry - 8}" width="66" height="16" fill="${t.bg}"/><text class="lb" style="animation-delay:${2.6 + i * 2.5}s" x="${cx}" y="${cy - r.ry + 4}">${r.label}</text>`).join('\n')}
</g>
<text class="m up" style="animation-delay:.1s" x="64" y="78" font-size="13" letter-spacing="3.5" fill="${t.acc}">ENGINEERING × LEADERSHIP</text>
<text class="up" style="animation-delay:.25s" x="64" y="136" font-size="46" font-weight="700" fill="${t.fg}">Mubashir Hussain</text>
<rect class="rule" x="64" y="156" width="250" height="2" fill="${t.acc}"/>
<text class="up" style="animation-delay:.55s" x="64" y="192" font-size="20" fill="${t.soft}">General Manager · Lead AI Engineer</text>
<text class="m up" style="animation-delay:.7s" x="64" y="222" font-size="12" fill="${t.mut}">Agentic AI · Software architecture · Product leadership</text>`;
  return svg(860, 264, t, 'Mubashir Hussain, General Manager and Lead AI Engineer', 'The Alpha Core monogram inside three rings named propose, validate and approve. Points of light travel through the rings to the mark.', css, body);
}

function principle(t) {
  const steps = [
    { a: 'AI proposes', b: 'drafts, plans and suggestions' },
    { a: 'Controls validate', b: 'deterministic checks and policy' },
    { a: 'People approve', b: 'accountable for the decision' },
  ];
  const w = 236;
  const gap = 46;
  const x0 = 30;
  const css = `
@keyframes on{0%,100%{stroke:${t.line}}6%,28%{stroke:${t.acc}}36%{stroke:${t.line}}}
@keyframes num{0%,100%{fill:${t.mut}}6%,28%{fill:${t.acc}}36%{fill:${t.mut}}}
.pill{fill:${t.surf};stroke:${t.line};stroke-width:1.4;animation:on 6s linear infinite}
.n{fill:${t.mut};animation:num 6s linear infinite}`;
  const body = `
<text class="m" x="30" y="34" font-size="11" letter-spacing="3" fill="${t.acc}">ENGINEERING PRINCIPLE</text>
${steps.map((s, i) => {
    const x = x0 + i * (w + gap);
    return `<g class="up" style="animation-delay:${i * 0.15}s">
<rect class="pill" style="animation-delay:${i * 2}s" x="${x}" y="52" width="${w}" height="70" rx="12"/>
<text class="m n" style="animation-delay:${i * 2}s" x="${x + 18}" y="80" font-size="12">0${i + 1}</text>
<text x="${x + 46}" y="81" font-size="17" font-weight="600" fill="${t.fg}">${s.a}</text>
<text x="${x + 46}" y="103" font-size="12" fill="${t.mut}">${s.b}</text>
</g>${i < 2 ? `\n<path d="M${x + w + 6} 87 H${x + w + gap - 10}" stroke="${t.line}" stroke-width="1.4"/><path d="M${x + w + gap - 12} 82 l7 5 l-7 5" fill="none" stroke="${t.line}" stroke-width="1.4"/>` : ''}`;
  }).join('\n')}
<circle class="mv" r="4" cy="87" fill="${t.acc}"><animate attributeName="cx" dur="6s" repeatCount="indefinite" values="${x0};${x0 + w};${x0 + w + gap};${x0 + 2 * w + gap};${x0 + 2 * (w + gap)};${x0 + 3 * w + 2 * gap}" keyTimes="0;.28;.36;.62;.7;1"/><animate attributeName="opacity" dur="6s" repeatCount="indefinite" values="0;0;1;0;1;0;0" keyTimes="0;.27;.3;.36;.64;.7;1"/></circle>`;
  return svg(860, 146, t, 'Engineering principle', 'AI proposes, deterministic controls validate, and people remain accountable for consequential decisions.', css, body);
}

function caseCard(t, c, i) {
  const W = 424;
  const lines = wrap(c.sub, 58).slice(0, 3);
  const n = c.steps.length;
  const T = n * 2.2;
  const x0 = 28;
  const x1 = W - 28;
  const xs = c.steps.map((_, k) => x0 + (k * (x1 - x0)) / (n - 1));
  const slot = 100 / n;
  const css = `
@keyframes st{0%{opacity:0}${(slot * 0.15).toFixed(1)}%{opacity:1}${(slot * 0.9).toFixed(1)}%{opacity:1}${slot.toFixed(1)}%,100%{opacity:0}}
.s{opacity:0;animation:st ${T}s linear infinite}
.card{animation:fade .8s ${(i % 2) * 0.12}s both}`;
  const body = `<g class="card">
<text class="m" x="28" y="36" font-size="11" letter-spacing="2.5" fill="${t.acc}">FEATURED 0${i + 1}</text>
<text x="28" y="66" font-size="19" font-weight="700" fill="${t.fg}">${esc(c.title)}</text>
${lines.map((l, k) => `<text x="28" y="${90 + k * 18}" font-size="12.5" fill="${t.mut}">${esc(l)}</text>`).join('\n')}
<path d="M${x0} 160 H${x1}" stroke="${t.line}" stroke-width="1.4"/>
${xs.map((x) => `<circle cx="${x}" cy="160" r="5" fill="${t.surf}" stroke="${t.line}" stroke-width="1.4"/>`).join('\n')}
${xs.map((x, k) => `<circle class="s" style="animation-delay:${(k * T) / n}s" cx="${x}" cy="160" r="5" fill="${c.accent}" stroke="${t.acc}" stroke-width="1.4"/>`).join('\n')}
${c.steps.map((s, k) => `<text class="m s" style="animation-delay:${(k * T) / n}s" x="28" y="188" font-size="11.5" fill="${t.soft}">0${k + 1}  ${esc(s)}</text>`).join('\n')}
<text class="m still" x="28" y="188" font-size="11.5" fill="${t.soft}">${esc(c.steps[0])} → ${esc(c.steps[n - 1])}</text>
<text class="m" x="${W - 28}" y="36" font-size="11" text-anchor="end" fill="${t.mut}">read →</text>
</g>`;
  return svg(W, 206, t, c.title, `${c.sub} Workflow: ${c.steps.join(', ')}.`, css, body);
}

function career(t) {
  const y0 = 2015;
  const y1 = 2027;
  const ax0 = 290;
  const ax1 = 832;
  const px = (y) => ax0 + ((y - y0) / (y1 - y0)) * (ax1 - ax0);
  const now = 2026.98;
  const rowH = 40;
  const top = 58;
  const ticks = [2015, 2019, 2023, 2026];
  const h = top + CAREER.length * rowH + 44;
  const css = `
@keyframes bar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes beat{0%,100%{r:4;opacity:1}50%{r:7;opacity:.35}}
.bar{transform-box:fill-box;transform-origin:left center;animation:bar 1.1s cubic-bezier(.2,.7,.2,1) both}
.now{animation:beat 2.4s ease-in-out infinite}`;
  const body = `
<text class="m" x="30" y="34" font-size="11" letter-spacing="3" fill="${t.acc}">CAREER</text>
${ticks.map((y) => `<path d="M${px(y)} 48 V${h - 34}" stroke="${t.line}" stroke-dasharray="2 5"/><text class="m" x="${px(y)}" y="${h - 16}" font-size="11" text-anchor="middle" fill="${t.mut}">${y}</text>`).join('\n')}
${CAREER.map((r, i) => {
    const y = top + i * rowH;
    const a = px(r.from);
    const b = px(r.to ?? now);
    const cur = r.to === null;
    return `<g class="up" style="animation-delay:${i * 0.12}s"><text x="30" y="${y + 13}" font-size="13.5" font-weight="600" fill="${t.fg}">${esc(r.org)}</text><text x="30" y="${y + 28}" font-size="11.5" fill="${t.mut}">${esc(r.role)}</text></g>
<rect class="bar" style="animation-delay:${0.3 + i * 0.15}s" x="${a.toFixed(1)}" y="${y + 9}" width="${(b - a).toFixed(1)}" height="10" rx="5" fill="${cur ? t.acc : t.line}"/>${cur ? `\n<circle class="now" cx="${b.toFixed(1)}" cy="${y + 14}" r="4" fill="${t.acc}"/>` : ''}`;
  }).join('\n')}`;
  return svg(860, h, t, 'Career timeline', CAREER.map((r) => `${r.org}: ${r.role}, ${Math.floor(r.from)} to ${r.to ? Math.floor(r.to === 2026.0 ? 2026 : r.to) : 'present'}`).join('. ') + '.', css, body);
}

function activity(t, data) {
  const cell = 9;
  const step = 11;
  const gx = 262;
  const gy = 40;
  const op = [0.1, 0.34, 0.56, 0.78, 1];
  const css = `
@keyframes sweep{0%{transform:translateX(0);opacity:0}8%{opacity:.9}92%{opacity:.9}100%{transform:translateX(${data.weeks.length * step}px);opacity:0}}
.wk{animation:fade .5s both}
.sw{animation:sweep 7s 2.2s linear infinite;opacity:0}`;
  const body = `
<text class="m" x="30" y="34" font-size="11" letter-spacing="3" fill="${t.acc}">ACTIVITY</text>
<text class="up" x="30" y="86" font-size="44" font-weight="700" fill="${t.fg}">${data.total.toLocaleString('en-US')}</text>
<text class="up" style="animation-delay:.15s" x="30" y="110" font-size="12.5" fill="${t.mut}">contributions in the last year</text>
${data.weeks.map((wk, x) => `<g class="wk" style="animation-delay:${(x * 0.03).toFixed(2)}s">${wk.map((lv, y) => (lv === null ? '' : `<rect x="${gx + x * step}" y="${gy + y * step}" width="${cell}" height="${cell}" rx="2" fill="${t.acc}" fill-opacity="${op[lv]}"/>`)).join('')}</g>`).join('\n')}
<rect class="sw mv" x="${gx - 2}" y="${gy - 4}" width="2" height="${7 * step + 6}" rx="1" fill="${t.acc}"/>`;
  return svg(860, 138, t, 'GitHub activity', `${data.total} contributions in the last year, shown as a weekly grid.`, css, body);
}

async function fetchActivity() {
  const res = await fetch(`https://github.com/users/${USER}/contributions`, { headers: { 'user-agent': 'profile-card-build' } });
  if (!res.ok) throw new Error(`contributions page: ${res.status}`);
  const html = await res.text();
  const total = Number((html.replace(/\s+/g, ' ').match(/([\d,]+) contributions? in the last year/i) ?? [])[1]?.replace(/,/g, ''));
  const weeks = [];
  for (const m of html.matchAll(/id="contribution-day-component-(\d+)-(\d+)"[^>]*data-level="(\d)"/g)) {
    const [row, col, level] = [Number(m[1]), Number(m[2]), Number(m[3])];
    (weeks[col] ??= Array(7).fill(null))[row] = level;
  }
  if (!Number.isFinite(total) || weeks.length < 40) throw new Error('contributions page: format not recognised');
  return { total, weeks: Array.from(weeks, (w) => w ?? Array(7).fill(null)) };
}

const only = process.argv.includes('--activity');
await mkdir(OUT, { recursive: true });
const jobs = [];
const put = (name, make) => {
  for (const [mode, t] of Object.entries(THEMES)) jobs.push(writeFile(join(OUT, `${name}-${mode}.svg`), make(t)));
};

if (!only) {
  put('header', header);
  put('principle', principle);
  put('career', career);
  CASES.forEach((c, i) => put(`case-${c.slug}`, (t) => caseCard(t, c, i)));
}
try {
  const data = await fetchActivity();
  put('activity', (t) => activity(t, data));
  console.log(`activity: ${data.total} contributions, ${data.weeks.length} weeks`);
} catch (err) {
  // Keep the card that is already there; a failed fetch must not blank the README.
  console.warn(`activity card left as it is: ${err.message}`);
}
await Promise.all(jobs);
console.log(`wrote ${jobs.length} files to assets/cards`);
