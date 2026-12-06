// The Starred Guide to Claude: renders the home page from window.GUIDE (guide-data.js).
// Four drafts of the home page share the same parts; each draft makes a different part the hero.
const G = window.GUIDE, $ = s => document.querySelector(s), n = x => x.toLocaleString('en-GB');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const st = k => `<span class="st" aria-label="${k} star">${'★'.repeat(k)}</span>`;
const ICON = [
  '<path d="M4 5h16v11H9l-5 4z"/>',
  '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/>',
  '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 10l3 2-3 2M13 15h4"/>',
  '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>',
  '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>'
];
const link = x => `<a href="${esc(x.u)}" target="_blank" rel="noopener" title="${esc(x.t)}">${esc(x.t)}</a>`;
const src = x => `<li class="src">${x.s ? st(x.s) : '<span></span>'}${link(x)}</li>`;
const plain = x => `<li>${x.k ? `<i class="tag">${x.k}</i>` : ''}${link(x)}</li>`;
const pair = (k, v) => `<span class="pair">${st(k)}<b>${n(v)}</b></span>`;
const cnt = c => `<span class="cnt">(${n(c.c)})</span>`;
const gcnt = (g, i) => `<span class="cnt">(${n(g.c)} ${i === 2 ? 'apps' : 'articles'})</span>`;
const tally = c => `<span class="tally">${pair(3, c.s3)}${pair(2, c.s2)}${pair(1, c.s1)}</span>`;
const short = c => `<span class="tally">${pair(3, c.s3)}${pair(2, c.s2)}</span>`;
const tops = (c, i, k) => c.subs.flatMap(s => s.top).sort((a, b) => b.s - a.s || (i < 2 ? a.t.length - b.t.length : 0)).slice(0, k);
const SHORT = { 'Playbooks and case studies': 'Playbooks, case studies', 'Safety, security, compliance': 'Safety and compliance' };
G.groups.forEach(g => g.cards.forEach(c => { c.term = SHORT[c.term] || c.term }));
const own = G.groups[0].c + G.groups[1].c; G.total = own + G.groups[2].c;   // the guide counts sources that sit on a part (company news is left out), the same total Browse shows
const SHELVES = [['Top five of all time', G.top5.slice(1)], [G.month.name.split(' ')[0] + ': new and updated', G.month.items], ['Start here if you are new', G.start], ['The ones I would send a friend', G.favs]];

$('#facts').innerHTML = `${n(G.total)} Claude sources mined and rated: ${n(own)} from Anthropic, ${n(G.groups[2].c)} marketplace apps.<span class="bigst">${[3, 2, 1].map(k => `<a href="catalog.html#stars-${k}">${pair(k, G["s" + k])}</a>`).join("")}</span>`;

// the time axis sits on top: year and half, a tick on one line, then the identity arrow, then the launch
function timeline(lite) {
  return `<section class="tl${lite ? ' lite' : ''}" aria-label="Claude, half-year by half-year">` + G.chrono.map((c, i) => {
    const [y, h] = c[0].split(' ');
    return `<a class="ms" href="catalog.html#era-${i}" aria-label="${c[1]}, ${c[0]}: browse its sources"><span class="when">${y} ${h}</span><div class="id"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[i]}</svg>${c[1]}</div><div class="body"><span class="launch">${c[2]}</span><span class="more">${c[3]}</span></div></a>` }).join('') + `</section>`;
}
function guide() {
  return `<section class="guide"><div class="first"><span class="lab">Editor's first pick, ${G.month.name} ${st(3)}</span><a class="t" href="${esc(G.top5[0].u)}" target="_blank" rel="noopener">${esc(G.top5[0].t)}</a><a class="go" href="${esc(G.top5[0].u)}" target="_blank" rel="noopener">Read it ↗</a></div><p class="allthree">${st(3)} All sources below hold three stars. <button data-all aria-expanded="false">Expand all</button></p>` +
    SHELVES.map((s, k) => `<div class="shelf" data-k="${k}"><h3>${s[0]}<button data-more aria-expanded="false">Show all ${s[1].length}</button></h3><ol>${s[1].map(plain).join('')}</ol></div>`).join('') + `</section>`;
}
function eco() {
  return `<section class="eco">` + G.groups.map((g, i) =>
    `<div class="grp" data-g="${i}"><div class="gh"><span class="gk">${g.g}</span>${cnt(g)}<span class="gl">${g.line}</span>${tally(g)}</div>` +
    g.cards.map((c, j) => `<div class="row"><button data-c="${i}-${j}" aria-haspopup="dialog"><b>${esc(c.term)}</b>${cnt(c)}</button>${tally(c)}<span class="one">${link(tops(c, i, 1)[0])}</span></div>`).join('') + `</div>`).join('') + `</section>`;
}
const ecoCols = () => `<section class="cols3">` + G.groups.map((g, i) => `<div class="grp" data-g="${i}"><div class="gh"><a class="gk" href="catalog.html#eco-${i}">${g.g}</a>${gcnt(g, i)}<span class="gl"></span>${short(g)}</div>` +
  g.cards.map((c, j) => `<div class="vcard"><button data-c="${i}-${j}" aria-haspopup="dialog"><b>${esc(c.term)}</b>${cnt(c)}</button><span class="prob">${esc(c.t)}</span>${tally(c)}<ol class="links">${tops(c, i, 3).map(plain).join('')}</ol></div>`).join('') + `</div>`).join('') + `</section>`;
const numbers = () => `<section class="nums"><div><b>${n(G.total)}</b><span>sources rated</span></div><div><b>${G.s3}</b>${st(3)}</div><div><b>${G.s2}</b>${st(2)}</div><div><b>${n(G.s1)}</b>${st(1)}</div></section>`;
const tiles = () => `<section class="cols3">` + G.groups.map((g, i) => `<div class="grp" data-g="${i}"><div class="gh"><span class="gk">${g.g}</span><span class="gl"></span><span class="tally">${st(3)} ${g.s3}</span></div><div class="tiles">` +
  g.cards.map((c, j) => `<button class="tile" data-c="${i}-${j}" aria-haspopup="dialog"><b>${esc(c.term)}</b><span class="tally">${st(3)} ${c.s3}</span></button>`).join('') + `</div></div>`).join('') + `</section>`;
const shelfLines = () => `<section class="lines">` + SHELVES.map((s, k) => `<p data-k="${k}"><b>${s[0].split(':')[0]}</b>${link(s[1][0])}</p>`).join('') + `</section>`;
function heroPick() {
  const a = G.top5[0];
  return `<section class="pickhero"><span>Editor's first pick, ${G.month.name} ${st(3)}</span><a href="${esc(a.u)}" target="_blank" rel="noopener">${esc(a.t)}</a><p>${esc(a.w)}</p></section>`;
}
const shelfCols = () => `<section class="cols4">` + SHELVES.map((s, k) => `<div class="shelf all" data-k="${k}"><h3>${s[0]}</h3><ol>${s[1].map((x, q) => `<li>${link(x)}${q === 0 && x.w ? `<small>${esc(x.w)}</small>` : ''}</li>`).join('')}</ol></div>`).join('') + `</section>`;
const ecoStrip = () => `<section class="cols3">` + G.groups.map((g, i) => `<div class="grp" data-g="${i}"><div class="gh"><span class="gk">${g.g}</span><span class="gl"></span>${short(g)}</div><div class="chips">` +
  g.cards.map((c, j) => `<button data-c="${i}-${j}" aria-haspopup="dialog">${esc(c.term)}</button>`).join('') + `</div></div>`).join('') + `</section>`;
const directory = () => `<section class="cols3">` + G.groups.map((g, i) => `<div class="grp" data-g="${i}"><div class="gh"><span class="gk">${g.g}</span><span class="gl">${g.line}</span></div>` +
  g.cards.map((c, j) => `<div class="dcard"><button data-c="${i}-${j}" aria-haspopup="dialog"><b>${esc(c.term)}</b><span>${esc(c.term)}, ${n(c.c)} sources</span></button>${tally(c)}<ol>${tops(c, i, 3).map(src).join('')}</ol></div>`).join('') + `</div>`).join('') + `</section>`;

const foot = `<p class="foot">${n(G.total)} sources: everything Anthropic has published on Claude, plus its marketplace. Stars are the editor's own, from descriptions and product knowledge, not from testing. Independent: not made or endorsed by Anthropic.</p>`;
const first = () => `<div class="first"><span class="lab">Editor's first pick</span><span class="when2">${G.month.name} ${st(3)}</span><span class="tline"><a class="t" href="${esc(G.top5[0].u)}" target="_blank" rel="noopener">${esc(G.top5[0].t)}</a><a class="go" href="${esc(G.top5[0].u)}" target="_blank" rel="noopener">Read it ↗</a></span></div>`;
const guideStrip = () => `<section class="strip">${first()}` + SHELVES.map((s, k) => `<div class="shelf all" data-k="${k}"><h3><a href="catalog.html#${['list-top', 'month', 'list-start', 'list-friend'][k]}">${s[0]}<span>See all</span></a></h3><ol>${s[1].slice(0, 3).map(plain).join('')}</ol></div>`).join('') + `</section>`;
const sec = (title, html, door) => `<section class="sec"><h2><a href="catalog.html#${door}">${title}</a></h2>${html}</section>`;
const S1 = 'How Claude changed, half-year by half-year', S2 = `The editor's picks for ${G.month.name}`, S3 = 'Articles by ecosystem';
const base = () => sec(S1, timeline()) + `<div class="halves">${sec(S2, guide())}${sec(S3, ecoCols())}</div>`;
// Six looks for the same three-column page. Each key is a class on <body>; only "strip" also changes the arrangement.
const P = {
  'strip': ['1. Guide on top', 'Rearranged: the picks run across the top, the three ecosystems take the full width.', () => sec(S1, timeline(), 'browse') + sec(S2, guideStrip(), 'list-top') + sec(S3, ecoCols(), 'browse')],
  'soft': ['2. Soft tints', 'Soft partitions: each ecosystem is a pale tinted slab.', base],
  'hard': ['3. Hard bands', 'Hard partitions: a solid colour band heads each column, with clear gutters between.', base],
  'float': ['4. Floating', 'Elevation: white page, every card floats on a deep shadow and lifts further on hover.', base],
  'colour': ['5. Colour-led', 'Colour carries the grouping: a stripe on every card, and the timeline in orange.', base],
  'motion': ['6. Motion', 'Motion: columns and cards arrive in sequence, the first pick breathes, cards tilt on hover.', base]
};
const srcA = x => `<li class="src">${x[2] ? st(x[2]) : '<span></span>'}<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a></li>`;
let OPEN = null;
function loadCard(id) {
  return new Promise(ok => { if (window.CARDS && window.CARDS[id]) return ok(); const s = document.createElement('script'); s.src = 'cards/c' + id + '.js'; s.onload = ok; s.onerror = ok; document.head.appendChild(s); });
}
async function setSub(el, on) {
  await loadCard(OPEN.id);
  const k = +el.dataset.s, full = (window.CARDS || {})[OPEN.id], s = OPEN.c.subs[k];
  el.querySelector('ol').innerHTML = on && full ? full[k].map(srcA).join('') : s.top.map(src).join('');
  el.classList.toggle('open', on);
  const b = el.querySelector('[data-sub]'); if (b) { b.setAttribute('aria-expanded', on); b.textContent = on ? 'Show top three' : 'Show all ' + n(s.c) }
}
function openCard(id) {
  const [i, j] = id.split('-').map(Number), g = G.groups[i], c = g.cards[j]; OPEN = { id, c };
  $('#sheet').innerHTML = `<div class="sh"><div class="shh"><div><p>${g.g}</p><h2>${esc(c.term)} ${cnt(c)}</h2><p>${esc(c.t)}</p>${tally(c)}</div><div class="shb"><button id="xa" aria-expanded="false">Expand all</button><button id="cl">Close</button></div></div><div class="subs">` +
    c.subs.map((s, k) => `<div class="sub" data-s="${k}"><div class="hd"><h3>${esc(s.n)} ${cnt(s)}</h3>${tally(s)}</div>${s.why ? `<p>${esc(s.why)}</p>` : ''}<ol>${s.top.map(src).join('')}</ol>${s.c > 3 ? `<button data-sub aria-expanded="false">Show all ${n(s.c)}</button>` : ''}</div>`).join('') + `</div></div>`;
  $('#sheet').showModal(); $('#cl').onclick = () => $('#sheet').close();
  $('#xa').onclick = e => { const on = e.target.getAttribute('aria-expanded') !== 'true'; document.querySelectorAll('#sheet .sub').forEach(el => setSub(el, on)); e.target.setAttribute('aria-expanded', on); e.target.textContent = on ? 'Collapse all' : 'Expand all' };
}
let TEXT = 'medium';
function show() {
  document.body.dataset.look = 'strip'; document.body.dataset.text = TEXT;
  $('#drafts').hidden = true;
  $('#app').innerHTML = P.strip[2]() + foot;
}
const setShelf = (sh, on) => { sh.classList.toggle('all', on); const b = sh.querySelector('[data-more]'); b.setAttribute('aria-expanded', on); b.textContent = on ? 'Show less' : 'Show all ' + sh.querySelectorAll('li').length };
document.addEventListener('click', e => {
  const p = e.target.closest('[data-p]'); if (p) { location.hash = p.dataset.p; return }
  const x = e.target.closest('[data-x]'); if (x) { TEXT = x.dataset.x; document.body.dataset.text = TEXT; document.querySelectorAll('[data-x]').forEach(b => b.setAttribute('aria-pressed', b === x)); return }
  const c = e.target.closest('[data-c]'); if (c) { location.href = 'catalog.html#card-' + c.dataset.c; return }
  const sb = e.target.closest('[data-sub]'); if (sb) { const el = sb.closest('.sub'); setSub(el, !el.classList.contains('open')); return }
  const m = e.target.closest('[data-more]'); if (m) { const sh = m.closest('.shelf'); setShelf(sh, !sh.classList.contains('all')); return }
  const a = e.target.closest('[data-all]'); if (a) { const on = a.getAttribute('aria-expanded') !== 'true'; document.querySelectorAll('.guide .shelf').forEach(sh => setShelf(sh, on)); a.setAttribute('aria-expanded', on); a.textContent = on ? 'Collapse all' : 'Expand all'; return }
  if (e.target === $('#sheet')) $('#sheet').close();
});
addEventListener('hashchange', show); show();

// the strip on Home: sort and search carry the reader into Browse
document.addEventListener('click', e => {
  const b = e.target.closest('.qf'); if (b) { location.href = 'catalog.html#' + (b.dataset.ql === 'month' ? 'month' : 'list-' + b.dataset.ql); return }
  const t = e.target.closest('#theme'); if (t) { const r = document.documentElement, d = r.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); r.setAttribute('data-theme', d === 'dark' ? 'light' : 'dark'); return }
  const s = e.target.closest('#share'); if (s) { try { navigator.clipboard.writeText(location.href).then(() => { s.textContent = 'Link copied' }, () => { }) } catch (err) { } }
});
$('#q').addEventListener('keydown', e => { if (e.key === 'Enter') { const w = e.target.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); location.href = 'catalog.html#' + (w ? 'q-' + w : 'browse') } });
