// bar.js: the drop-down menus of the strip and of the sort control, shared by Home and Browse.
// A button with data-dd="<menu id>" opens that menu. The button's label (data-ddlabel) shows the pressed choice, or data-ddname.
"use strict";
(function () {
  const btns = () => [...document.querySelectorAll('[data-dd]')];
  const shut = except => btns().forEach(b => { if (b !== except) { const m = document.getElementById(b.dataset.dd); if (m) m.hidden = true; b.setAttribute('aria-expanded', 'false') } });
  const label = b => { const m = document.getElementById(b.dataset.dd), l = document.getElementById(b.dataset.ddlabel); if (!m || !l) return;
    const on = m.querySelector('[aria-pressed="true"] b'); l.textContent = on ? on.textContent : b.dataset.ddname; b.classList.toggle('on', !!on && b.id === 'pickbtn') };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-dd]');
    if (b) { const m = document.getElementById(b.dataset.dd), open = m.hidden; shut(b); m.hidden = !open; b.setAttribute('aria-expanded', String(open)); return }
    if (!e.target.closest('.pickmenu,.sortmenu') || e.target.closest('button')) setTimeout(() => shut(null), 0);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') shut(null) });
  const start = () => btns().forEach(b => { const m = document.getElementById(b.dataset.dd); if (!m) return; label(b);
    new MutationObserver(() => label(b)).observe(m, { attributes: true, subtree: true, attributeFilter: ['aria-pressed'] }) });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

// Share: one press copies the link to this view and shows a short note under the button. The same on every page.
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('#share'); if (!b) return;
  var m = document.getElementById('sharemenu'); if (!m) return;
  var ok = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#3ecf8e"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#0c0d10" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var show = function (html, ms) { m.innerHTML = html; m.hidden = false; clearTimeout(m._t); m._t = setTimeout(function () { m.hidden = true }, ms) };
  var done = function () { show(ok + '<span><b>Link copied</b><i>Paste it anywhere to share this view</i></span>', 2600) };
  var fail = function () { show('<span><b>Copy this link</b><input readonly value="' + location.href.replace(/"/g, '&quot;') + '" onfocus="this.select()"></span>', 12000) };
  try { navigator.clipboard.writeText(location.href).then(done, fail) } catch (err) { fail() }
});

// The three categories carry one small raised icon tile each, in the category's own tone, everywhere they are named: Home, Browse and Releases.
window.KTILE = function (i) {
  var P = ['<path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5"/>', '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M9.5 16.5h5M2.5 13v3M21.5 13v3"/><circle cx="12" cy="3.2" r="1.2"/>', '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><path d="M17 14v6M14 17h6"/>'];
  return '<span class="ktile k' + i + '" aria-hidden="true"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">' + P[i] + '</svg></span>';
};
