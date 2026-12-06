// Releases view of The Starred Guide to Claude. The timeline is the base: every release, newest first, month by month.
// The guide's own three categories and twelve parts are a filter laid over the timeline (the same names as Browse). Each card names its source.
"use strict";
(function () {
  const R = window.RELEASES || [], $ = s => document.querySelector(s), n = x => x.toLocaleString('en-GB');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const CAT = ['Core platform', 'Agents', 'Apps marketplace'], PART = ['Claude apps', 'Playbooks', 'Admin', 'Safety', 'Models', 'Orchestration', 'Memory', 'Tools', 'Productivity', 'Business', 'Technology', 'Industry'];
  const LINKS = [['Changelog', 'https://claude.com/changelog'], ['Platform release notes', 'https://platform.claude.com/docs/en/release-notes/overview'], ['Claude apps release notes', 'https://support.claude.com/en/articles/12138966-release-notes'], ['Claude Devs on X', 'https://x.com/ClaudeDevs']];
  const SHORT = { 'Changelog': 'Changelog', 'Platform release notes': 'Platform release notes', 'Claude apps release notes': 'Apps release notes', 'Claude Devs on X': 'Claude Devs on X' };
  const sv = d => `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICON = { 'Changelog': sv('<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'), 'Platform release notes': sv('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'), 'Claude apps release notes': sv('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9h16"/>') };
  const XI = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  ICON['Claude Devs on X'] = XI;
  const my = d => MON[+d.slice(5, 7) - 1].slice(0, 3) + ' ' + d.slice(0, 4);
  const SRCS = LINKS.map(l => { const rs = R.filter(r => r.src === l[0]); return { k: l[0], name: SHORT[l[0]], u: l[1], n: rs.length, from: rs.length ? my(rs[rs.length - 1].d) : '', to: rs.length ? my(rs[0].d) : '' } });
  const HUE = [5, 0, 7, 4, 1, 2, 3, 6, 8, 9, 10, 11];   // the same colour per part as Home and Browse
  const S = { c: new Set(), src: new Set(), q: '' };
  const cnt = PART.map((_, k) => R.filter(r => r.c === k).length);
  const match = r => (!S.c.size || S.c.has(r.c)) && (!S.src.size || S.src.has(r.src)) && (!S.q || (r.t + ' ' + r.s + ' ' + PART[r.c]).toLowerCase().includes(S.q));
  const day = d => `${+d.slice(8)} ${MON[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;
  function draw() {
    const v = R.filter(match), months = new Map(); v.forEach(r => { const k = r.d.slice(0, 7); (months.get(k) || months.set(k, []).get(k)).push(r) });
    const first = R.length ? R[R.length - 1].d : '', last = R.length ? R[0].d : '';
    $('#rel').innerHTML =
      `<div class="rtop"><h1>Track all Claude releases</h1><p>${n(R.length)} releases from four Anthropic sources, ${day(first)} to ${day(last)}, newest first. ${S.c.size || S.src.size || S.q ? `<b>${n(v.length)} shown.</b> <button class="rclr" data-rclear="1">Clear</button>` : ''}</p>` +
      `<div class="rsrc" role="group" aria-label="Sources"><span class="rsl">Sources</span>${SRCS.map(x => `<span class="rsp"><button data-rsrc="${x.k}" aria-pressed="${S.src.has(x.k)}">${ICON[x.k]}<span><b>${x.name}</b><i>${n(x.n)} releases, ${x.from} to ${x.to}</i></span></button><a href="${x.u}" target="_blank" rel="noopener" aria-label="Open ${x.name} on Anthropic's site">↗</a></span>`).join('')}</div></div>` +
      `<div class="rcats">${CAT.map((g, gi) => `<section class="rcat"><h2>${g}<span>${n(cnt.slice(gi * 4, gi * 4 + 4).reduce((a, b) => a + b, 0))} releases</span></h2><div class="rpills">${[0, 1, 2, 3].map(j => { const k = gi * 4 + j; return `<button class="rp" data-rc="${k}" aria-pressed="${S.c.has(k)}"><b>${PART[k]}</b><i>${n(cnt[k])}</i></button>` }).join('')}</div></section>`).join('')}</div>` +
      (v.length ? [...months.keys()].map(k => { const rs = months.get(k);
        return `<section class="sec band rmon"><div class="shead"><h2><a>${MON[+k.slice(5) - 1]} ${k.slice(0, 4)}</a></h2><span class="hgo rn">${n(rs.length)} ${rs.length === 1 ? 'release' : 'releases'}</span></div><div class="rgrid">` +
          rs.map(r => `<a class="rcard" href="${esc(r.u)}" target="_blank" rel="noopener"><span class="rd"><b>${+r.d.slice(8)}</b>${MON[+r.d.slice(5, 7) - 1].slice(0, 3)}</span><span class="rb"><b>${esc(r.t)}</b><span>${esc(r.s)}</span><span class="rtags">${r.r ? `<i class="tstar" role="img" aria-label="${['', 'one star', 'two stars', 'three stars'][r.r]}">${'★'.repeat(r.r)}</i>` : ''}<i class="tp">${CAT[r.c >> 2]}<u>›</u>${PART[r.c]}</i><i class="tsrc">${ICON[r.src] || ''}${esc(SHORT[r.src] || r.src)}</i></span></span></a>`).join('') + `</div></section>` }).join('')
        : `<p class="rnone">No release matches these filters.</p>`) +
      `<p class="hfoot">Dates and descriptions are Anthropic's. Titles of entries before April 2026 are shortened from Anthropic's text. Every card opens its source page.</p>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('button, .qf'); if (!b) return;
    if (b.dataset.rc) { const k = +b.dataset.rc; S.c.has(k) ? S.c.delete(k) : S.c.add(k); draw() }
    else if (b.dataset.rsrc) { const k = b.dataset.rsrc; S.src.has(k) ? S.src.delete(k) : S.src.add(k); draw() }
    else if (b.dataset.rclear) { S.c.clear(); S.src.clear(); S.q = ''; const q = $('#q'); if (q) q.value = ''; draw() }
    else if (document.getElementById('browse')) return; // on the shared page the strip is driven by app.js
    else if (b.dataset.ql) location.href = 'catalog.html#' + (b.dataset.ql === 'month' ? 'month' : 'list-' + b.dataset.ql);
  });
  const q = $('#q'); if (q) q.addEventListener('input', () => { if (document.body.dataset.view !== 'releases') return; S.q = q.value.trim().toLowerCase(); draw() });
  window.relSearch = w => { S.q = w; draw() };
  draw();
})();
