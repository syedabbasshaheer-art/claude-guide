// The Starred Guide to Claude: the Browse page. A left panel of floating filter sections and the results as named sections of cards.
// The design is the owner's Broking and Wealth Library (ken-base.css), with our own additions in catalog.css.
// Lenses in the address: #eco-1, #card-1-2, #stars-3, #era-2, #month, #list-top, #list-start, #list-friend, #list-saved, #q-word,
// and the combined form the page writes itself after every change: #v&card=1-2&stars=32&sort=new&q=word.
// Row fields: 0 title, 1 url, 2 stars, 3 description, 4 ecosystem, 5 part, 6 sub-group, 7 date, 8 source type, 9 era (-1 = marketplace).
"use strict";
// Display names (owner, 6 Dec): the third category is called Apps marketplace so the word apps is seen at once; Claude's own apps are Claude apps.
window.CAT.tree[2].g = 'Apps marketplace';
const G = window.GUIDE, C = window.CAT, $ = id => document.getElementById(id), n = x => x.toLocaleString('en-GB');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const stars = k => '★'.repeat(k), WORD = ['', 'One star', 'Two stars', 'Three stars'];
// one colour and one symbol for each of the twelve parts; the same pair in the panel row, the card label and the section heading
const HUE2 = window.COVERS.hue;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// each part has one short name (panel row, card label) and one long name (section heading, callout, count line)
C.tree.forEach(g => g.cards.forEach(c => { c.full = c.term }));
const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const ICON = [[
  '<path d="M4 5h16v11H9l-5 4z"/>', '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM19 19v2H6"/>',
  '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>', '<path d="M12 3l8 3v6c0 4.500-3.200 7.800-8 9-4.800-1.200-8-4.500-8-9V6z"/><path d="M9 12l2 2 4-4"/>'], [
  '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z"/><path d="M4 7.500l8 4.500 8-4.500M12 12v9"/>', '<circle cx="5" cy="12" r="2.200"/><circle cx="19" cy="6" r="2.200"/><circle cx="19" cy="18" r="2.200"/><path d="M7.200 12h4.300l5.400-5M11.500 12l5.400 5"/>',
  '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.700 3.100 3 7 3s7-1.300 7-3V6M5 12v6c0 1.700 3.100 3 7 3s7-1.300 7-3v-6"/>', '<path d="M14.500 6.500a4 4 0 005 5L10 21l-4-4 9.500-9.500a4 4 0 01-1-1z"/><path d="M5 4l3 3"/>'], [
  '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
  '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4M13 5l-2 14"/>', '<path d="M9 3h6M10 3v6l-5 9a2 2 0 001.800 3h10.400a2 2 0 001.800-3l-5-9V3M7.500 15h9"/>']];
const sym = (g, c) => `<i class="sym">${svg(ICON[g][c])}</i>`;
const STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.800 4.600 1.200 6.500L12 17.500l-5.900 3.100 1.200-6.500L2.500 9.500l6.600-.9z"/></svg>';
const STARO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.800 4.600 1.200 6.500L12 17.500l-5.900 3.100 1.200-6.500L2.500 9.500l6.600-.9z"/></svg>';
const CHEV = '<svg class="chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
const FK = 'starred-guide-saved', TK = 'starred-guide-theme', CV = window.COVERS;
const loadFav = () => { try { return new Set(JSON.parse(localStorage.getItem(FK) || '[]')) } catch (e) { return new Set() } };
const saveFav = () => { try { localStorage.setItem(FK, JSON.stringify([...S.fav])) } catch (e) { } };
const RAILNAME = CV.names;
// the top list is five: the strip says "Top five", so the sixth address in the data file is not shown as a pick
const LEAD = []; C.tree.forEach((g, gi) => g.cards.forEach((c, ci) => { const best = C.rows.filter(r => r[4] === gi && r[5] === ci).sort((x, y) => y[2] - x[2] || x[0].localeCompare(y[0]))[0]; if (best) LEAD.push(best[1]) }));
const PICKS = { top: C.lists.top.slice(0, 5), leaders: LEAD, friend: (window.FRIEND || []).map(x => x.u) };
const LISTS = { top: 'Top five of all time', leaders: 'Category leaders', friend: 'Send to a friend', saved: 'My saved' };
const LISTWHY = { top: "The editor's five highest picks, in order.", leaders: 'The highest-rated source in each of the twelve parts.', friend: 'Ten easy, surprising reads worth passing on.' };
const LISTLENS = { top: 'the top five and every other three-star source', leaders: 'the category leaders', friend: 'The ones I would send a friend', saved: 'my saved sources' };
const STARSAY = ['', 'Useful when you need it.', 'Worth it if this is your area.', 'Read it whatever your field.'];
const STARTIP = ['', 'Useful when you need it.', 'Worth your time if you work in this area.', 'Read it even if it is not your area.'];
// what arrived in each half-year, in plain words
const ERATIP = ['Claude 3.5 Sonnet arrived, with Artifacts, Projects and tool use.', 'Computer use arrived, with MCP, Workspaces and the Batch API.', 'Claude Code arrived, with hooks, memory and web search.',
  'Skills arrived, with subagents, plugins and the Agent SDK.', 'Cowork arrived, with Claude in Chrome, Excel, Slack and Design.', 'Routines arrived, with scheduled and self-hosted agents.'];
// one plain line for every marketplace sub-section, and a tidier name for one of them
const SUBNAME = { 'Industry: property, logistics, energy and other': 'Property, logistics and energy' };
const SUBWHY = [[
  'Connectors for the places where your writing, notes and files live.', 'Connectors for mail, chat, meetings and your calendar.', 'Connectors for task boards, plans and team work.'], [
  'Connectors for accounts, payments, invoices and market data.', 'Connectors for campaigns, adverts, search ranking and social posts.', 'Connectors for customer records, leads and sales pipelines.',
  'Connectors for contracts, legal research, compliance and public records.', 'Connectors for online shops, product lists and orders.', 'Connectors for hiring, payroll and people records.', 'Connectors for help desks and customer conversations.'], [
  'Connectors for code hosts, editors, testing and developer services.', 'Connectors for databases, warehouses and dashboards.', 'Connectors for cloud accounts, servers and deployment.', 'Connectors for sign-in, device management and security checks.'], [
  'Connectors for property, logistics, energy and other specialist fields.', 'Connectors for papers, reference works, courses and knowledge bases.', 'Connectors for design tools, images, audio and video.', 'Connectors for health records, laboratories and life-science data.']];
const GROUPS = ['eco0', 'eco1', 'eco2', 'eras'];
const S = { stars: new Set(), eco: null, card: null, era: null, month: false, list: null, q: '', sort: 'stars', fav: loadFav(), shown: {}, shut: new Set(), undo: null, cover: CV.get(), sub: null, all: false, beg: false, pop: false, quick: false, viz: 'stars' };
// marketplace names arrive machine-cased ("Aws Mcp", "Github", "Affinity 106B90"); show them the way people write them
const WB = String.fromCharCode(92) + 'b';
const ABBR = new RegExp(WB + '(Mcp|Aws|Api|Ai|Cli|Sdk|Sql|Crm|Lsp|Pdf|Cms|Ui|Db|Ip|Hr|Ukg|Lseg|Mdk|Adlc)' + WB, 'g');
const PROPER = { Github: 'GitHub', Gitlab: 'GitLab', Hubspot: 'HubSpot', Wordpress: 'WordPress', Postgresql: 'PostgreSQL', Mysql: 'MySQL', Tiktok: 'TikTok', Linkedin: 'LinkedIn', Youtube: 'YouTube', Bigquery: 'BigQuery', Paypal: 'PayPal', Openai: 'OpenAI', Devops: 'DevOps', Javascript: 'JavaScript', Typescript: 'TypeScript', Quickbooks: 'QuickBooks', Clickup: 'ClickUp', Sharepoint: 'SharePoint', Onedrive: 'OneDrive', Powerpoint: 'PowerPoint', Mongodb: 'MongoDB', Activecampaign: 'ActiveCampaign', Accuweather: 'AccuWeather' };
const PROPERRE = new RegExp(WB + '(' + Object.keys(PROPER).join('|') + ')' + WB, 'g');
// a trailing six-character code that holds at least one digit ("Affinity 106B90") is machine residue, not part of the name
const CODE = / (?=[A-F]*[0-9])[0-9A-F]{6}$/;
const title = r => { let t = r[0]; if (r[4] === 2) t = t.replace(CODE, '').replace(/ (Io|Com)$/, (m, x) => '.' + x.toLowerCase()).replace(ABBR, m => m.toUpperCase()).replace(PROPERRE, m => PROPER[m]); return t.charAt(0).toUpperCase() + t.slice(1) };
// a description that was cut in the middle of a sentence ends at its last whole sentence
const blurb = r => { const d = r[3]; if (!d || /[.!?)"']$/.test(d)) return d; const k = d.lastIndexOf('. '); return k > 40 ? d.slice(0, k + 1) : d + '.' };
const perPage = () => innerWidth > 1100 ? 9 : innerWidth > 640 ? 8 : 6;

/* ---------------- filters ---------------- */
// Beginner: a first cut by rule, not by reading each source. A source counts when it sits in a "Get started" sub-group or its title says so.
const BEGRE = /get(ting)? started|quick ?start|introduc|intro to|basics|overview|what is|first steps|beginner|101|your first|learn /i;
// The editor's baseline estimates (grades.js, made by pop_grade.py): popularity 1-100 and level 1-3 for every source. They are estimates
// from each source's description, not reader counts; real reader presses are to be added on top. Without the file the rule below is used.
const GR = window.GRADES || []; C.rows.forEach((r, i) => { r.i = i });
const popOf = r => (GR[r.i] || [0])[0], POPCUT = 70;
const RD = window.READ || [], minOf = r => RD[r.i] || 0, QUICK = 5;   // reading minutes measured from each page (readlen.js)
const lvlOf = r => (GR[r.i] || [0, 0])[1];
const isBegRule = r => r[4] < 2 && ((C.tree[r[4]].cards[r[5]].subs[r[6]] || [''])[0] === 'Get started' || BEGRE.test(r[0]));
const isBeg = r => GR.length ? (GR[r.i] || [0, 0])[1] === 1 : isBegRule(r);
const inList = r => S.list === 'saved' ? S.fav.has(r[1]) : PICKS[S.list].includes(r[1]) ;
// skip names the filters to leave out, so a row can show what it would give ("stars", "eco", "era", or two of them)
const match = (r, skip = '') => (skip.includes('stars') || !S.stars.size || S.stars.has(r[2])) &&
  (skip.includes('eco') || S.eco === null || r[4] === S.eco) && (skip.includes('eco') || S.card === null || r[5] === S.card) && (skip.includes('eco') || S.card === null || S.sub === null || r[6] === S.sub) && (skip.includes('beg') || !S.beg || isBeg(r)) && (skip.includes('pop') || !S.pop || popOf(r) >= POPCUT) && (skip.includes('quick') || !S.quick || (minOf(r) > 0 && minOf(r) <= QUICK)) &&
  (skip.includes('era') || S.era === null || r[9] === S.era) && (!S.month || r[7].startsWith(C.month[0])) && (!S.list || inList(r)) &&
  (!S.q || (r[0] + ' ' + r[3]).toLowerCase().includes(S.q));
const byStars = (a, b) => b[2] - a[2] || a[0].localeCompare(b[0]);
// the date on a source is the day its page was last updated; under Recently updated a source without one comes after every dated one
const sorter = { short: (a, b) => (minOf(a) || 1e9) - (minOf(b) || 1e9) || byStars(a, b), pop: (a, b) => popOf(b) - popOf(a) || byStars(a, b), stars: byStars, az: (a, b) => a[0].localeCompare(b[0]), new: (a, b) => !a[7] - !b[7] || b[7].localeCompare(a[7]) || byStars(a, b),
  old: (a, b) => !a[7] - !b[7] || a[7].localeCompare(b[7]) || byStars(a, b), za: (a, b) => b[0].localeCompare(a[0]) };
const active = () => S.beg + S.pop + S.quick + S.stars.size + (S.eco !== null) + (S.era !== null) + S.month + !!S.list + !!S.q;
const tip = (head, text) => ` data-tip="${esc(head + '|' + text)}"`;
const row = (attr, on, lab, cnt, mark, cls, t) => `<label class="fopt${cls ? ' ' + cls : ''}"${t}><input type="checkbox" ${attr}${on ? ' checked' : ''}>${mark}<span class="lab">${lab}</span><span class="cnt">${n(cnt)}</span></label>`;
// a star-count button is on only when its own place (the ecosystem, and the part if it has one) is the current one and its level is the only level on
const figs = rs => `<span class="figs">${[3, 2].map(k => { const c = rs.filter(r => r[2] === k).length; return c ? `<span><i>${stars(k)}</i>${n(c)}</span>` : '' }).join('')}</span>`;
const scopeOn = (se, sc) => se === undefined ? true : S.eco === se && (sc === undefined ? S.card === null : S.card === sc);
// the three-star, two-star and one-star counts of a set of rows, each a button that shows only those; a level with no source is left out
const split = (rs, where, se, sc) => `<div class="split">${[3, 2, 1].map(k => { const c = rs.filter(r => r[2] === k).length;
  return !c ? '' : `<button class="sp" data-ss="${k}"${se === undefined ? '' : ` data-se="${se}"`}${sc === undefined ? '' : ` data-sc="${sc}"`} aria-pressed="${S.stars.size === 1 && S.stars.has(k) && scopeOn(se, sc)}" aria-label="${WORD[k]}: ${n(c)}"${tip(`${WORD[k]}${where ? ' in ' + where : ''}`, `Show only these ${n(c)} sources. ${STARTIP[k]}`)}><span>${stars(k)}</span><b>${n(c)}</b></button>` }).join('')}</div>`;
// which control holds the keyboard, so that it can be given back after the panel or the list is drawn again
const FOCUSKEYS = ['star', 'card', 'eco', 'era', 'l', 'grp', 'fav', 'more', 'all', 'pc', 'ss'];
function focusKey(box) {
  const a = document.activeElement; if (!a || !a.closest || !a.closest(box)) return null;
  const k = FOCUSKEYS.find(k => a.dataset[k] !== undefined); if (!k) return a.id ? { sel: '#' + a.id } : null;
  const sel = `${box} [data-${k}]`, same = [...document.querySelectorAll(sel)], s = a.closest('.sect');
  return { sel, i: same.indexOf(a), v: a.dataset[k], k, sect: s ? [...document.querySelectorAll('#list .sect')].indexOf(s) : -1, cards: s ? s.querySelectorAll('.card').length : 0 };
}
function focusBack(f) {
  if (!f) return; let el;
  if (f.i === undefined) el = document.querySelector(f.sel);
  else if (f.k === 'more' || f.k === 'all') { const s = document.querySelectorAll('#list .sect')[f.sect]; el = s && s.querySelectorAll('.card a.hit')[f.cards] }   // the first card that Show more brought in
  else { const same = [...document.querySelectorAll(f.sel)]; el = (f.k === 'ss' || f.k === 'pc' ? null : same.find(e => e.dataset[f.k] === f.v)) || same[f.i] || same[same.length - 1] }
  if (el) el.focus({ preventScroll: f.k === 'fav' });
}

function rail() {
  const c = skip => C.rows.filter(r => match(r, skip)), sb = c('stars'), eb = c('eco'), es = c('eco stars'), rb = c('era');
  const key = focusKey('#rail');
  const grp = (id, name, total, sub, body, cls, t) => { const shut = S.shut.has(id);
    return `<section class="fgroup ${cls}${shut ? ' shut' : ''}"><button class="gtog" data-grp="${id}" aria-expanded="${!shut}"${t}><span class="gname">${name}</span><span class="gtot">${n(total)}</span>${CHEV}</button>${sub}${shut ? '' : `<div class="rows">${body}</div>`}</section>` };
  const rated = sb.filter(r => r[2]).length;
  // the star pills beside the sort control: the same three levels as the panel, one press each
  const pill = (cls, attr, on, lab, cnt, pre, aria) => `<button class="spill ${cls}" ${attr} aria-pressed="${on}"${aria ? ` aria-label="${aria}"` : ''}>${pre || ''}${lab ? `<b>${lab}</b>` : ''}<i>${n(cnt)}</i></button>`;
  $('spills').innerHTML = [3, 2].map(k => { const cnt = sb.filter(r => r[2] === k).length; return pill('st', `data-sp="${k}"`, S.stars.has(k), '', cnt, `<span class="stx" aria-hidden="true">${stars(k)}</span>`, `${WORD[k]}: ${n(cnt)}`) }).join('') +
    pill('mo', 'data-mo="1"', S.month, `New in ${C.month[1].split(' ')[0]}`, (() => { const m = S.month; S.month = false; const k = C.rows.filter(r => match(r) && r[7].startsWith(C.month[0])).length; S.month = m; return k })()) +
    (GR.length ? pill('pp', 'data-pop="1"', S.pop, 'Most popular', c('pop').filter(r => popOf(r) >= POPCUT).length) : '') +
    pill('lv', 'data-beg="1"', S.beg, 'Beginner', c('beg').filter(isBeg).length) +
    (RD.length ? pill('qr', 'data-quick="1"', S.quick, 'Quick reads', c('quick').filter(r => minOf(r) > 0 && minOf(r) <= QUICK).length) : '');
  $('body').innerHTML = // the picture of the view was removed on 6 Dec: the panel holds filters only
   
    `<section class="fgroup lists solo">${row('data-l="saved"', S.list === 'saved', 'My saved', S.fav.size, `<i class="sym star">${STAR}</i>`, '', tip('My saved', 'The sources you starred. They are kept in this browser only.'))}</section>` +
    C.tree.map((g, gi) => { const all = es.filter(r => r[4] === gi), here = eb.filter(r => r[4] === gi), on = S.eco === gi;
      const none = !all.length ? `<p class="gnote">None match</p>` : '';
      return grp('eco' + gi, window.KTILE(gi) + esc(g.g), all.length, '',
        none || `<div class="all">${row(`data-eco="${gi}"`, on && S.card === null, `All of ${esc(g.g)}`, here.length, '', 'allrow', tip(`All of ${g.g}`, G.groups[gi].line + '. Tick it to see every part of this section together.'))}</div>` +
        g.cards.map((cd, ci) => `<div class="g${HUE2[gi][ci]}">${row(`data-card="${gi}-${ci}"`, on && S.card === ci, RAILNAME[gi][ci], here.filter(r => r[5] === ci).length, sym(gi, ci), '', tip(cd.full, cd.t + '.'))}</div>`).join(''),
        'ecof kc' + gi + (on ? ' on' : ''), tip(g.g, G.groups[gi].line + '. Press to fold or open this section.')) }).join('') +
    grp('eras', 'How Claude changed', rb.filter(r => r[9] >= 0).length, '',
      C.eras.map((e, k) => row(`data-era="${k}"`, S.era === k, `<b class="per">${G.chrono[k][0]}</b><span>${esc(e)}</span>`, rb.filter(r => r[9] === k).length, '<i class="node"></i>', 'era', tip(`${G.chrono[k][0]}: ${e}`, `${ERATIP[k]} The row shows sources about this stage, whenever they were written.`))).join(''),
      'eraf', tip('How Claude changed', 'Claude took on a new role every half-year. Pick one to see the sources about that stage.'));
  const on = active();
  $('clear').hidden = !on; // one quiet link, shown only when there is something to clear
  $('fbtn').firstChild.textContent = on ? `Filters, ${on} on` : 'Filters';
  focusBack(key);
}
// bring the selected row into the middle of the panel when a link lands on a filter that sits below the fold
function showSelected() {
  const r = $('rail'); if (innerWidth <= 900) return;
  const el = r.querySelector('#body .fgroup:not(.solo) .fopt:has(input:checked)'); if (!el) { r.scrollTop = 0; return }
  const a = el.getBoundingClientRect(), b = r.getBoundingClientRect();
  if (a.top < b.top + 8 || a.bottom > b.bottom - 8) r.scrollTop += a.top - b.top - r.clientHeight / 2 + a.height / 2;
}

/* ---------------- results ---------------- */
// covers come from the cover library (covers.js). In the default style a card takes one of its part's eight objects:
// its own by its address, unless one of the three cards before it already carries that object, so neighbours always differ.
const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h };
function cover(r, recent) {
  // 3 Dec: photographs are the default cover, one per sub-group (covers/photo/, sources in covers/photo/SOURCES.md)
  if (S.cover === 'soft-3d') {            // a card takes its sub-group's photograph, or another from the same part when a neighbour already shows it
    const nsub = C.tree[r[4]].cards[r[5]].subs.length; let j = recent.length ? (r[6] + hash(r[1])) % nsub : r[6], tries = 0;
    if (!recent.includes(`${r[5]}-${r[6]}`)) j = r[6];
    while (recent.includes(`${r[5]}-${j}`) && tries++ < nsub) j = (j + 1) % nsub;
    recent.push(`${r[5]}-${j}`); if (recent.length > Math.min(3, nsub - 1)) recent.shift();
    return `<img src="covers/photo/s/${r[4]}-${r[5]}-${j}.jpg" alt="" loading="lazy" decoding="async">`;
  }
  if (S.cover !== 'soft-3d') return `<img src="covers/library/${S.cover}/${CV.parts[r[4]][r[5]]}.${CV.styles[S.cover][1]}" alt="" loading="lazy" decoding="async">`;
  const pool = CV.pool[r[4]][r[5]]; let i = hash(r[1]) % pool.length;
  while (recent.includes(pool[i])) i = (i + 1) % pool.length;
  recent.push(pool[i]); if (recent.length > 3) recent.shift();
  return `<img src="covers/raw-3d/${pool[i]}.png" alt="" width="256" height="256" loading="lazy" decoding="async">`;
}
function card(r, recent) {
  const fav = S.fav.has(r[1]), d = r[7] ? `Updated ${MONTHS[+r[7].slice(5, 7) - 1]} ${r[7].slice(0, 4)}` : (S.sort === 'new' || S.sort === 'old') ? 'No date' : '', t = C.tree[r[4]].cards[r[5]], b = blurb(r);
  return `<article class="card s${r[2]} g${HUE2[r[4]][r[5]]}"><button class="fav" data-fav="${esc(r[1])}" aria-pressed="${fav}" aria-label="${fav ? 'Remove from saved' : 'Save this source'}">${fav ? STAR : STARO}</button><button class="shr" data-share="${esc(r[1])}" aria-label="Share this source"><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M12 15V4m0 0L8 8m4-4l4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>` +
    `<a class="cov" href="${esc(r[1])}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${cover(r, recent)}</a>${r[2] ? `<span class="cst" role="img" aria-label="${WORD[r[2]]}">${'★'.repeat(r[2])}</span>` : ''}` +
    `<div class="prow"><button class="pill" data-pc="${r[4]}-${r[5]}"${tip(t.full, t.t + '. Press to see only this part.')}>${sym(r[4], r[5])}${RAILNAME[r[4]][r[5]]}</button><span class="toptag">${esc(r[8])}</span></div>` +
    `<a class="hit" href="${esc(r[1])}" target="_blank" rel="noopener"><h2>${esc(title(r))}</h2>${b ? `<p>${esc(b)}</p>` : ''}</a>` +
    `<div class="foot">${r[2] ? '' : '<span class="nr">Not rated</span>'}${d ? `<span class="when">${d}</span>` : ''}</div></article>`;
}
function quick() { document.querySelectorAll('.qf').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ql === 'month' ? S.month : S.list === b.dataset.ql))) }
// The path: where you are in the three levels, and the way back. It heads every view and is never dropped.
function crumbHtml() {
  const extra = S.list ? LISTS[S.list] : S.q ? `Search: ${esc(S.q)}` : '', leaf = S.eco === null && !extra;
  if (leaf) return ''; // at the top there is no way back to show, so the path takes no room
  return `<nav class="crumb" aria-label="Where you are"><button data-up="all"${leaf ? ' aria-current="true"' : ''}>All sources</button>` +
    (S.eco !== null ? `<i>›</i><button data-up="eco"${S.card === null && !extra ? ' aria-current="true"' : ''}>${esc(C.tree[S.eco].g)}</button>` : '') +
    (S.card !== null ? `<i>›</i><button data-up="card"${S.sub === null && !extra ? ' aria-current="true"' : ''}>${RAILNAME[S.eco][S.card]}</button>` : '') +
    (S.card !== null && S.sub !== null ? `<i>›</i><button data-up="sub"${!S.all && !extra ? ' aria-current="true"' : ''}>${esc(C.tree[S.eco].cards[S.card].subs[S.sub][0])}</button>` : '') +
    (S.card !== null && S.sub !== null && S.all ? `<i>›</i><button aria-current="true">All of them</button>` : '') +
    (extra ? `<i>›</i><button aria-current="true">${extra}</button>` : '') + `</nav>`;
}
const PHOTO1 = [['0-0-3', '0-1-3', '0-2-1', '0-3-3'], ['1-0-0', '1-1-5', '1-2-0', '1-3-0'], ['2-0-0', '2-1-0', '2-2-2', '2-3-2']];
function drill(v) {
  const unit = g => g === 2 ? 'apps' : 'articles', st = rs => rs.filter(r => r[2]).length, s3 = rs => rs.filter(r => r[2] === 3).length;
  const nums = (rs, g) => `<span class="bn"><b>${n(rs.length)}</b>${unit(g)}</span><span class="bs"><b>★ ${n(st(rs))}</b>starred</span>`;
  let out = crumbHtml();
  if (S.card === null) {
    out += `<div class="${S.eco === null ? 'cols' : 'one'}">` + (S.eco === null ? [0, 1, 2] : [S.eco]).map(g => { const rs = v.filter(r => r[4] === g); if (!rs.length) return '';
      return `<section class="lvl kc${g}"><div class="lh"><h2>${window.KTILE(g)}${esc(C.tree[g].g)}</h2><p>${esc(G.groups[g].line)}.</p><span class="lhn">${n(rs.length)} ${unit(g)}</span>${figs(rs)}</div><div class="boxes">` +
        C.tree[g].cards.map((c, ci) => { const cr = rs.filter(r => r[5] === ci); if (!cr.length) return '';
          return `<button class="box g${HUE2[g][ci]}" data-pc="${g}-${ci}"><img src="covers/photo/s/${PHOTO1[g][ci]}.jpg" alt="" decoding="async"><span class="bt"><b>${RAILNAME[g][ci]}</b><span>${esc(c.t)}.</span></span>${nums(cr, g)}</button>` }).join('') + `</div></section>` }).join('') + `</div>`;
  } else if (S.sub === null) {
    const c = C.tree[S.eco].cards[S.card];
    out += `<section class="lvl g${HUE2[S.eco][S.card]}"><div class="lh">${sym(S.eco, S.card)}<h2>${esc(c.full || RAILNAME[S.eco][S.card])}</h2><p>${esc(c.t)}.</p><span class="lhn">${n(v.length)} ${unit(S.eco)}</span>${figs(v)}</div><div class="sboxes">` +
      c.subs.map((s, k) => { const sr = v.filter(r => r[6] === k); if (!sr.length) return '';
        return `<button class="sbox g${(HUE2[S.eco][S.card] + k * 5) % 12}" data-sub="${k}"><img src="covers/photo/s/${S.eco}-${S.card}-${k}.jpg" alt="" decoding="async"><span class="sbt"><b>${esc(SUBNAME[s[0]] || s[0])}</b><span>${esc(s[1] || (S.eco === 2 ? SUBWHY[S.card][k] : '') || '')}</span></span>` +
          `<span class="sbf"><span class="sbn"><b>${n(sr.length)}</b> ${S.eco === 2 ? 'apps' : 'articles'}</span>${figs(sr) }</span></button>` }).join('') + `</div></section>`;
  } else {
    const c = C.tree[S.eco].cards[S.card], s = c.subs[S.sub], recent = [];
    out += `<section class="sect g${HUE2[S.eco][S.card]}"><div class="lh">${sym(S.eco, S.card)}<h2>${esc(SUBNAME[s[0]] || s[0])}</h2><p>${esc(s[1] || '')}</p><span class="lhn">${n(v.length)} ${unit(S.eco)}</span>${figs(v)}</div>` +
      `<div class="grid four">${v.slice(0, 4).map(r => card(r, recent)).join('')}</div>` + (v.length > 4 ? `<div class="morerow"><button class="showall" data-seeall="1">See all ${n(v.length)}</button><span class="prog">4 of ${n(v.length)}, highest rated first</span></div>` : '') + `</section>`;
  }
  if (!v.length) out += `<div class="empty"><p>No source matches these filters.</p><button class="rbtn on" data-clear="1">Clear filters</button></div>`;
  $('count').innerHTML = `<b>${n(v.length)}</b> sources`; $('showres').textContent = `Show ${n(v.length)} sources`;
  $('list').innerHTML = out;
}
function browse() {
  const fk = focusKey('#list');
  rail(); quick();
  document.querySelectorAll('[data-sort]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sort === S.sort)));
  const v = C.rows.filter(r => match(r)).sort(sorter[S.sort]), byDate = S.sort === 'new' || S.sort === 'old';
  // every view is cut into named sections; part says which colour and symbol a section carries
  let key, name, why = () => '', part = () => null;
  if (S.card !== null) { const c = C.tree[S.eco].cards[S.card]; key = r => r[6]; name = k => SUBNAME[c.subs[k][0]] || c.subs[k][0]; why = k => c.subs[k][1] || (S.eco === 2 ? SUBWHY[S.card][k] : ''); part = () => [S.eco, S.card] }
  else if (S.eco !== null) { key = r => r[5]; name = k => C.tree[S.eco].cards[k].full; why = k => C.tree[S.eco].cards[k].t + '.'; part = k => [S.eco, k] }
  // THE RULE (owner, 4 Dec): the architecture never changes. Every view is ecosystem, then part, then sources. Picks, the month, a stage and a search
  // are filters laid over it, so their sources are shown under the same ecosystem and part headings, never under headings of their own.
  else if (S.era !== null || S.month || S.list || S.q) { if (S.list && S.list !== 'saved' && S.sort === 'stars') { const ids = PICKS[S.list]; v.sort((p, q) => (ids.indexOf(p[1]) + 1 || 99) - (ids.indexOf(q[1]) + 1 || 99) || q[2] - p[2]) }
    // a short pick list (top five, send to a friend, my saved) is grouped by ecosystem only, so ten cards are not cut into ten thin sections
    if (S.list && S.list !== 'leaders' && !S.q) { key = r => r[4]; name = k => C.tree[k].g; why = k => G.groups[k].line + '.' }
    else { key = r => r[4] * 4 + r[5]; name = k => `${C.tree[k >> 2].g}: ${C.tree[k >> 2].cards[k & 3].full}`; why = k => C.tree[k >> 2].cards[k & 3].t + '.'; part = k => [k >> 2, k & 3] } }
  else { key = r => r[4]; name = k => C.tree[k].g; why = k => G.groups[k].line + '.' }
  // Boxes, three levels deep: ecosystem and part, then sub-group, then the four best sources with See all at the bottom layer.
  // A pick list, the month or a search shows sources at once, because those are short lists.
  // Category leaders opens on level one like the month does: the leader of each part is found inside its ecosystem and part.
  if ((!S.list || S.list === 'leaders') && !S.q && !(S.card !== null && S.sub !== null && S.all)) { drill(v); focusBack(fk); retip(); return }
  const groups = new Map(); v.forEach(r => { const k = key(r); (groups.get(k) || groups.set(k, []).get(k)).push(r) });
  const f = x => `<span>${x}</span>`, lv = [...S.stars].sort().reverse().map(k => WORD[k].toLowerCase().split(' ')[0]);
  const lens = [S.list ? f(LISTLENS[S.list]) : '', S.era !== null ? f(`${C.eras[S.era]} (${G.chrono[S.era][0]})`) : '', S.month ? f(`${C.month[1]} updates`) : '',
    S.card !== null ? `${f(esc(C.tree[S.eco].cards[S.card].full))} in ${esc(C.tree[S.eco].g)}` : S.eco !== null ? f(esc(C.tree[S.eco].g)) : '',
    lv.length ? f(`${lv.join(' or ')} ${lv.length === 1 && lv[0] === 'one' ? 'star' : 'stars'}`) : '', S.q ? f(`the search "${esc(S.q)}"`) : ''].filter(Boolean).join(' and ');
  $('count').innerHTML = `<b>${n(v.length)}</b> ${lens ? `of ${n(C.rows.length)} sources, filtered by ${lens}` : 'sources'}`;
  $('showres').textContent = v.length === 1 ? 'Show 1 source' : `Show ${n(v.length)} sources`;
  const empty = S.list === 'saved' && !S.fav.size ? 'No saved sources yet. The star on a card saves it here.' : 'No source matches these filters.';
  const page = perPage();
  $('list').innerHTML = crumbHtml() + (v.length ? [...groups.keys()].sort((a, b) => a - b).map(k => { const rs = groups.get(k), shown = Math.min(rs.length, S.shown[k] || page), p = part(k), dated = rs.filter(r => r[7]).length, recent = [];
    // what a star button in this heading selects: the part, the ecosystem, or only the star level inside the current lens
    const se = p ? p[0] : S.eco === null && !S.list && S.era === null && !S.month ? k : undefined, sc = p ? p[1] : undefined;
    const note = byDate && dated < rs.length ? `<p class="why">${dated ? `${n(dated)} of these ${n(rs.length)} carry a date. The rest follow, top rated first.` : 'None of these carry a date, so they stay in top rated order.'}</p>` : '';
    return `<section class="sect${p ? ' g' + HUE2[p[0]][p[1]] : ''}"><div class="sh2"><div class="shtop">${p ? sym(p[0], p[1]) : ''}<h2>${esc(name(k))}<span class="scnt">${n(rs.length)}</span></h2>${figs(rs)}</div>${why(k) ? `<p class="why">${esc(why(k))}</p>` : ''}${note}</div><div class="grid">${rs.slice(0, shown).map(r => card(r, recent)).join('')}</div>` +
      (rs.length > shown ? `<div class="morerow"><button class="showmore" data-more="${k}">Show ${Math.min(18, rs.length - shown)} more</button><button class="showall" data-all="${k}">Show all ${n(rs.length)}</button><span class="prog">${n(shown)} of ${n(rs.length)} shown</span></div>` : '') + `</section>` }).join('')
    : `<div class="empty"><p>${empty}</p>${active() ? '<button class="rbtn on" data-clear="1">Clear filters</button>' : ''}</div>`);
  focusBack(fk); retip();
}

/* ---------------- one callout for the whole page ---------------- */
// It lives at the top level of the page, so no scrolling box can clip it and no neighbouring row can cover it.
// After a finger tap it stays for 3.2 seconds, even though the same tap applies the filter and draws the page again.
let tipFor = null, tipTimer, sticky = 0, tipText = '';
function showTip(el) {
  const t = $('tip'), parts = el.dataset.tip.split('|'), W = innerWidth, H = innerHeight;
  t.children[0].textContent = parts[0]; t.children[1].textContent = parts[1] || ''; t.hidden = false; tipFor = el; tipText = el.dataset.tip;
  const r = el.getBoundingClientRect(), tw = t.offsetWidth, th = t.offsetHeight, box = el.closest('#rail .fgroup');
  let x, y, side;
  if (box && W > 900) { x = box.getBoundingClientRect().right + 12; y = r.top + r.height / 2 - th / 2; side = 'right' }
  else { x = r.left + r.width / 2 - tw / 2; y = r.bottom + 10; side = 'below'; if (y + th > H - 8) { y = r.top - th - 10; side = 'above' } }
  x = Math.max(8, Math.min(x, W - tw - 8)); y = Math.max(8, Math.min(y, H - th - 8));
  t.style.left = x + 'px'; t.style.top = y + 'px'; t.dataset.side = side;
  t.style.setProperty('--ax', Math.max(14, Math.min(tw - 14, r.left + r.width / 2 - x)) + 'px'); t.style.setProperty('--ay', Math.max(14, Math.min(th - 14, r.top + r.height / 2 - y)) + 'px');
}
function hideTip(force) { if (force !== true && Date.now() < sticky) return; $('tip').hidden = true; tipFor = null; sticky = 0; clearTimeout(tipTimer) }
// after a redraw during the 3.2 seconds, point the callout at the new copy of the row it explains
function retip() { if (Date.now() >= sticky || (tipFor && tipFor.isConnected)) return; const head = tipText.split('|')[0], again = [...document.querySelectorAll('[data-tip]')].find(e => e.dataset.tip.split('|')[0] === head && e.getBoundingClientRect().width); if (again) showTip(again) }
document.addEventListener('mouseover', e => { if (Date.now() < sticky) return; const el = e.target.closest && e.target.closest('[data-tip]'); if (el) { if (el !== tipFor) showTip(el) } else if (tipFor) hideTip() });
document.documentElement.addEventListener('mouseleave', hideTip);
document.addEventListener('focusin', e => { if (Date.now() < sticky) return; const el = e.target.closest && e.target.closest('[data-tip]'); if (el && e.target.matches(':focus-visible')) showTip(el) });
document.addEventListener('focusout', hideTip);
document.addEventListener('keydown', e => { if (e.key === 'Escape') hideTip(true) });
// a row that scrolls into view because the keyboard reached it keeps its callout; any other scroll puts the callout away
document.addEventListener('scroll', () => { if (Date.now() < sticky) return; if (tipFor && tipFor.isConnected && tipFor.contains(document.activeElement) && document.activeElement.matches(':focus-visible')) showTip(tipFor); else hideTip() }, true);
document.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; const el = e.target.closest('[data-tip]'); hideTip(true); if (el) { showTip(el); sticky = Date.now() + 3200; tipTimer = setTimeout(() => hideTip(true), 3200) } });

/* ---------------- one address, one view ---------------- */
// Every change is written to the address, so Back returns to the view before, a reload keeps the view, and Copy link copies what is on screen.
const ONE = { list: v => 'list-' + v, month: () => 'month', card: v => 'card-' + v, eco: v => 'eco-' + v, era: v => 'era-' + v, stars: v => 'stars-' + v };
function toHash() {
  const p = [];
  if (S.list) p.push(['list', S.list]); if (S.month) p.push(['month', 1]);
  if (S.card !== null) p.push(['card', S.eco + '-' + S.card]); else if (S.eco !== null) p.push(['eco', S.eco]);
  if (S.card !== null && S.sub !== null) { p.push(['sub', S.sub]); if (S.all) p.push(['all', 1]) } if (S.beg) p.push(['beg', 1]); if (S.pop) p.push(['pop', 1]); if (S.quick) p.push(['quick', 1]);
  if (S.era !== null) p.push(['era', S.era]); if (S.stars.size) p.push(['stars', [...S.stars].sort().reverse().join('')]);
  if (S.q) p.push(['q', encodeURIComponent(S.q)]); if (S.sort !== 'stars') p.push(['sort', S.sort]);
  if (!p.length) return document.getElementById('home') ? 'browse' : '';   // on the shared page an empty address is Home
  if (p.length === 1 && ONE[p[0][0]] && S.stars.size < 2) return ONE[p[0][0]](p[0][1]);   // one lens keeps its short address
  return 'v&' + p.map(x => x[0] + '=' + x[1]).join('&');
}
let lastHash = null;
function sync(replace) {
  const h = toHash(); if ('#' + h === location.hash || (!h && !location.hash)) { lastHash = location.hash; return }
  try { history[replace ? 'replaceState' : 'pushState'](null, '', h ? '#' + h : location.pathname + location.search) } catch (e) { location.hash = h }
  lastHash = location.hash; if (window.showView) window.showView();
}
function clearLens() { S.sub = null; S.all = false; S.beg = false; S.pop = false; S.quick = false; S.stars.clear(); S.eco = S.card = S.era = S.list = null; S.month = false; S.shown = {}; S.undo = null }
const top0 = () => { $('main').scrollTop = 0 };
function route(first) {
  const raw = location.hash.slice(1), h = raw.split('-'); lastHash = location.hash;
  if (document.getElementById('home') && (raw === '' || raw === 'home' || raw.indexOf('releases') === 0)) return;   // Home and Releases are other views of this page
  clearLens(); S.q = ''; S.sort = 'stars';
  const eco = v => { if (v !== '' && C.tree[+v]) S.eco = +v }, cardv = v => { const [g, c] = String(v).split('-'); if (C.tree[+g] && C.tree[+g].cards[+c]) { S.eco = +g; S.card = +c } },
    era = v => { if (v !== '' && C.eras[+v]) S.era = +v }, list = v => { if (LISTS[v]) S.list = v };
  if (raw.startsWith('v&')) { const q = new URLSearchParams(raw.slice(2));
    if (q.has('eco')) eco(q.get('eco')); if (q.has('card')) cardv(q.get('card')); if (q.has('era')) era(q.get('era')); if (q.has('list')) list(q.get('list')); if (q.has('month')) S.month = true; if (q.has('beg')) S.beg = true; if (q.has('pop')) S.pop = true; if (q.has('quick')) S.quick = true; if (q.has('sub') && S.card !== null && C.tree[S.eco].cards[S.card].subs[+q.get('sub')]) { S.sub = +q.get('sub'); S.all = q.has('all') }
    (q.get('stars') || '').split('').forEach(k => { if ([1, 2, 3].includes(+k)) S.stars.add(+k) }); if (sorter[q.get('sort')]) S.sort = q.get('sort'); S.q = (q.get('q') || '').trim().toLowerCase() }
  else if (h[0] === 'eco') eco(h[1] || '');
  else if (h[0] === 'card') cardv(h[1] + '-' + h[2]);
  else if (h[0] === 'stars') { if ([1, 2, 3].includes(+h[1])) S.stars.add(+h[1]) }
  else if (h[0] === 'era') era(h[1] || '');
  else if (h[0] === 'month') S.month = true;
  else if (h[0] === 'list') list(h[1]);
  // a search word sent by Home: a percent-coded word is taken as typed; an older link with hyphens for spaces still works
  else if (h[0] === 'q' && h.length > 1) { const w = raw.slice(2); try { S.q = (/%/.test(w) ? decodeURIComponent(w) : w.replace(/-/g, ' ')).toLowerCase() } catch (e) { S.q = w.replace(/-/g, ' ').toLowerCase() } }
  $('q').value = $('q2').value = S.q;
  // a link that arrives on one filter opens the panel on that section alone, so the selected row is on the first screen
  if (first === true && (S.eco !== null || S.era !== null || S.stars.size)) GROUPS.forEach(g => S.shut.add(g));
  if (S.eco !== null) S.shut.delete('eco' + S.eco); if (S.era !== null) S.shut.delete('eras'); if (S.stars.size) S.shut.delete('stars');
  browse(); top0(); showSelected();
}
// draw the page for the state as it now stands and write that state to the address
function go(keepUndo, replace) { if (!keepUndo) S.undo = null; S.shown = {}; browse(); top0(); sync(replace) }
document.addEventListener('change', e => {
  const i = e.target; if (i.type !== 'checkbox' || document.body.dataset.view === 'releases') return;   // the Releases panel handles its own boxes
  if (i.dataset.star) { const k = +i.dataset.star; i.checked ? S.stars.add(k) : S.stars.delete(k) }
  else if (i.dataset.card) { S.sub = null; S.all = false; const [g, c] = i.dataset.card.split('-').map(Number); if (i.checked) { S.eco = g; S.card = c } else { S.card = null; S.eco = null } }
  else if (i.dataset.eco) { S.sub = null; S.all = false; S.card = null; S.eco = i.checked ? +i.dataset.eco : null }
  else if (i.dataset.era) S.era = i.checked ? +i.dataset.era : null;
  else if (i.dataset.l) S.list = i.checked ? i.dataset.l : null;
  go();
});
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.fav) { const u = b.dataset.fav; S.fav.has(u) ? S.fav.delete(u) : S.fav.add(u); saveFav(); browse() }
  else if (b.dataset.pc) { const [g, c] = b.dataset.pc.split('-').map(Number); S.eco = g; S.card = c; S.sub = null; S.all = false; S.shut.delete('eco' + g); hideTip(); go(); showSelected() }
  else if (b.dataset.ss) { const k = +b.dataset.ss, was = b.getAttribute('aria-pressed') === 'true';
    // a second press on a button that is on puts back what was there before the first press
    if (was) { const u = S.undo; S.stars.clear(); if (u) { S.eco = u.eco; S.card = u.card; u.stars.forEach(x => S.stars.add(x)) } S.undo = null }
    else { S.undo = { eco: S.eco, card: S.card, stars: [...S.stars] };
      if (b.dataset.se !== undefined) { S.eco = +b.dataset.se; S.card = b.dataset.sc !== undefined ? +b.dataset.sc : null }
      S.stars.clear(); S.stars.add(k) }
    hideTip(); go(true) }
  else if (b.dataset.vz) { const o = ['stars', 'level', 'pop', 'read']; S.viz = o[(o.indexOf(S.viz) + +b.dataset.vz + 4) % 4]; rail() }
  else if (b.dataset.beg) { S.beg = !S.beg; S.viz = 'level'; go() }
  else if (b.dataset.pop) { S.pop = !S.pop; S.viz = 'pop'; go() }
  else if (b.dataset.quick) { S.quick = !S.quick; S.viz = 'read'; go() }
  else if (b.dataset.mo) { S.month = !S.month; go() }
  else if (b.dataset.sub) { S.sub = +b.dataset.sub; S.all = false; go() }
  else if (b.dataset.seeall) { S.all = true; go() }
  else if (b.dataset.up) { const u = b.dataset.up; S.all = false; S.list = null; S.q = ''; $('q').value = $('q2').value = ''; if (u === 'all') { S.eco = S.card = S.sub = null } else if (u === 'eco') { S.card = S.sub = null } else if (u === 'card') S.sub = null; go() }
  else if (b.dataset.sp) { S.viz = 'stars'; const k = +b.dataset.sp; S.stars.has(k) ? S.stars.delete(k) : S.stars.add(k); go() }
  else if (b.dataset.sort) { S.sort = b.dataset.sort; go() }
  else if (b.dataset.share) { const u = b.dataset.share, ok = () => { b.classList.add('ok'); setTimeout(() => b.classList.remove('ok'), 1800) }; try { navigator.clipboard.writeText(u).then(ok, () => window.open(u, '_blank', 'noopener')) } catch (err) { window.open(u, '_blank', 'noopener') } }
  else if (b.dataset.ql) { const k = b.dataset.ql; if (document.body.dataset.view && document.body.dataset.view !== 'browse') { clearLens(); S.q = '' } /* a pick pressed on Home or Releases starts from a clean Browse */ if (k === 'month') S.month = !S.month; else S.list = S.list === k ? null : k; go() }
  else if (b.dataset.grp) { const g = b.dataset.grp; S.shut.has(g) ? S.shut.delete(g) : S.shut.add(g); rail() }
  else if (b.id === 'xall') { S.shut.clear(); rail() }
  else if (b.id === 'call') { GROUPS.forEach(g => S.shut.add(g)); rail() }
  else if (b.dataset.more) { const k = +b.dataset.more; S.shown[k] = (S.shown[k] || perPage()) + 18; browse() }
  else if (b.dataset.all) { S.shown[+b.dataset.all] = 1e6; browse() }
  else if (b.id === 'clear' || b.dataset.clear) { clearLens(); S.q = ''; $('q').value = $('q2').value = ''; go() }
  else if (b.id === 'fbtn') { const o = $('rail').classList.toggle('open'); b.setAttribute('aria-expanded', String(o)) }
  else if (b.id === 'showres') { $('rail').classList.remove('open'); $('fbtn').setAttribute('aria-expanded', 'false'); hideTip(true); $('count').scrollIntoView({ block: 'start' }) }
  else if (b.id === 'share') { /* bar.js copies the link and shows the note, the same on every page */ }
  else if (b.id === 'theme') { const r = document.documentElement, d = r.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'), to = d === 'dark' ? 'light' : 'dark';
    r.setAttribute('data-theme', to); try { localStorage.setItem(TK, to) } catch (err) { } }
});
// the search word: the strip's box on a wide screen, the box above the Filters button on a phone; both feed one filter
let t; const typed = e => { if (document.body.dataset.view === 'releases') return; const box = e.target; if (document.body.dataset.view === 'home') clearLens(); clearTimeout(t); t = setTimeout(() => { S.q = box.value.trim().toLowerCase(); (box.id === 'q' ? $('q2') : $('q')).value = box.value; S.undo = null; S.shown = {}; browse(); sync(true) }, 180) };
$('q').addEventListener('input', typed); $('q2').addEventListener('input', typed);
// the strip's real height sets the height of the two scrolling columns, so the page itself never scrolls on a wide screen
const fit = () => document.documentElement.style.setProperty('--strip-h', document.querySelector('.barwrap').offsetHeight + 'px');
addEventListener('resize', fit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); fit();
const moved = () => { if (location.hash !== lastHash) route() };
addEventListener('hashchange', moved); addEventListener('popstate', moved);
// the cover style chosen in the cover library is picked up as soon as it changes there
addEventListener('storage', e => { if (e.key === CV.key) { S.cover = CV.get(); browse() } });
route(true);
