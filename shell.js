// shell.js: Home, Browse and Releases are three views of one page, so moving between them loads nothing and the strip never redraws.
// The address says which view is open: no hash or #home is Home, #releases is Releases, anything else is a Browse address.
"use strict";
(function () {
  const TAB = { home: 'tab-home', browse: 'tab-browse', releases: 'tab-rel' }, HOLD = { home: 'Search', browse: 'Search', releases: 'Search releases' };
  const viewOf = () => { const h = location.hash.slice(1); return !h || h === 'home' ? 'home' : /^releases(-\d+)?$/.test(h) ? 'releases' : 'browse' };
  const relPart = () => { const m = /^releases-(\d+)$/.exec(location.hash.slice(1)); return m ? +m[1] : null };
  let cur = null;
  window.showView = function () {
    const v = viewOf(); if (v === 'releases' && window.relSet && (v !== cur || relPart() !== null)) window.relSet(relPart());
    if (v === cur) return; const was = cur; cur = v;
    document.body.dataset.view = v;
    for (const k in TAB) { const t = document.getElementById(TAB[k]); if (t) k === v ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current') }
    document.querySelectorAll('.bnav a').forEach(t => t.dataset.v === v ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current'));
    const q = document.getElementById('q'); if (q) { q.placeholder = HOLD[v]; if (was === 'releases' || v === 'releases') { q.value = ''; if (window.relSearch) window.relSearch('') } }
    window.scrollTo(0, 0);
  };
  addEventListener('hashchange', window.showView); addEventListener('popstate', window.showView);
  // a link written for the old three pages opens the matching view of this page instead of loading a file
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target === '_blank') return;
    const m = /^(index|catalog|releases)\.html(#.*)?$/.exec(a.getAttribute('href')); if (!m) return;
    e.preventDefault();
    location.hash = m[1] === 'index' ? 'home' : m[1] === 'releases' ? 'releases' + (m[2] && m[2].length > 1 ? '-' + m[2].slice(1) : '') : (m[2] && m[2].length > 1 ? m[2].slice(1) : 'browse');
  });
  // a search typed on Home opens Browse with that word (app.js does this once it has loaded)
  window.showView();
  // Browse needs the full catalogue. It is fetched right after Home has painted, in order, with no wait for a click.
  const NEED = ['catalog-data.js', 'grades.js', 'readlen.js', 'covers.js', 'app.js'];
  const load = () => NEED.forEach(src => { const s = document.createElement('script'); s.src = src; s.async = false; document.body.appendChild(s) });
  viewOf() === 'browse' ? load() : requestAnimationFrame(() => setTimeout(load, 0));
})();
