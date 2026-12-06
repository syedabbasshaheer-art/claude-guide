// The Starred Guide to Claude: browse page. Behaviour and markup follow the owner's Broking and Wealth Library
// (bar, left filter panel with counts, grid of cards, favourites kept in this browser).
// Every home-page click opens this page with one lens set in the address: #eco-1, #card-1-2, #stars-3.
// Row fields: 0 title, 1 url, 2 stars, 3 description, 4 ecosystem, 5 card, 6 sub-group, 7 date, 8 source type.
"use strict";
const C = window.CAT, $ = id => document.getElementById(id), n = x => x.toLocaleString('en-GB');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const stars = k => '★'.repeat(k);
const HUE2 = [[5, 0, 7, 4], [1, 2, 3, 6], [5, 0, 2, 3]];   // one soft hue per part, from the library's eight
const ICON = [[
  '<path d="M4 5h16v11H9l-5 4z"/>',
  '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM19 19v2H6"/>',
  '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.200-8-4.500-8-9V6z"/><path d="M9 12l2 2 4-4"/>'], [
  '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z"/><path d="M4 7.500l8 4.500 8-4.500M12 12v9"/>',
  '<circle cx="5" cy="12" r="2.200"/><circle cx="19" cy="6" r="2.200"/><circle cx="19" cy="18" r="2.200"/><path d="M7.200 12h4.300l5.400-5M11.500 12l5.400 5"/>',
  '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.700 3.100 3 7 3s7-1.300 7-3V6M5 12v6c0 1.700 3.100 3 7 3s7-1.300 7-3v-6"/>',
  '<path d="M14.500 6.500a4 4 0 005 5L10 21l-4-4 9.500-9.500a4 4 0 01-1-1z"/><path d="M5 4l3 3"/>'], [
  '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
  '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4M13 5l-2 14"/>',
  '<path d="M9 3h6M10 3v6l-5 9a2 2 0 001.800 3h10.400a2 2 0 001.800-3l-5-9V3M7.500 15h9"/>']];
const PAGE = 9, HUE = [5, 1, 5], MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z"/></svg>';
const STARO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z"/></svg>';
const FK = 'starred-guide-saved';
const loadFav = () => { try { return new Set(JSON.parse(localStorage.getItem(FK) || '[]')) } catch (e) { return new Set() } };
const saveFav = () => { try { localStorage.setItem(FK, JSON.stringify([...S.fav])) } catch (e) { } };
const S = { stars: new Set(), eco: null, card: null, q: '', sort: 'stars', favOnly: false, fav: loadFav(), open: new Set(), shown: {} };

function fromHash() {
  const h = location.hash.slice(1).split('-');
  S.stars.clear(); S.eco = S.card = null; S.shown = {}; S.favOnly = false;
  if (h[0] === 'eco' && C.tree[+h[1]]) S.eco = +h[1];
  if (h[0] === 'card' && C.tree[+h[1]] && C.tree[+h[1]].cards[+h[2]]) { S.eco = +h[1]; S.card = +h[2] }
  if (h[0] === 'stars' && [1, 2, 3].includes(+h[1])) S.stars.add(+h[1]);
  if (S.eco !== null) S.open.add(S.eco);
}
const match = (r, skip) => (skip === 'stars' || !S.stars.size || S.stars.has(r[2])) &&
  (skip === 'eco' || S.eco === null || r[4] === S.eco) && (skip === 'eco' || S.card === null || r[5] === S.card) &&
  (!S.favOnly || S.fav.has(r[1])) && (!S.q || (r[0] + ' ' + r[3]).toLowerCase().includes(S.q));
const sorter = { stars: (a, b) => b[2] - a[2] || a[0].localeCompare(b[0]), az: (a, b) => a[0].localeCompare(b[0]), new: (a, b) => (b[7] || '').localeCompare(a[7] || '') || b[2] - a[2] };
const row = (attr, on, lab, cnt, dot, cls) => `<label class="fopt${cls ? ' ' + cls : ''}"><input type="checkbox" ${attr}${on ? ' checked' : ''}>${dot ? '<i class="dot"></i>' : ''}<span class="lab">${lab}</span><span class="cnt">${n(cnt)}</span></label>`;

function rail() {
  const sb = C.rows.filter(r => match(r, 'stars')), eb = C.rows.filter(r => match(r, 'eco'));
  $('body').innerHTML =
    `<div class="fgroup lists"><h4>Lists</h4>${row('data-l="fav"', S.favOnly, 'My saved', S.fav.size)}</div>` +
    `<div class="fgroup starsf"><h4>Stars</h4>${[3, 2, 1].map(k => row(`data-star="${k}"`, S.stars.has(k), `<span class="stx">${stars(k)}</span>`, sb.filter(r => r[2] === k).length)).join('')}</div>` +
    `<div class="fgroup"><h4>Ecosystems</h4>` + C.tree.map((g, gi) => {
      const open = S.open.has(gi);
      return `<div class="g${HUE[gi]}">${row(`data-eco="${gi}"`, S.eco === gi && S.card === null, esc(g.g), eb.filter(r => r[4] === gi).length, true, 'top')}` +
        `<button class="morebtn" data-tog="${gi}" aria-expanded="${open}">${open ? 'Hide its four parts' : 'Show its four parts'}</button>` +
        (open ? `<div class="subs2">${g.cards.map((c, ci) => `<div class="g${HUE2[gi][ci]}">${row(`data-card="${gi}-${ci}"`, S.eco === gi && S.card === ci, esc(c.term), eb.filter(r => r[4] === gi && r[5] === ci).length, true)}</div>`).join('')}</div>` : '') + `</div>` }).join('') + `</div>`;
}
function card(r) {
  const fav = S.fav.has(r[1]), d = r[7] ? `${MONTHS[+r[7].slice(5, 7) - 1]} ${r[7].slice(0, 4)}` : '', t = C.tree[r[4]].cards[r[5]];
  return `<article class="card g${HUE2[r[4]][r[5]]}">` +
    `<button class="fav" data-fav="${esc(r[1])}" aria-pressed="${fav}" aria-label="${fav ? 'Remove from' : 'Add to'} my saved">${fav ? STAR : STARO}</button>` +
    `<a class="hit" href="${esc(r[1])}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><div class="cover fb"><svg class="cic" viewBox="0 0 24 24" aria-hidden="true">${ICON[r[4]][r[5]]}</svg>${r[2] ? `<span>${stars(r[2])}</span>` : ''}</div></a>` +
    `<div class="prow"><button class="pill" data-pc="${r[4]}-${r[5]}" title="${esc(t.t)}">${esc(t.term)}</button><span class="toptag">${esc(r[8])}</span></div>` +
    `<a class="hit" href="${esc(r[1])}" target="_blank" rel="noopener"><h2>${esc(r[0])}</h2>${r[3] ? `<p>${esc(r[3])}</p>` : ''}</a>` +
    `<div class="foot">${r[2] ? `${['', 'One', 'Two', 'Three'][r[2]]} star${r[2] > 1 ? 's' : ''}` : 'No star'}${d ? `, updated ${d}` : ''}</div></article>`;
}
function render() {
  rail();
  const v = C.rows.filter(r => match(r)).sort(sorter[S.sort]);
  let key, name, why = () => '';
  if (S.card !== null) { const c = C.tree[S.eco].cards[S.card]; key = r => r[6]; name = k => c.subs[k][0]; why = k => c.subs[k][1] }
  else if (S.eco !== null) { key = r => r[5]; name = k => C.tree[S.eco].cards[k].term; why = k => C.tree[S.eco].cards[k].t }
  else { key = r => r[4]; name = k => C.tree[k].g }
  const groups = new Map(); v.forEach(r => { const k = key(r); (groups.get(k) || groups.set(k, []).get(k)).push(r) });
  const where = S.card !== null ? `${C.tree[S.eco].g}, ${C.tree[S.eco].cards[S.card].term}` : S.eco !== null ? C.tree[S.eco].g : 'the whole guide';
  $('count').innerHTML = `${n(v.length)} <span>of ${n(C.rows.length)} sources in ${esc(where)}. ${v.filter(r => r[2] === 3).length} hold three stars, ${v.filter(r => r[2] === 2).length} two, ${v.filter(r => r[2] === 1).length} one. Tap a card to open the original.</span>`;
  const empty = S.favOnly && !S.fav.size ? 'You have saved nothing yet. Tap the star on any card to keep it here.' : 'No source matches these filters.';
  $('list').innerHTML = v.length ? [...groups.keys()].sort((a, b) => a - b).map(k => {
    const rs = groups.get(k), shown = S.shown[k] || PAGE;
    return `<section class="sect"><div class="sh2"><h2>${esc(name(k))}</h2><span class="scnt">${n(rs.length)}</span>${why(k) ? `<span class="why">${esc(why(k))}</span>` : ''}</div><div class="grid">${rs.slice(0, shown).map(card).join('')}</div>` +
      (rs.length > shown ? `<button class="showmore" data-more="${k}">Show ${Math.min(18, rs.length - shown)} more of ${n(rs.length - shown)}</button>` : '') + `</section>` }).join('')
    : `<div class="empty">${empty}</div>`;
}
document.addEventListener('change', e => {
  const i = e.target; if (i.type !== 'checkbox') return; S.shown = {};
  if (i.dataset.star) { const k = +i.dataset.star; i.checked ? S.stars.add(k) : S.stars.delete(k) }
  else if (i.dataset.eco) { S.eco = i.checked ? +i.dataset.eco : null; S.card = null; if (i.checked) S.open.add(S.eco) }
  else if (i.dataset.card) { const [g, c] = i.dataset.card.split('-').map(Number); if (i.checked) { S.eco = g; S.card = c } else S.card = null }
  else if (i.dataset.l === 'fav') S.favOnly = i.checked;
  render(); $('main').scrollTop = 0;
});
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.fav) { const u = b.dataset.fav; S.fav.has(u) ? S.fav.delete(u) : S.fav.add(u); saveFav(); render() }
  else if (b.dataset.pc) { const [g, c] = b.dataset.pc.split('-').map(Number); S.eco = g; S.card = c; S.open.add(g); S.shown = {}; render(); $('main').scrollTop = 0 }
  else if (b.dataset.sort) { S.sort = b.dataset.sort; [...$('seg').children].forEach(x => x.setAttribute('aria-pressed', String(x === b))); S.shown = {}; render() }
  else if (b.dataset.tog) { const g = +b.dataset.tog; S.open.has(g) ? S.open.delete(g) : S.open.add(g); rail() }
  else if (b.dataset.more) { const k = +b.dataset.more; S.shown[k] = (S.shown[k] || PAGE) + 18; render() }
  else if (b.id === 'clear') { S.stars.clear(); S.eco = S.card = null; S.favOnly = false; S.q = ''; $('q').value = ''; S.shown = {}; render() }
  else if (b.id === 'fbtn') { const o = $('rail').classList.toggle('open'); b.setAttribute('aria-expanded', String(o)) }
  else if (b.id === 'share') { const m = $('sharemenu'); m.hidden = !m.hidden; b.setAttribute('aria-expanded', String(!m.hidden)); $('sharemsg').textContent = '' }
  else if (b.id === 'copylink') { const done = () => { $('sharemsg').textContent = 'Link copied. Paste it anywhere to share.' }, fail = () => { $('sharemsg').textContent = 'Copy this link: ' + location.href };
    try { navigator.clipboard.writeText(location.href).then(done, fail) } catch (err) { fail() } }
  else if (b.id === 'theme') { const r = document.documentElement, d = r.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); r.setAttribute('data-theme', d === 'dark' ? 'light' : 'dark') }
});
let t; $('q').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { S.q = e.target.value.trim().toLowerCase(); S.shown = {}; render() }, 160) });
addEventListener('hashchange', () => { fromHash(); render() });
fromHash(); render();
