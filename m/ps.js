/* Maker placement stats. Loaded only after 7 taps on the Maker chip (index.html, fdTap_).
   No data lives here: it reads the page's own DATA, placePool(), PLACE_OPTED_OUT, SPC_ROLLS and ROLE_ROLLS.
   Hidden, not secured: the repo is public (owner's call, Dec 2026). */
(function () {
  var CSS = '' +
    '#psSheet{position:fixed;inset:0;z-index:88;display:flex;flex-direction:column;background:var(--md-sys-color-surface);color:var(--md-sys-color-on-surface);animation:m3-dialog var(--md-sys-motion-duration-medium2) var(--md-sys-motion-easing-emphasized-decelerate)}' +
    '#psSheet .ps-bar{display:flex;align-items:center;gap:4px;height:64px;padding:0 16px 0 4px;padding-top:env(safe-area-inset-top);flex:none;background:var(--md-sys-color-surface)}' +
    '#psSheet .ps-bar h2{margin:0;font:var(--md-sys-typescale-title-large)}' +
    '#psSheet .ps-back{display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border:none;border-radius:50%;background:none;color:inherit;cursor:pointer}' +
    '#psSheet .ps-back svg{width:24px;height:24px;fill:currentColor}' +
    '#psSheet .ps-sub{margin-left:auto;font:var(--md-sys-typescale-label-medium);color:var(--md-sys-color-on-surface-variant)}' +
    '#psSheet .ps-body{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:8px 16px calc(32px + env(safe-area-inset-bottom))}' +
    '#psSheet .ps-wrap{max-width:880px;margin:0 auto;display:flex;flex-direction:column;gap:16px}' +
    '#psSheet .ps-card{padding:16px;border-radius:var(--md-sys-shape-corner-large);background:var(--md-sys-color-surface-container-low)}' +
    '#psSheet .ps-card h3{margin:0 0 12px;font:var(--md-sys-typescale-title-medium)}' +
    '#psSheet .ps-card h4{margin:16px 0 8px;font:var(--md-sys-typescale-title-small);color:var(--md-sys-color-on-surface-variant)}' +
    '#psSheet .ps-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:8px}' +
    '#psSheet .ps-tile{padding:12px;border-radius:var(--md-sys-shape-corner-medium);background:var(--md-sys-color-surface-container)}' +
    '#psSheet .ps-tile b{display:block;font:var(--md-sys-typescale-headline-small);font-variant-numeric:tabular-nums}' +
    '#psSheet .ps-tile span{font:var(--md-sys-typescale-label-medium);color:var(--md-sys-color-on-surface-variant)}' +
    '#psSheet .ps-tile.hero{grid-column:1/-1;background:var(--md-sys-color-primary-container);color:var(--md-sys-color-on-primary-container)}' +
    '#psSheet .ps-tile.hero span{color:inherit;opacity:.8}' +
    '#psSheet .ps-meter{height:8px;margin-top:8px;border-radius:4px;background:color-mix(in srgb,currentColor 16%,transparent);overflow:hidden}' +
    '#psSheet .ps-meter i{display:block;height:100%;border-radius:4px;background:currentColor}' +
    '#psSheet .ps-rows{display:flex;flex-direction:column;gap:6px}' +
    '#psSheet .ps-row{display:grid;grid-template-columns:minmax(96px,38%) 1fr auto;align-items:center;gap:8px;font:var(--md-sys-typescale-body-medium)}' +
    '#psSheet .ps-row .l{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '#psSheet .ps-rows.stack .ps-row{grid-template-columns:1fr auto;row-gap:4px}#psSheet .ps-rows.stack .ps-row .l{grid-column:1/-1;white-space:normal}' +
    '#psSheet .ps-row .v{font:var(--md-sys-typescale-label-medium);color:var(--md-sys-color-on-surface-variant);font-variant-numeric:tabular-nums;text-align:right;min-width:64px}' +
    '#psSheet .ps-track{height:12px;border-radius:6px;background:var(--md-sys-color-surface-container-highest);overflow:hidden}' +
    '#psSheet .ps-track i{display:block;height:100%;border-radius:6px;background:var(--md-sys-color-primary)}' +
    '#psSheet .ps-track i.t{background:var(--md-sys-color-tertiary)}' +
    '#psSheet .ps-chart{position:relative;margin-top:4px}' +
    '#psSheet .ps-chart svg{display:block;width:100%;height:160px;overflow:visible}' +
    '#psSheet .ps-axis{display:flex;justify-content:space-between;margin-top:4px;font:var(--md-sys-typescale-label-small);color:var(--md-sys-color-on-surface-variant)}' +
    '#psSheet .ps-key{display:flex;gap:16px;margin-top:8px;font:var(--md-sys-typescale-label-medium);color:var(--md-sys-color-on-surface-variant)}' +
    '#psSheet .ps-key i{display:inline-block;width:12px;height:12px;margin-right:6px;border-radius:3px;vertical-align:-1px;background:var(--md-sys-color-primary)}' +
    '#psSheet .ps-key i.ln{height:3px;border-radius:2px;vertical-align:3px;background:var(--md-sys-color-tertiary)}' +
    '#psSheet .ps-note{margin:8px 0 0;font:var(--md-sys-typescale-body-small);color:var(--md-sys-color-on-surface-variant)}' +
    '#psSheet .ps-seg{display:inline-flex;margin-bottom:12px;border:1px solid var(--md-sys-color-outline);border-radius:20px;overflow:hidden}' +
    '#psSheet .ps-seg button{height:32px;padding:0 14px;border:none;background:none;color:var(--md-sys-color-on-surface);font:var(--md-sys-typescale-label-large);cursor:pointer}' +
    '#psSheet .ps-seg button+button{border-left:1px solid var(--md-sys-color-outline)}' +
    '#psSheet .ps-seg button[aria-pressed="true"]{background:var(--md-sys-color-secondary-container);color:var(--md-sys-color-on-secondary-container)}' +
    '#psSheet details.ps-co{border-radius:var(--md-sys-shape-corner-medium)}' +
    '#psSheet details.ps-co+details.ps-co{margin-top:4px}' +
    '#psSheet details.ps-co summary{list-style:none;cursor:pointer;padding:8px;border-radius:var(--md-sys-shape-corner-medium)}' +
    '#psSheet details.ps-co summary::-webkit-details-marker{display:none}' +
    '#psSheet details.ps-co[open] summary{background:var(--md-sys-color-surface-container)}' +
    '#psSheet details.ps-co .ps-row{grid-template-columns:minmax(96px,38%) 1fr auto}' +
    '#psSheet .ps-meta{display:block;margin-top:2px;font:var(--md-sys-typescale-label-small);color:var(--md-sys-color-on-surface-variant)}' +
    '#psSheet .ps-ppl{margin:4px 8px 8px;padding:0;list-style:none;font:var(--md-sys-typescale-body-medium)}' +
    '#psSheet .ps-ppl li{display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--md-sys-color-outline-variant)}' +
    '#psSheet .ps-ppl li:last-child{border-bottom:none}' +
    '#psSheet .ps-ppl small{font:var(--md-sys-typescale-label-medium);color:var(--md-sys-color-on-surface-variant);white-space:nowrap}' +
    '#psSheet .ps-chips{display:flex;flex-wrap:wrap;gap:6px}' +
    '#psSheet .ps-chip{display:inline-flex;align-items:center;height:32px;padding:0 12px;border:1px solid var(--md-sys-color-outline-variant);border-radius:8px;font:var(--md-sys-typescale-label-large)}' +
    '#psSheet .ps-chip.ok{border-color:transparent;background:var(--md-sys-color-tertiary-container);color:var(--md-sys-color-on-tertiary-container)}' +
    '#psSheet .ps-search{width:100%;height:48px;margin-bottom:8px;padding:0 16px;border:1px solid var(--md-sys-color-outline);border-radius:24px;background:none;color:inherit;font:var(--md-sys-typescale-body-large);box-sizing:border-box}' +
    '#psSheet table{width:100%;border-collapse:collapse;font:var(--md-sys-typescale-body-medium)}' +
    '#psSheet th{text-align:left;font:var(--md-sys-typescale-label-medium);color:var(--md-sys-color-on-surface-variant);padding:8px 8px 8px 0;border-bottom:1px solid var(--md-sys-color-outline-variant)}' +
    '#psSheet td{padding:8px 8px 8px 0;border-bottom:1px solid var(--md-sys-color-outline-variant);vertical-align:top}' +
    '#psSheet td.n{white-space:nowrap;font-variant-numeric:tabular-nums;color:var(--md-sys-color-on-surface-variant)}' +
    '#psSheet .ps-tag{display:inline-block;padding:0 6px;border-radius:4px;font:var(--md-sys-typescale-label-small);background:var(--md-sys-color-secondary-container);color:var(--md-sys-color-on-secondary-container)}' +
    '@media (min-width:720px){#psSheet .ps-two{display:grid;grid-template-columns:1fr 1fr;gap:16px}#psSheet .ps-two>.ps-card{margin:0}}';

  var BACK = '<svg viewBox="0 -960 960 960" aria-hidden="true"><path d="m313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z"/></svg>';
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAY = 86400000;
  var S = null;  // open state

  function e(s) { return he(s == null ? '' : s); }
  function d0(iso) { return new Date(iso + 'T00:00:00Z'); }
  function iso(dt) { return dt.toISOString().slice(0, 10); }
  function nice(isoD) { var p = isoD.split('-'); return +p[2] + ' ' + MON[+p[1] - 1]; }
  function pct(a, b) { return b ? Math.round(a * 100 / b) : 0; }
  function monday(isoD) { var d = d0(isoD), w = (d.getUTCDay() + 6) % 7; return iso(new Date(d - w * DAY)); }
  function todayIST() { return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }); }
  function row(label, val, max, txt, cls) {
    return '<div class="ps-row"><span class="l" title="' + e(label) + '">' + e(label) + '</span><span class="ps-track"><i class="' + (cls || '') + '" style="width:' + (max ? Math.max(2, val * 100 / max) : 0) + '%"></i></span><span class="v">' + txt + '</span></div>';
  }
  function tile(v, l, hero) { return '<div class="ps-tile' + (hero ? ' hero' : '') + '"><b>' + v + '</b><span>' + l + '</span></div>'; }

  function compute() {
    var pl = (DATA.placements || []).slice().sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    var st = DATA.students || [], byName = {}, pool = [];
    st.forEach(function (s) { byName[String(s.name).toLowerCase().trim()] = s; if (!PLACE_OPTED_OUT[s.roll]) pool.push(s); });
    var who = {};  // roll (or name) -> { s, list: [placements] }
    pl.forEach(function (p) {
      var s = byName[String(p.roster || p.name).toLowerCase().trim()] || null, k = s ? s.roll : 'n:' + p.name;
      p._s = s;
      (who[k] = who[k] || { s: s, name: s ? s.name : p.name, list: [] }).list.push(p);
    });
    var placedRolls = {}; Object.keys(who).forEach(function (k) { if (who[k].s) placedRolls[who[k].s.roll] = 1; });
    var placedInPool = pool.filter(function (s) { return placedRolls[s.roll]; }).length;
    return { pl: pl, st: st, pool: pool, who: who, placedRolls: placedRolls, placed: Object.keys(who).length, placedInPool: placedInPool };
  }

  function headline(D) {
    var pl = D.pl, finals = pl.filter(function (p) { return p.type === 'final'; }).length, ppo = pl.length - finals;
    var cos = {}; pl.forEach(function (p) { cos[p.company] = 1; });
    var last = pl.length ? pl[pl.length - 1].date : null, today = todayIST();
    var since = last ? Math.round((d0(today) - d0(last)) / DAY) : 0;
    var multi = Object.keys(D.who).filter(function (k) { return D.who[k].list.length > 1; }).length;
    var opted = D.st.filter(function (s) { return PLACE_OPTED_OUT[s.roll]; });
    var p = pct(D.placedInPool, D.pool.length);
    return '<section class="ps-card"><div class="ps-tiles">' +
      '<div class="ps-tile hero"><b>' + D.placedInPool + ' of ' + D.pool.length + ' placed &middot; ' + p + '%</b><span>' + (D.pool.length - D.placedInPool) + ' to go' + (opted.length ? ' &middot; ' + opted.length + ' opted out' : '') + '</span><div class="ps-meter"><i style="width:' + p + '%"></i></div></div>' +
      tile(pl.length, 'offers announced') + tile(finals, 'final placements') + tile(ppo, 'PPOs') +
      tile(Object.keys(cos).length, 'companies') + tile(multi, 'with 2+ offers') +
      tile(since === 0 ? 'Today' : since + (since === 1 ? ' day' : ' days'), 'since the last one') +
      '</div><p class="ps-note">Placed counts people, not offers. ' + (pl.length ? 'Season so far: ' + nice(pl[0].date) + ' to ' + nice(last) + '.' : '') + '</p></section>';
  }

  function timeline(D) {
    var pl = D.pl; if (!pl.length) return '';
    var w0 = monday(pl[0].date), wN = monday(todayIST()), weeks = [], ix = {};
    for (var t = d0(w0); iso(t) <= wN; t = new Date(+t + 7 * DAY)) { ix[iso(t)] = weeks.length; weeks.push({ w: iso(t), n: 0 }); }
    var seen = {}, people = [];  // first placement per person, for the running total
    pl.forEach(function (p) { var k = p._s ? p._s.roll : p.name; if (!seen[k]) { seen[k] = 1; people.push(p); } });
    pl.forEach(function (p) { var i = ix[monday(p.date)]; if (i != null) weeks[i].n++; });
    var cum = 0, ci = 0, cumW = weeks.map(function (w) {
      var end = iso(new Date(+d0(w.w) + 6 * DAY));
      while (ci < people.length && people[ci].date <= end) { cum++; ci++; }
      return cum;
    });
    var maxN = Math.max.apply(null, weeks.map(function (w) { return w.n; })) || 1, maxC = D.pool.length || cum || 1;
    var W = weeks.length * 10, H = 100, bars = '', pts = [];
    weeks.forEach(function (w, i) {
      var h = w.n * (H - 4) / maxN;
      bars += '<rect x="' + (i * 10 + 1.5) + '" y="' + (H - h) + '" width="7" height="' + h + '" rx="1.5" fill="var(--md-sys-color-primary)"><title>Week of ' + nice(w.w) + ': ' + w.n + '</title></rect>';
      pts.push((i * 10 + 5) + ',' + (H - cumW[i] * (H - 4) / maxC).toFixed(1));
    });
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" role="img" aria-label="Offers per week and people placed so far">' + bars +
      '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--md-sys-color-tertiary)" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>';
    // Months
    var mon = {}, mo = []; pl.forEach(function (p) { var m = p.date.slice(0, 7); if (!(m in mon)) { mon[m] = 0; mo.push(m); } mon[m]++; });
    var maxM = Math.max.apply(null, mo.map(function (m) { return mon[m]; }));
    // Busiest days
    var day = {}; pl.forEach(function (p) { (day[p.date] = day[p.date] || { n: 0, co: {} }).n++; day[p.date].co[p.company] = 1; });
    var top = Object.keys(day).sort(function (a, b) { return day[b].n - day[a].n || (a < b ? 1 : -1); }).slice(0, 5);
    var elapsed = weeks.length, avg = D.placedInPool / elapsed, left = D.pool.length - D.placedInPool;
    var eta = avg > 0 ? Math.ceil(left / avg) : 0;
    var etaDate = eta ? nice(iso(new Date(+d0(todayIST()) + eta * 7 * DAY))) : '';
    var last4 = weeks.slice(-4).reduce(function (a, w) { return a + w.n; }, 0);
    return '<section class="ps-card"><h3>Over time</h3>' +
      '<div class="ps-chart">' + svg + '<div class="ps-axis"><span>' + nice(w0) + '</span><span>' + nice(weeks[Math.floor(weeks.length / 2)].w) + '</span><span>This week</span></div></div>' +
      '<div class="ps-key"><span><i></i>Offers per week (peak ' + maxN + ')</span><span><i class="ln"></i>People placed, of ' + D.pool.length + '</span></div>' +
      '<div class="ps-tiles" style="margin-top:12px">' + tile(avg.toFixed(1), 'people placed per week') + tile(last4, 'offers in the last 4 weeks') +
      tile(left ? (eta ? '~' + eta + ' wk' : '&mdash;') : 'Done', left ? 'to place everyone at this pace' + (etaDate ? ' (' + etaDate + ')' : '') : 'everyone placed') + '</div>' +
      '<h4>By month</h4><div class="ps-rows">' + mo.map(function (m) { return row(MON[+m.slice(5) - 1] + ' ' + m.slice(0, 4), mon[m], maxM, mon[m]); }).join('') + '</div>' +
      '<h4>Busiest days</h4><div class="ps-rows">' + top.map(function (k) { return row(nice(k), day[k].n, day[top[0]].n, day[k].n + ' &middot; ' + Object.keys(day[k].co).length + ' co'); }).join('') + '</div></section>';
  }

  function companies(D, sort) {
    var co = {}, list = [];
    D.pl.forEach(function (p) {
      var c = co[p.company];
      if (!c) { c = co[p.company] = { name: p.company, ppl: [], f: 0, p: 0, first: p.date, last: p.date }; list.push(c); }
      c.ppl.push(p); if (p.type === 'final') c.f++; else c.p++;
      if (p.date < c.first) c.first = p.date; if (p.date > c.last) c.last = p.date;
    });
    list.sort(sort === 'latest' ? function (a, b) { return a.last < b.last ? 1 : a.last > b.last ? -1 : b.ppl.length - a.ppl.length; }
      : function (a, b) { return b.ppl.length - a.ppl.length || (a.name < b.name ? -1 : 1); });
    var max = Math.max.apply(null, list.map(function (c) { return c.ppl.length; }));
    return list.map(function (c) {
      var meta = (c.f ? c.f + ' final' : '') + (c.f && c.p ? ' &middot; ' : '') + (c.p ? c.p + ' PPO' : '') + ' &middot; ' + (c.first === c.last ? nice(c.first) : nice(c.first) + ' &ndash; ' + nice(c.last));
      return '<details class="ps-co" data-co="' + e(c.name) + '"><summary>' + row(c.name, c.ppl.length, max, c.ppl.length) + '<span class="ps-meta">' + meta + '</span></summary><ul class="ps-ppl">' +
        c.ppl.map(function (p) { return '<li><span>' + e(p._s ? p._s.name : p.name) + (p.type === 'ppo' ? ' <span class="ps-tag">PPO</span>' : '') + '</span><small>' + e(p._s ? p._s.major : '') + ' &middot; ' + nice(p.date) + '</small></li>'; }).join('') +
        '</ul></details>';
    }).join('');
  }

  function rateRows(groups, cls) {
    var keys = Object.keys(groups).sort(function (a, b) { return pct(groups[b].y, groups[b].n) - pct(groups[a].y, groups[a].n) || groups[b].n - groups[a].n; });
    return keys.map(function (k) { var g = groups[k]; return row(g.label || k, g.y, g.n, g.y + '/' + g.n + ' &middot; ' + pct(g.y, g.n) + '%', cls); }).join('');
  }
  function whoSection(D) {
    var maj = {}, min = {}, sub = {};
    D.pool.forEach(function (s) {
      var y = D.placedRolls[s.roll] ? 1 : 0;
      var m = s.major || 'Unknown'; (maj[m] = maj[m] || { n: 0, y: 0 }).n++; maj[m].y += y;
      String(s.minor || '').split(';').map(function (x) { return x.trim(); }).filter(Boolean).forEach(function (x) { (min[x] = min[x] || { n: 0, y: 0 }).n++; min[x].y += y; });
      (s.subjects || []).forEach(function (c) { (sub[c] = sub[c] || { n: 0, y: 0, label: subjectName(c) + ' (' + dispCode(c) + ')' }).n++; sub[c].y += y; });
    });
    var spc = Object.keys(SPC_ROLLS), spcY = spc.filter(function (r) { return D.placedRolls[r]; });
    var ob = Object.keys(ROLE_ROLLS);
    var byRoll = {}; D.st.forEach(function (s) { byRoll[s.roll] = s; });
    var chip = function (r, label) { var s = byRoll[r]; return s ? '<span class="ps-chip' + (D.placedRolls[r] ? ' ok' : '') + '">' + e(s.name) + (label ? ' &middot; ' + e(label) : '') + '</span>' : ''; };
    return '<section class="ps-card"><h3>Who&rsquo;s placed</h3><h4 style="margin-top:0">By major</h4><div class="ps-rows">' + rateRows(maj) + '</div>' +
      '<h4>By minor</h4><div class="ps-rows">' + rateRows(min) + '</div>' +
      '<h4>By elective class</h4><div class="ps-rows stack">' + rateRows(sub, 't') + '</div>' +
      '<h4>SPC &middot; ' + spcY.length + ' of ' + spc.length + ' placed</h4><div class="ps-chips">' + spc.map(function (r) { return chip(r); }).join('') + '</div>' +
      '<h4>Office bearers &middot; ' + ob.filter(function (r) { return D.placedRolls[r]; }).length + ' of ' + ob.length + ' placed</h4><div class="ps-chips">' + ob.map(function (r) { return chip(r, ROLE_ROLLS[r][1]); }).join('') + '</div>' +
      '<p class="ps-note">Filled chips are placed. Rates count the placement pool only (opted-out students left out).</p></section>';
  }

  function unplaced(D) {
    var left = D.pool.filter(function (s) { return !D.placedRolls[s.roll]; }), g = {};
    left.forEach(function (s) { (g[s.major || 'Unknown'] = g[s.major || 'Unknown'] || []).push(s); });
    var opted = D.st.filter(function (s) { return PLACE_OPTED_OUT[s.roll]; });
    return '<section class="ps-card"><h3>Not placed yet &middot; ' + left.length + '</h3>' +
      Object.keys(g).sort(function (a, b) { return g[b].length - g[a].length; }).map(function (m) {
        return '<h4>' + e(m) + ' &middot; ' + g[m].length + '</h4><div class="ps-chips">' + g[m].sort(function (a, b) { return a.name < b.name ? -1 : 1; }).map(function (s) { return '<span class="ps-chip">' + e(s.name) + '</span>'; }).join('') + '</div>';
      }).join('') +
      (opted.length ? '<p class="ps-note">Opted out (not counted): ' + opted.map(function (s) { return e(s.name); }).join(', ') + '</p>' : '') + '</section>';
  }

  function allTable(D) {
    var rows = D.pl.slice().reverse().map(function (p) {
      var n = p._s ? p._s.name : p.name;
      return '<tr data-q="' + e((n + ' ' + p.company + ' ' + p.type).toLowerCase()) + '"><td class="n">' + nice(p.date) + '</td><td>' + e(n) + '</td><td>' + e(p.company) + (p.type === 'ppo' ? ' <span class="ps-tag">PPO</span>' : '') + '</td></tr>';
    }).join('');
    return '<section class="ps-card"><h3>All offers &middot; ' + D.pl.length + '</h3><input class="ps-search" type="search" placeholder="Search name or company" aria-label="Search offers" oninput="psFilter_(this.value)">' +
      '<table><thead><tr><th>Date</th><th>Name</th><th>Company</th></tr></thead><tbody id="psRows">' + rows + '</tbody></table></section>';
  }

  window.psFilter_ = function (q) {
    q = String(q || '').toLowerCase().trim();
    var tr = document.querySelectorAll('#psRows tr');
    for (var i = 0; i < tr.length; i++) tr[i].hidden = !!q && tr[i].getAttribute('data-q').indexOf(q) < 0;
  };
  window.psSort_ = function (by) {
    var el = document.getElementById('psCos'); if (!el || !S) return;
    el.innerHTML = companies(S.D, by);
    var b = document.querySelectorAll('#psSort button');
    for (var i = 0; i < b.length; i++) b[i].setAttribute('aria-pressed', String(b[i].getAttribute('data-s') === by));
  };

  function render() {
    var D = compute();
    S.D = D;
    return '<div class="ps-wrap">' + headline(D) + timeline(D) +
      '<section class="ps-card"><h3>Companies</h3><div class="ps-seg" id="psSort" role="group" aria-label="Sort companies"><button type="button" data-s="count" aria-pressed="true" onclick="psSort_(\'count\')">Most hires</button><button type="button" data-s="latest" aria-pressed="false" onclick="psSort_(\'latest\')">Latest</button></div><div id="psCos">' + companies(D, 'count') + '</div></section>' +
      '<div class="ps-two">' + whoSection(D) + unplaced(D) + '</div>' + allTable(D) + '</div>';
  }

  function close() {
    var el = document.getElementById('psSheet'); if (!el || !S) return;
    trackAnalytics('', '', 'secs:' + Math.round((Date.now() - S.t) / 1000), 'maker_stats');
    el.remove(); if (!S.modal) document.body.classList.remove('modal-open');
    document.removeEventListener('keydown', onKey);
    S = null;
    if (typeof layerDone === 'function') layerDone('stats');
  }
  function onKey(ev) { if (ev.key === 'Escape') close(); }

  window.openPlacementStats = function () {
    if (S || !(typeof isFounder === 'function' && isFounder())) return;
    if (!document.getElementById('psCss')) { var st = document.createElement('style'); st.id = 'psCss'; st.textContent = CSS; document.head.appendChild(st); }
    S = { last: (DATA.placements || []).reduce(function (m, p) { return p.date > m ? p.date : m; }, ''), t: Date.now(), modal: document.body.classList.contains('modal-open') };
    var el = document.createElement('div');
    el.id = 'psSheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'psTitle');
    el.innerHTML = '<div class="ps-bar"><button type="button" class="ps-back" aria-label="Back">' + BACK + '</button><h2 id="psTitle">Placement stats</h2><span class="ps-sub">' + (S.last ? 'Latest ' + nice(S.last) : '') + '</span></div><div class="ps-body">' + render() + '</div>';
    document.body.appendChild(el);
    document.body.classList.add('modal-open');
    el.querySelector('.ps-back').addEventListener('click', function () { history.back(); });
    el.addEventListener('toggle', function (ev) {
      var d = ev.target; if (d.open && d.getAttribute('data-co')) trackAnalytics('', '', 'company:' + d.getAttribute('data-co'), 'maker_stats');
    }, true);
    document.addEventListener('keydown', onKey);
    // Opens over the You sheet (closing returns there). A tap opened it, so a history entry holds:
    // Back (phone or arrow) closes the sheet.
    if (typeof openLayer === 'function') openLayer('stats', close);
    el.querySelector('.ps-back').focus({ preventScroll: true });
    trackAnalytics('', '', 'open', 'maker_stats');
  };
})();
