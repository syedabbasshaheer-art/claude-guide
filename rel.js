// Releases view of The Starred Guide to Claude. The timeline is the base: every release, newest first, month by month.
// The guide's own three categories and twelve parts are a filter laid over the timeline (the same names as Browse). Each card names its source.
"use strict";
(function () {
  const R = window.RELEASES || [], $ = s => document.querySelector(s), n = x => x.toLocaleString('en-GB');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const CAT = ['Core platform', 'Agents', 'Apps marketplace'], PART = ['Claude apps', 'Playbooks', 'Admin', 'Safety', 'Models', 'Orchestration', 'Memory', 'Tools', 'Productivity', 'Business', 'Technology', 'Industry'];
  const LINKS = [['Changelog', 'https://claude.com/changelog'], ['Platform release notes', 'https://platform.claude.com/docs/en/release-notes/overview'], ['Claude apps release notes', 'https://support.claude.com/en/articles/12138966-release-notes'], ['Claude Devs on X', 'https://x.com/ClaudeDevs']];
  const SHORT = { 'Changelog': 'Changelog', 'Platform release notes': 'Platform notes', 'Claude apps release notes': 'Apps notes', 'Claude Devs on X': 'Claude Devs on X' };
  const sv = d => `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICON = { 'Changelog': sv('<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>'), 'Platform release notes': sv('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'), 'Claude apps release notes': sv('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9h16"/>') };
  const XI = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';
  ICON['Claude Devs on X'] = XI;
  const my = d => MON[+d.slice(5, 7) - 1].slice(0, 3) + ' ' + d.slice(0, 4);
  const has = (r, k) => r.src === k || r.also === k;   // a release announced in two places belongs to both
  const SRCS = LINKS.map(l => { const rs = R.filter(r => r.src === l[0]); return { k: l[0], name: SHORT[l[0]], u: l[1], n: R.filter(r => has(r, l[0])).length, from: rs.length ? my(rs[rs.length - 1].d) : '', to: rs.length ? my(rs[0].d) : '' } });
  const ci = d => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const CICON = [ci('<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5"/>'), ci('<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M9.5 16.5h5M2.5 13v3M21.5 13v3"/><circle cx="12" cy="3.2" r="1.2"/>'), ci('<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><path d="M17 14v6M14 17h6"/>')];
  const HUE = [5, 0, 7, 4, 1, 2, 3, 6, 8, 9, 10, 11];   // the same colour per part as Home and Browse
  const S = { c: new Set(), src: new Set(), m: new Set(), st: new Set(), fresh: false, noise: false, q: '', sort: 'new', shut: new Set(matchMedia('(max-width:900px)').matches ? ['date', 'c0', 'c1', 'c2', 'src'] : ['src']) };
  const NEWEST = R.length ? R[0].d.slice(0, 7) : '';
  // Admin and housekeeping are hidden unless asked for: the Admin part, and anything the editor gave no star (retirements, switches, small fixes).
  const isNoise = r => r.c === 2 || !r.r;
  const quiet = r => S.noise || S.c.has(2) || !isNoise(r) || (S.c.size > 0 && S.c.has(r.c) && r.r > 0);
  const cnt = PART.map((_, k) => R.filter(r => r.c === k).length);
  const match = r => quiet(r) && (!S.c.size || S.c.has(r.c)) && (!S.src.size || [...S.src].some(k => has(r, k))) && (!S.m.size || S.m.has(r.d.slice(0, 7))) && (!S.st.size || S.st.has(r.r)) && (!S.fresh || r.d.startsWith(NEWEST)) && (!S.q || (r.t + ' ' + r.s + ' ' + PART[r.c]).toLowerCase().includes(S.q));
  const day = d => `${+d.slice(8)} ${MON[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;
  const CHEV = '<svg class="chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  const YEARS = [...new Set(R.map(r => r.d.slice(0, 4)))].sort().reverse();
  const grp = (id, name, total, body, cls) => { const shut = S.shut.has(id);
    return `<section class="fgroup ${cls || ''}${shut ? ' shut' : ''}"><button class="gtog" data-rgrp="${id}" aria-expanded="${!shut}"><span class="gname">${name}</span><span class="gtot">${n(total)}</span>${CHEV}</button>${shut ? '' : `<div class="rows">${body}</div>`}</section>` };
  const row = (attr, on, lab, c, mark, cls) => `<label class="fopt${cls ? ' ' + cls : ''}"><input type="checkbox" ${attr}${on ? ' checked' : ''}>${mark || ''}<span class="lab">${lab}</span><span class="cnt">${n(c)}</span></label>`;
  // The left panel, in the same build as Browse: the date first (a year, then its twelve months), the three categories with their parts, the sources.
  function panel() {
    const only = skip => R.filter(r => (skip === 'c' || !S.c.size || S.c.has(r.c)) && (skip === 'src' || !S.src.size || [...S.src].some(k => has(r, k))) && (skip === 'm' || !S.m.size || S.m.has(r.d.slice(0, 7))) && (skip === 'st' || !S.st.size || S.st.has(r.r)) && (skip === 'fresh' || !S.fresh || r.d.startsWith(NEWEST)) && (!S.q || (r.t + ' ' + r.s + ' ' + PART[r.c]).toLowerCase().includes(S.q)));
    const bm = only('m').filter(quiet), bc = only('c').filter(r => S.noise || !isNoise(r) || r.c === 2), bs = only('src').filter(quiet);
    const date = YEARS.map(y => { const ys = bm.filter(r => r.d.startsWith(y)).length, all = MON.every((_, k) => { const key = y + '-' + String(k + 1).padStart(2, '0'); return !bm.some(r => r.d.startsWith(key)) || S.m.has(key) });
      return `<div class="ryear"><button class="ry" data-ry="${y}" aria-pressed="${ys > 0 && all}"><b>${y}</b><i>${n(ys)}</i></button><div class="rms">${MON.map((mn, k) => { const key = y + '-' + String(k + 1).padStart(2, '0'), c = bm.filter(r => r.d.startsWith(key)).length;
        return `<button class="rm" data-rm="${key}" aria-pressed="${S.m.has(key)}"${c ? '' : ' disabled'} title="${mn} ${y}: ${c} ${c === 1 ? 'release' : 'releases'}">${mn.slice(0, 3)}</button>` }).join('')}</div></div>` }).join('');
    return grp('date', 'Date', bm.length, date, 'rdate') +
      CAT.map((g, gi) => grp('c' + gi, window.KTILE(gi) + g, bc.filter(r => (r.c >> 2) === gi).length, [0, 1, 2, 3].map(j => { const k = gi * 4 + j; return row(`data-rc="${k}"`, S.c.has(k), PART[k], bc.filter(r => r.c === k).length, typeof sym === 'function' ? sym(gi, j) : '', 'g' + HUE[k]) }).join(''), 'ecof kc' + gi)).join('') +
      grp('src', 'Sources', bs.length, SRCS.map(x => row(`data-rsrc="${x.k}"`, S.src.has(x.k), x.name, bs.filter(r => has(r, x.k)).length, `<i class="sym">${ICON[x.k]}</i>`)).join('') + `<p class="rlinks">Open a source: ${SRCS.map(x => `<a href="${x.u}" target="_blank" rel="noopener">${x.name}</a>`).join(', ')}</p>`, 'rsrcg');
  }
  function draw() {
    const v = R.filter(match); if (S.sort === 'old') v.reverse(); else if (S.sort === 'top') v.sort((a, b) => b.r - a.r || (a.d < b.d ? 1 : -1));
    const bst = R.filter(r => (!S.c.size || S.c.has(r.c)) && (!S.src.size || [...S.src].some(k => has(r, k))) && (!S.m.size || S.m.has(r.d.slice(0, 7))) && (!S.fresh || r.d.startsWith(NEWEST)) && (!S.q || (r.t + ' ' + r.s + ' ' + PART[r.c]).toLowerCase().includes(S.q)));
    const SORTS = { new: 'Newest first', old: 'Oldest first', top: 'Top rated' }, nm = NEWEST ? MON[+NEWEST.slice(5) - 1] : '';
    const qp = (attr, on, lab, c, pre) => `<button class="spill" ${attr} aria-pressed="${on}">${pre || ''}${lab ? `<b>${lab}</b>` : ''}<i>${n(c)}</i></button>`;
    const months = new Map(); v.forEach(r => { const k = r.d.slice(0, 7); (months.get(k) || months.set(k, []).get(k)).push(r) });
    const on = S.c.size + S.src.size + S.m.size + S.st.size + (S.fresh ? 1 : 0) + (S.q ? 1 : 0);
    const keep = document.querySelector('#relrail') ? document.querySelector('#relrail').scrollTop : 0;
    $('#rel').innerHTML = `<div class="relshell"><aside class="rail" id="relrail" aria-label="Filter releases">${panel()}</aside><div class="relmain">` +
      `<div class="rtop"><h1>Track all Claude releases</h1><span class="rshown">${n(v.length)} of ${n(R.length)}${on ? ` <button class="rclr" data-rclear="1">Clear</button>` : ''}</span>` +
      `<div class="sortw"><button class="sortbtn" data-dd="rsortmenu" aria-expanded="false" aria-haspopup="true"><span class="sortl">Sort by</span><b>${SORTS[S.sort]}</b>${CHEV}</button><div class="sseg sortmenu" id="rsortmenu" role="group" hidden>${Object.keys(SORTS).map(k => `<button data-rsort="${k}" aria-pressed="${S.sort === k}"><b>${SORTS[k]}</b></button>`).join('')}</div></div>` +
      `<div class="spills">${[3, 2].map(k => qp(`data-rstar="${k}"`, S.st.has(k), '', bst.filter(r => r.r === k).length, `<span class="stx" aria-hidden="true">${'★'.repeat(k)}</span>`)).join('')}${qp('data-rfresh="1"', S.fresh, `New in ${nm}`, R.filter(r => r.d.startsWith(NEWEST) && quiet(r)).length)}${qp('data-rnoise="1"', !S.noise, 'Admin', R.filter(isNoise).length)}</div></div>` +
      (v.length ? [...months.keys()].map(k => { const rs = months.get(k);
        return `<section class="rmon"><h2 class="rmh">${MON[+k.slice(5) - 1]} ${k.slice(0, 4)}<span>${n(rs.length)} ${rs.length === 1 ? 'release' : 'releases'}</span></h2><div class="rgrid">` +
          rs.map(r => `<a class="rcard k${r.c >> 2}" href="${esc(r.u)}" target="_blank" rel="noopener"><span class="rd"><b>${+r.d.slice(8)}</b>${MON[+r.d.slice(5, 7) - 1].slice(0, 3)}</span><span class="rb"><b>${esc(r.t)}</b><span>${esc(r.s)}</span><span class="rtags">${r.r ? `<i class="tstar" role="img" aria-label="${['', 'one star', 'two stars', 'three stars'][r.r]}">${'★'.repeat(r.r)}</i>` : ''}<i class="tp">${CAT[r.c >> 2]}<u>›</u>${PART[r.c]}</i><i class="tsrc">${ICON[r.src] || ''}${esc(SHORT[r.src] || r.src)}</i>${r.also ? `<i class="tsrc">${ICON[r.also] || ''}${esc(SHORT[r.also] || r.also)}</i>` : ''}</span></span></a>`).join('') + `</div></section>` }).join('')
        : `<p class="rnone">No release matches these filters.</p>`) +
      `<p class="hfoot">Dates and descriptions are Anthropic's. Titles of entries before April 2026 are shortened from Anthropic's text. Every card opens its source page.</p></div></div>`;
    const rr = document.querySelector('#relrail'); if (rr) rr.scrollTop = keep;
  }
  document.addEventListener('change', e => { const i = e.target; if (i.type !== 'checkbox' || !i.closest('#rel')) return;
    if (i.dataset.rc) { const k = +i.dataset.rc; i.checked ? S.c.add(k) : S.c.delete(k) } else if (i.dataset.rsrc) { i.checked ? S.src.add(i.dataset.rsrc) : S.src.delete(i.dataset.rsrc) } else return;
    draw() });
  document.addEventListener('click', e => {
    const b = e.target.closest('button, .qf'); if (!b) return;
    if (b.dataset.rm) { const k = b.dataset.rm; S.m.has(k) ? S.m.delete(k) : S.m.add(k); draw() }
    else if (b.dataset.ry) { const y = b.dataset.ry, ks = MON.map((_, k) => y + '-' + String(k + 1).padStart(2, '0')).filter(k => R.some(r => r.d.startsWith(k))), all = ks.every(k => S.m.has(k)); ks.forEach(k => all ? S.m.delete(k) : S.m.add(k)); draw() }
    else if (b.dataset.rsort) { S.sort = b.dataset.rsort; draw() }
    else if (b.dataset.rstar) { const k = +b.dataset.rstar; S.st.has(k) ? S.st.delete(k) : S.st.add(k); draw() }
    else if (b.dataset.rfresh) { S.fresh = !S.fresh; draw() }
    else if (b.dataset.rnoise) { S.noise = !S.noise; draw() }
    else if (b.dataset.rgrp) { const g = b.dataset.rgrp; S.shut.has(g) ? S.shut.delete(g) : S.shut.add(g); draw() }
    else if (b.dataset.rclear) { S.c.clear(); S.src.clear(); S.m.clear(); S.st.clear(); S.fresh = false; S.q = ''; const q = $('#q'); if (q) q.value = ''; draw() }
    else if (document.getElementById('browse')) return; // on the shared page the strip is driven by app.js
    else if (b.dataset.ql) location.href = 'catalog.html#' + (b.dataset.ql === 'month' ? 'month' : 'list-' + b.dataset.ql);
  });
  const q = $('#q'); if (q) q.addEventListener('input', () => { if (document.body.dataset.view !== 'releases') return; S.q = q.value.trim().toLowerCase(); draw() });
  window.relSearch = w => { S.q = w; draw() };
  // Home opens this view on one part (the address #releases-5); with no part it shows everything
  window.relSet = k => { S.c.clear(); if (k !== null && k >= 0 && k < 12) S.c.add(k); draw() };
  draw();
})();
