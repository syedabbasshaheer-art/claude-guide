// The Starred Guide to Claude: Home. The brand page and the hook; every element is a door into Browse (catalog.html).
// Design language: the owner's Broking and Wealth Library (ken-base.css) with the soft 3D covers he chose.
"use strict";
(function () { // one scope, so Home can share a page with Browse
window.GUIDE.groups[2].g = 'Apps marketplace';
const G = window.GUIDE, $ = s => document.querySelector(s), n = x => x.toLocaleString('en-GB');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const stars = k => `<span class="stx" role="img" aria-label="${['', 'one star', 'two stars', 'three stars'][k]}">${'★'.repeat(k)}</span>`;
const PART = [['apps', 'playbooks', 'admin', 'safety'], ['models', 'orchestration', 'memory', 'tools'], ['productivity', 'business', 'technology', 'industry']];
const NAME = [['Claude apps', 'Playbooks', 'Admin', 'Safety'], ['Models', 'Orchestration', 'Memory', 'Tools'], ['Productivity', 'Business', 'Technology', 'Industry']];
const HUE = [[5, 0, 7, 4], [1, 2, 3, 6], [8, 9, 10, 11]];
const TAGPART = { Apps: 'apps', Playbooks: 'playbooks', Admin: 'admin', Safety: 'safety', Models: 'models', Agents: 'orchestration', Memory: 'memory', Tools: 'tools' };
// photographs from covers/photo (the same set Browse uses)
const ERA_COVER = ['photo/1-0-5', 'photo/1-3-2', 'photo/1-1-1', 'photo/1-3-4', 'photo/0-1-2', 'photo/1-1-4'];
const PHOTO = [['0-0-3', '0-1-3', '0-2-1', '0-3-3'], ['1-0-0', '1-1-5', '1-2-0', '1-3-0'], ['2-0-0', '2-1-0', '2-2-2', '2-3-2']];
const TAGPHOTO = { Apps: ['0-0-3', '0-0-4', '0-0-1'], Playbooks: ['0-1-3', '0-1-2', '0-1-4'], Admin: ['0-2-1', '0-2-3', '0-2-4'], Safety: ['0-3-0', '0-3-3', '0-3-4'], Models: ['1-0-0', '1-0-3', '1-0-1'], Agents: ['1-1-0', '1-1-5', '1-1-2'], Memory: ['1-2-0', '1-2-2', '1-2-4'], Tools: ['1-3-0', '1-3-1', '1-3-5'] };
const own = G.groups[0].c + G.groups[1].c, total = own + G.groups[2].c, month = G.month.name.split(' ')[0];
const ext = (x, cls) => `<a${cls ? ` class="${cls}"` : ''} href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a>`;
// each shelf row takes a photograph from its part that no other row on the page already shows
const usedTh = new Set(), SPARE = ['1-3-1', '1-2-2', '1-0-2', '0-0-5', '1-3-5', '0-2-4', '1-1-6', '0-3-5', '1-3-6', '0-1-1'];
const thumb = x => { const p = [...(TAGPHOTO[x.k] || TAGPHOTO.Apps), ...SPARE].find(k => !usedTh.has(k)) || SPARE[0]; usedTh.add(p); return `<img class="th" src="covers/photo/s/${p}.jpg" alt="" decoding="async">` };

const starred = g => g.s3 + g.s2 + g.s1, allStarred = G.s3 + G.s2 + G.s1;
const head = (href, t, go) => `<div class="shead"><h2><a href="${href}">${t}</a></h2>${go ? `<a class="hgo" href="${href}">${go}</a>` : ''}</div>`;
// how many articles each half-year holds (row field 9 in catalog-data.js, counted 6 Dec 2026)
const ERA_N = [343, 1051, 197, 308, 330, 90];
function hero() {
  const f = G.top5[0], RL = window.RELEASES || [], MONS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  // the release pick: the newest three-star release of the month before the newest one on record
  const newest = RL.length ? RL[0].d.slice(0, 7) : '', pm = newest ? (newest.slice(5) === '01' ? (+newest.slice(0, 4) - 1) + '-12' : newest.slice(0, 5) + String(+newest.slice(5) - 1).padStart(2, '0')) : '';
  const rp = RL.find(r => r.d.startsWith(pm) && r.r === 3) || RL.find(r => r.r === 3) || RL[0];
  const NOW = newest ? `${MONS[+newest.slice(5) - 1]} ${newest.slice(0, 4)}` : G.month.name, rday = rp ? `${+rp.d.slice(8)} ${MONS[+rp.d.slice(5, 7) - 1]} ${rp.d.slice(0, 4)}` : '';
  return `<p class="letter"><span class="dear">Dear reader,</span> Anthropic publishes about Claude in seven places: <a href="https://claude.com/marketplace" target="_blank" rel="noopener">marketplace</a>, <a href="https://platform.claude.com/docs" target="_blank" rel="noopener">developer docs</a>, <a href="https://code.claude.com/docs" target="_blank" rel="noopener">Claude Code docs</a>, <a href="https://support.claude.com" target="_blank" rel="noopener">help centre</a>, <a href="https://claude.com/resources" target="_blank" rel="noopener">resource library</a>, <a href="https://www.anthropic.com/research" target="_blank" rel="noopener">research pages</a> and <a href="https://www.anthropic.com/news" target="_blank" rel="noopener">news</a>. Releases are logged in four more: <a href="https://claude.com/changelog" target="_blank" rel="noopener">changelog</a>, <a href="https://platform.claude.com/docs/en/release-notes/overview" target="_blank" rel="noopener">platform release notes</a>, <a href="https://support.claude.com/en/articles/12138966-release-notes" target="_blank" rel="noopener">Claude apps release notes</a> and <a href="https://x.com/ClaudeDevs" target="_blank" rel="noopener">Claude Devs on X</a>. This is one map of all of it: ${n(own)} articles, ${n(G.groups[2].c)} apps and ${n((window.RELEASES || []).length)} releases, categorised by Core platform, Agents and Apps.</p><section class="hero">
    <a class="feature" href="${esc(f.u)}" target="_blank" rel="noopener">
      <img src="covers/photo/1-0-4.jpg" alt="">
      <span class="ftxt"><span class="kind">Article</span><span class="eyebrow">Editor's first pick, ${NOW} <span class="schip" role="img" aria-label="three stars">★★★</span></span><b>${esc(f.t)}</b><span class="why">${esc(f.w || '')}</span><span class="cta">Read it</span></span>
    </a>
    ${rp ? `<a class="feature frel" href="${esc(rp.u)}" target="_blank" rel="noopener"><img src="covers/photo/1-0-0.jpg" alt=""><span class="ftxt"><span class="kind">Release</span><span class="eyebrow">Editor's first pick, ${NOW} <span class="schip" role="img" aria-label="three stars">${'★'.repeat(rp.r || 3)}</span></span><b>${esc(rp.t)}</b><span class="why">${esc(rp.s)}</span><span class="frow"><span class="cta">Read it</span><span class="fdate">Released ${rday}</span></span></span></a>` : ''}
    <div class="stats">
      <a class="stat all" href="releases.html"><span class="sl">Releases</span><b>${n(RL.filter(r => r.r).length)}</b><span>starred, of ${n(RL.length)} releases</span></a>
      ${G.groups.map((g, i) => `<a class="stat" href="catalog.html#eco-${i}"><span class="sl">${i === 2 ? 'Apps' : g.g}</span><b>${n(starred(g))}</b><span>starred, of ${n(g.c)} ${i === 2 ? 'apps' : 'articles'}</span></a>`).join('')}
    </div></section>`;
}
function timeline() {
  const when = w => { const [y, hf] = w.split(' '); return `<b>${y}</b>${hf === 'H1' ? 'January to June' : 'July to December'}` };
  return `<section class="sec band">${head('catalog.html#era-0', 'How Claude became what it is', 'Each period opens its articles')}<div class="tline">` +
    G.chrono.map((c, i) => `<a class="tera t${i}" href="catalog.html#era-${i}"><span class="ew">${when(c[0])}</span><span class="ed"></span><span class="ec"><span class="en">${c[1]}</span><span class="el">${c[2]}</span><span class="em">${c[3]}</span><span class="eg">Read ${n(ERA_N[i])} articles</span></span></a>`).join('') + `</div></section>`;
}
function picks() {
  const shelves = [['list-friend', 'Send to a friend', window.FRIEND], ['month', `New in ${month}`, G.month.items], ['list-top', 'Top five of all time', G.top5.slice(1)], ['list-leaders', 'Category leaders', G.groups.flatMap(g => g.cards.map(c => c.subs.flatMap(s => s.top).sort((p, q) => q.s - p.s)[0])).filter(Boolean)]];
  const ph = x => { const p = [...(TAGPHOTO[x.k] || TAGPHOTO.Apps), ...SPARE].find(k => !usedTh.has(k)) || SPARE[0]; usedTh.add(p); return `covers/photo/s/${p}.jpg` };
  return `<section class="sec picksec">${head('catalog.html#list-top', `Editor's picks, ${(window.RELEASES || []).length ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][+window.RELEASES[0].d.slice(5, 7) - 1] + ' ' + window.RELEASES[0].d.slice(0, 4) : G.month.name}`)}<div class="shelves">` +
    shelves.map(s => { const x = s[2][0], rest = s[2].slice(1, 3);
      return `<div class="shelf"><a class="sh" href="catalog.html#${s[0]}"><b>${s[1]}</b><span>See all</span></a>` +
        `<a class="lead" href="${esc(x.u)}" target="_blank" rel="noopener"><img src="${ph(x)}" alt="" decoding="async"><span>${esc(x.t)}</span></a>` +
        `<ol>${rest.map(y => `<li><img class="th" src="${ph(y)}" alt="" decoding="async">${ext(y)}</li>`).join('')}</ol></div>` }).join('') + `</div></section>`;
}
function ecos() {
  return `<section class="sec band">${head('catalog.html', 'Articles and apps, by category', `All ${n(total)} in Browse`)}<div class="ecos">` +
    G.groups.map((g, i) => `<div class="eco e${i} kc${i}"><a class="eh" href="catalog.html#eco-${i}">${window.KTILE(i)}<b>${g.g}</b><span>${n(g.c)} ${i === 2 ? 'apps' : 'articles'}</span><em>★ ${n(starred(g))} starred</em></a><div class="parts">` +
      g.cards.map((c, j) => `<a class="part g${HUE[i][j]}" href="catalog.html#card-${i}-${j}" title="${esc(c.t)}"><img src="covers/photo/s/${PHOTO[i][j]}.jpg" alt="" decoding="async"><b>${NAME[i][j]}</b><span class="tot">${n(c.c)} ${i === 2 ? 'apps' : 'articles'}</span><em>★ ${n(starred(c))} starred</em><i class="pgo" aria-hidden="true">Read</i></a>`).join('') + `</div></div>`).join('') + `</div></section>`;
}
// Releases in the same structure as the articles and apps: three categories, four parts each; a part opens the Releases view on that part.
const PHOTO_R = [['0-0-4', '0-1-2', '0-2-3', '0-3-0'], ['1-0-3', '1-1-0', '1-2-2', '1-3-1'], ['2-0-1', '2-1-1', '2-2-0', '2-3-1']];
function rels() {
  const RL = window.RELEASES || []; if (!RL.length) return '';
  const of = k => RL.filter(r => r.c === k), st = rs => rs.filter(r => r.r).length;
  return `<section class="sec band">${head('releases.html', 'Releases, by category', `All ${n(RL.length)} in Releases`)}<div class="ecos">` +
    G.groups.map((g, i) => { const all = RL.filter(r => (r.c >> 2) === i);
      return `<div class="eco e${i} kc${i}"><a class="eh" href="releases.html">${window.KTILE(i)}<b>${g.g}</b><span>${n(all.length)} releases</span><em>★ ${n(st(all))} starred</em></a><div class="parts">` +
        [0, 1, 2, 3].map(j => { const k = i * 4 + j, rs = of(k);
          return `<a class="part g${HUE[i][j]}" href="releases.html#${k}"><img src="covers/photo/s/${PHOTO_R[i][j]}.jpg" alt="" decoding="async"><b>${NAME[i][j]}</b><span class="tot">${n(rs.length)} releases</span><em>★ ${n(st(rs))} starred</em><i class="pgo" aria-hidden="true">Read</i></a>` }).join('') + `</div></div>` }).join('') + `</div></section>`;
}
const protos = `<nav class="protobar" aria-label="Prototypes"><b>Prototypes to choose from</b><a href="options.html#bar">Top bar</a><a href="options.html#nav">Finding your way</a><a href="options.html#pills">Pills</a><a href="options.html#sort">Sorting</a></nav>`;
$('#home').innerHTML = hero() + picks() + ecos() + rels() + timeline() +
  `<p class="hfoot">An independent guide; Anthropic did not make or endorse it. Stars are one reader's rating, from each page's content, not from testing. Every card opens the original.</p>`;

if (!document.getElementById('browse')) {
// the strip on Home: picks, search, theme and share carry the reader into Browse
document.addEventListener('click', e => {
  const b = e.target.closest('.qf'); if (b) { location.href = 'catalog.html#' + (b.dataset.ql === 'month' ? 'month' : 'list-' + b.dataset.ql); return }
  const t = e.target.closest('#theme'); if (t) { const r = document.documentElement, d = r.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); r.setAttribute('data-theme', d === 'dark' ? 'light' : 'dark'); return }
});
$('#q').addEventListener('keydown', e => { if (e.key === 'Enter') { const w = e.target.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); location.href = 'catalog.html#' + (w ? 'q-' + w : 'browse') } });
}
})();
