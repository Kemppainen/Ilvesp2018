/* Ilves P2018 – Pelit 2026–27: futsaljoukkueet (Länsi Futsal, live) + talven muut joukkueet (js/events.js) */
(function () {
  'use strict';

  /* Live-data Torneopal-widgetistä; data/futsal.json on varalla, jos haku epäonnistuu. */
  var FALLBACK_URL = 'data/futsal.json?v=' + Date.now();
  var P10 = 'P10 Futsal (2017) \u2013 L\u00e4nsi Futsal', P9 = 'P9 Futsal (2018) \u2013 L\u00e4nsi Futsal';
  var CONFIG = [
    {id: '35203235', key: 'AHFMT5XQ4G', name: 'Ilves P2018', div: 'P10', divTitle: P10, divIdx: 0, players: ['An-nur Aminu', 'Eeli Huotari', 'Emil Paloniemi', 'Gad Niyokwizerwa', 'Jamiel Akalazu', 'Lukas Bassina', 'Oiva Rossi', 'Viljami Hanski'], rests: [{'key': '8.11.2026', 'players': ['Lukas Bassina', 'Eeli Huotari']}, {'key': '21.11.2026', 'players': ['Emil Paloniemi']}, {'key': '7.2.2027', 'players': ['Jamiel Akalazu']}, {'key': '13.2.2027', 'players': ['Oiva Rossi']}, {'key': '21.3.2027', 'players': ['An-nur Aminu']}]},
    {id: '35231528', key: 'P84NSEVYPQ', name: 'Ilves P2018 Alfa', div: 'P10', divTitle: P10, divIdx: 0, players: ['Eeli Saunamäki', 'Elias Nieminen', 'Jasper Havia', 'Lakindu Gamlath', 'Mikael Leino', 'Oliver Mäkiranta', 'Veikko Aaltonen', 'Viljo Konttinen'], rests: [{'key': '8.11.2026', 'players': ['Elias Nieminen']}, {'key': '21.11.2026', 'players': ['Eeli Saunamäki']}, {'key': '7.2.2027', 'players': ['Jasper Havia']}, {'key': '13.2.2027', 'players': ['Lakindu Gamlath']}, {'key': '21.3.2027', 'players': ['Veikko Aaltonen']}]},
    {id: '35203236', key: 'D6QJHWX56G', name: 'Ilves', div: 'P9', divTitle: P9, divIdx: 1, players: ['Aaron Melander', 'Heikki Lähteenmäki', 'Leo Mayomi', 'Nooa Kemppainen', 'Otso Miranda', 'Rasmus Lähteenmäki', 'Thomas Saresvaara', 'Walter Capone'], rests: [{'key': '15.11.2026', 'players': ['Heikki Lähteenmäki']}, {'key': '12.12.2026', 'players': ['Leo Mayomi']}, {'key': '6.1.2027', 'players': ['Otso Miranda']}, {'key': '30.1.2027', 'players': ['Rasmus Lähteenmäki']}, {'key': '21.2.2027', 'players': ['Aaron Melander']}]},
    {id: '35203237', key: '66AFTD3BZC', name: 'Ilves Keltainen', div: 'P9', divTitle: P9, divIdx: 1, players: ['Eeli Hurske', 'Einari Orispää', 'Eino Innanen', 'Eliel Vaine', 'Joel Aro', 'Kasper-veli Räihä', 'Verneri Vatanen', 'Vilho Keisu'], rests: [{'key': '15.11.2026', 'players': ['Einari Orispää']}, {'key': '12.12.2026', 'players': ['Vilho Keisu']}, {'key': '9.1.2027', 'players': ['Verneri Vatanen']}, {'key': '31.1.2027', 'players': ['Eliel Vaine']}, {'key': '20.2.2027', 'players': ['Eino Innanen']}]},
    {id: '35203238', key: '7G68W9AQ5N', name: 'Ilves Keltavihre\u00e4', div: 'P9', divTitle: P9, divIdx: 1, players: ['Elias Mattila', 'Elmo Lovén', 'Hugo Ulmanen', 'Leevi Demin', 'Leevi Mäkinen', 'Lemmy Pitkänen', 'Pauli Ahonen', 'Santtu Sulonen'], rests: [{'key': '15.11.2026', 'players': ['Elias Mattila', 'Lemmy Pitkänen']}, {'key': '28.11.2026', 'players': ['Leevi Demin', 'Pauli Ahonen']}, {'key': '23.1.2027', 'players': ['Santtu Sulonen']}, {'key': '7.2.2027', 'players': ['Elmo Lovén', 'Hugo Ulmanen']}, {'key': '21.2.2027', 'players': ['Elias Mattila', 'Leevi Mäkinen']}]},
    {id: '35203239', key: '5VM23GMEX7', name: 'Ilves Vihre\u00e4', div: 'P9', divTitle: P9, divIdx: 1, players: ['Altti Lehtinen', 'Edvin Aalto', 'Elmeri Taskinen', 'Josef Al-Bayati', 'Justus Tiainen', 'Matts Dunder', 'Noel Lamminen', 'Patrick Kyllönen', 'Ruben Elomaa'], rests: [{'key': '7.11.2026', 'players': ['Elmeri Taskinen', 'Josef Al-Bayati']}, {'key': '12.12.2026', 'players': ['Matts Dunder', 'Noel Lamminen']}, {'key': '23.1.2027', 'players': ['Patrick Kyllönen', 'Ruben Elomaa']}, {'key': '30.1.2027', 'players': ['Altti Lehtinen', 'Edvin Aalto']}, {'key': '20.2.2027', 'players': ['Noel Lamminen', 'Justus Tiainen']}]},
    {id: '35231529', key: 'R8GAEV5TZ7', name: 'Ilves Vihre\u00e4keltainen', div: 'P9', divTitle: P9, divIdx: 1, players: ['Henrik Fischer', 'Julius Leppäkoski', 'Kevin Kytökorpi', 'Lukas Riponiemi', 'Mikke Laaksonen', 'Moses Toppi', 'Otso Jokilehto', 'Roger Wolanen', 'Thomas Tienvieri'], rests: [{'key': '7.11.2026', 'players': ['Henrik Fischer', 'Moses Toppi']}, {'key': '12.12.2026', 'players': ['Otso Jokilehto', 'Roger Wolanen']}, {'key': '16.1.2027', 'players': ['Thomas Tienvieri', 'Julius Leppäkoski']}, {'key': '23.1.2027', 'players': ['Kevin Kytökorpi', 'Lukas Riponiemi']}, {'key': '27.2.2027', 'players': ['Henrik Fischer', 'Mikke Laaksonen']}]},
    {id: '35231530', key: 'TDVDTSX3MN', name: 'Ilves Vihre\u00e4keltainen B', div: 'P9', divTitle: P9, divIdx: 1, players: ['Edvin Järvinen', 'Emil Kruus', 'Milo Hermans', 'Oliver Kauppinen', 'Onni Muranen', 'Tapio Oinas', 'Valo Saarimäki', 'Venni Tauriainen', 'Vilho Anttila'], rests: [{'key': '14.11.2026', 'players': ['Emil Kruus', 'Edvin Järvinen']}, {'key': '20.12.2026', 'players': ['Venni Tauriainen', 'Milo Hermans']}, {'key': '16.1.2027', 'players': ['Oliver Kauppinen', 'Tapio Oinas']}, {'key': '24.1.2027', 'players': ['Onni Muranen', 'Valo Saarimäki']}, {'key': '13.3.2027', 'players': ['Venni Tauriainen', 'Vilho Anttila']}]}
  ];

  var TAMPERE_VENUES = ['kauppi','pirkkahalli','vehmai','tesoma','tammela','hervanta','hakamets','kissanmaa','pyynikki','kaleva','linnainmaa','multisilta','peltolammi','nekala','kaukaj\u00e4rvi','lukonm\u00e4ki','rahola','ahvenisj\u00e4rvi','lamminrahka','hakkari','harjuniitty','suorama'];
  var MAP_QUERIES = {
    'pirkkahalli': 'Pirkkahalli+Tampere',
    'vehmaisten koulu': 'Vehmaisten+koulu+Tampere',
    'kauppi sports center': 'Kauppi+Sports+Center+Tampere'
  };
  var WEEKDAYS = ['su','ma','ti','ke','to','pe','la'];

  var TEAMS = [];

  function esc(s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function isOurTeam(n, teamName) { return !!n && !!teamName && n.trim().toLowerCase() === teamName.trim().toLowerCase(); }
  function tag(n, teamName) { return isOurTeam(n, teamName) ? '<span class="ilves">' + esc(n) + '</span>' : esc(n); }

  function isTampereVenue(v) {
    if (!v) { return true; }
    var low = v.toLowerCase();
    for (var i = 0; i < TAMPERE_VENUES.length; i++) { if (low.indexOf(TAMPERE_VENUES[i]) >= 0) { return true; } }
    return false;
  }
  function getGatherMinutes(v) { return 30; }
  function mapQuery(arena) {
    var low = (arena || '').toLowerCase();
    for (var k in MAP_QUERIES) { if (low.indexOf(k) >= 0) { return MAP_QUERIES[k]; } }
    return arena + ' Tampere';
  }

  function parseDate(d, t) {
    var p = d.split('.');
    var dt = new Date(parseInt(p[2], 10), parseInt(p[1], 10) - 1, parseInt(p[0], 10));
    if (t) { var tp = t.split(':'); dt.setHours(parseInt(tp[0], 10) || 0, parseInt(tp[1], 10) || 0); }
    return dt;
  }
  function weekday(d) { return WEEKDAYS[parseDate(d).getDay()]; }
  function shortDate(d) { var p = d.split('.'); return p[0] + '.' + p[1] + '.'; }
  function gatherTime(t, venue) {
    var tp = t.split(':'); var h = parseInt(tp[0], 10) || 0; var m = (parseInt(tp[1], 10) || 0) - getGatherMinutes(venue);
    while (m < 0) { m += 60; h--; }
    if (h < 0) { h = 0; m = 0; }
    return pad2(h) + ':' + pad2(m);
  }
  function openStart(range) {
    var parts = range.split('\u2013'); var end = parts[1].split('.'); var start = parts[0].split('.');
    var y = parseInt(end[2], 10); if (parseInt(start[1], 10) > parseInt(end[1], 10)) { y--; }
    return new Date(y, parseInt(start[1], 10) - 1, parseInt(start[0], 10));
  }

  /* Ryhmittely: pelipäivät ja avoimet aikaikkunat aikajärjestyksessä */
  function groupMatches(matches) {
    var groups = [], map = {};
    for (var i = 0; i < matches.length; i++) {
      var mx = matches[i]; var key = mx.open ? 'open:' + mx.open : mx.d;
      if (!map[key]) {
        map[key] = {key: key, open: mx.open || null, d: mx.d || null, sort: mx.open ? openStart(mx.open) : parseDate(mx.d), matches: []};
        groups.push(map[key]);
      }
      map[key].matches.push(mx);
    }
    groups.sort(function (a, b) { return a.sort - b.sort; });
    return groups;
  }

  /* ── ICS ── */
  function toICS(dt) { return dt.getFullYear() + pad2(dt.getMonth() + 1) + pad2(dt.getDate()) + 'T' + pad2(dt.getHours()) + pad2(dt.getMinutes()) + '00'; }
  function icsEsc(s) { return (s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }

  function generateICS(teamIdx) {
    var team = TEAMS[teamIdx]; var groups = groupMatches(team.matches);
    var lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//IlvesP2018//Futsal//FI','CALSCALE:GREGORIAN','X-WR-CALNAME:' + icsEsc(team.name + ' futsal')];
    var today = new Date(); today.setHours(0, 0, 0, 0);
    for (var gi = 0; gi < groups.length; gi++) {
      var g = groups[gi]; if (g.open) { continue; }
      var first = parseDate(g.d, g.matches[0].t); var last = parseDate(g.d, g.matches[g.matches.length - 1].t);
      if (first < today) { continue; }
      var venue = g.matches[0].arena;
      var start = new Date(first.getTime() - getGatherMinutes(venue) * 60000);
      var end = new Date(last.getTime() + 45 * 60000);
      var desc = ['Kokoontuminen klo ' + gatherTime(g.matches[0].t, venue), ''];
      var rn = restFor(team, g, gi); if (rn.length) { desc.push('Huilaa: ' + rn.join(', '), ''); }
      for (var k = 0; k < g.matches.length; k++) { var m = g.matches[k]; desc.push(m.t + '  ' + m.h + ' - ' + m.a + (m.field ? '  (' + m.field + ')' : '')); }
      lines.push('BEGIN:VEVENT','DTSTART:' + toICS(start),'DTEND:' + toICS(end),'SUMMARY:' + icsEsc('Futsal ' + team.name),'LOCATION:' + icsEsc(venue + ', Tampere'),'DESCRIPTION:' + icsEsc(desc.join('\n')),'UID:ilves-p2018-futsal-' + team.id + '-' + g.d.replace(/\./g, '') + '@ottelukalenteri','END:VEVENT');
    }
    lines.push('END:VCALENDAR');
    var blob = new Blob([lines.join('\r\n')], {type: 'text/calendar;charset=utf-8'});
    var url = URL.createObjectURL(blob); var a = document.createElement('a');
    a.href = url; a.download = team.name.replace(/[\/\\ ]+/g, '-') + '-futsal.ics';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
  }

  /* ── PDF ── */
  window.generatePDF = function () {
    if (!TEAMS.length) { return; }
    var doc = new window.jspdf.jsPDF({orientation: 'portrait', unit: 'mm', format: 'a4'});
    var pw = 210, ph = 297, ml = 14, cw = pw - 28;
    var GREEN = [10,92,47], YELLOW = [245,176,0], DARK = [30,30,30], MUTED = [100,100,100], LIGHT = [255,252,240];
    function color(c) { doc.setTextColor(c[0], c[1], c[2]); }
    for (var ti = 0; ti < TEAMS.length; ti++) {
      if (ti > 0) { doc.addPage(); }
      var team = TEAMS[ti]; var groups = groupMatches(team.matches);
      doc.setFillColor(YELLOW[0], YELLOW[1], YELLOW[2]); doc.rect(0, 0, pw, 28, 'F');
      doc.setFillColor(GREEN[0], GREEN[1], GREEN[2]); doc.rect(0, 28, pw, 2, 'F');
      doc.setFont('helvetica', 'bold'); doc.setFontSize(16); color(DARK); doc.text(team.name, ml, 13);
      doc.setFontSize(10); color(GREEN); doc.text(team.divTitle, ml, 20);
      doc.setFontSize(9); color(MUTED); doc.text('Futsal 2026\u201327', pw - ml, 13, {align: 'right'}); doc.text(team.matches.length + ' ottelua', pw - ml, 20, {align: 'right'});
      var y = 34;
      if (team.players && team.players.length) {
        doc.setFont('helvetica', 'bold'); doc.setFontSize(8); color(GREEN); doc.text('Pelaajat:', ml, y);
        doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); color(DARK);
        var pl = doc.splitTextToSize(team.players.join(', '), cw - 18); doc.text(pl, ml + 18, y); y += pl.length * 3.5 + 4;
      } else { y += 2; }
      doc.setFillColor(GREEN[0], GREEN[1], GREEN[2]); doc.rect(ml, y, cw, 7, 'F');
      doc.setFont('helvetica', 'bold'); doc.setFontSize(7.5); doc.setTextColor(255, 255, 255);
      doc.text('PVM', ml + 2, y + 5); doc.text('KOKOONT.', ml + 32, y + 5); doc.text('KELLO', ml + 52, y + 5); doc.text('KOTI', ml + 68, y + 5); doc.text('VIERAS', ml + 112, y + 5); doc.text('PAIKKA', ml + 150, y + 5);
      y += 9;
      var rowH = 6.2, alt = false;
      for (var gi = 0; gi < groups.length; gi++) {
        var g = groups[gi];
        for (var k = 0; k < g.matches.length; k++) {
          var mx = g.matches[k];
          if (alt) { doc.setFillColor(LIGHT[0], LIGHT[1], LIGHT[2]); doc.rect(ml, y, cw, rowH, 'F'); }
          if (k === 0) {
            doc.setFont('helvetica', 'bold'); doc.setFontSize(7.5); color(DARK);
            doc.text(g.open ? 'Avoin ' + g.open : weekday(g.d) + ' ' + shortDate(g.d), ml + 2, y + 4.2);
            if (!g.open) { doc.setFontSize(7); color(GREEN); doc.text(gatherTime(mx.t, mx.arena), ml + 32, y + 4.2); }
          }
          doc.setFont('helvetica', 'bold'); doc.setFontSize(7.5); color(GREEN); doc.text(mx.t || '\u2013', ml + 52, y + 4.2);
          var hH = isOurTeam(mx.h, team.name), aH = isOurTeam(mx.a, team.name);
          doc.setFont('helvetica', hH ? 'bold' : 'normal'); color(hH ? DARK : MUTED); doc.text(mx.h, ml + 68, y + 4.2);
          doc.setFont('helvetica', aH ? 'bold' : 'normal'); color(aH ? DARK : MUTED); doc.text(mx.a, ml + 112, y + 4.2);
          doc.setFont('helvetica', 'normal'); doc.setFontSize(6.5); color(MUTED); doc.text(mx.arena ? mx.arena + (mx.field ? ' ' + mx.field : '') : 'ei viel\u00e4 sovittu', ml + 150, y + 4.2);
          y += rowH; alt = !alt;
        }
        var rn = restFor(team, g, gi);
        if (rn.length) { doc.setFont('helvetica', 'italic'); doc.setFontSize(6.5); color(MUTED); doc.text('Huilaa: ' + rn.join(', '), ml + 2, y + 3.5); y += rowH - 1; }
        if (gi < groups.length - 1) { doc.setDrawColor(230, 220, 190); doc.line(ml, y, ml + cw, y); y += 2; }
      }
      doc.setDrawColor(GREEN[0], GREEN[1], GREEN[2]); doc.line(ml, ph - 12, ml + cw, ph - 12);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(7); color(MUTED);
      doc.text('tulospalvelu.palloliitto.fi', ml, ph - 8); doc.text('Ilves P2018 \u00b7 Futsal 2026\u201327', pw - ml, ph - 8, {align: 'right'});
    }
    doc.save('Ilves-P2018-Futsal-2026-27.pdf');
  };

  function restMatches(key, g) {
    if (key === (g.open || g.d)) { return true; }
    /* avoimelle kierrokselle annettu huili pätee myös, kun päivä on vahvistunut sen aikaikkunaan */
    if (!g.open && key.indexOf('\u2013') >= 0) { var d = parseDate(g.d); return d >= openStart(key) && d <= openEnd(key); }
    return false;
  }
  function openEnd(range) { var e = range.split('\u2013')[1].split('.'); return new Date(parseInt(e[2], 10), parseInt(e[1], 10) - 1, parseInt(e[0], 10)); }
  function restFor(team, g, gi) {
    var rs = team.rests || [];
    for (var i = 0; i < rs.length; i++) { if (rs[i].key === (g.open || g.d)) { return rs[i].players; } }
    /* päivä muuttunut: huilit on listattu tapahtumajärjestyksessä, käytetään järjestysnumeroa */
    if (typeof gi === 'number' && rs[gi]) { return rs[gi].players; }
    return [];
  }

  /* ── RENDERING ── */
  function renderTeamCard(team, teamIdx) {
    var groups = groupMatches(team.matches);
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var upcoming = 0;
    for (var u = 0; u < groups.length; u++) { if (!groups[u].open && groups[u].sort >= today) { upcoming++; } }

    var html = '<div class="team-card"><div class="team-header">';
    html += '<div class="team-name">' + esc(team.name) + '</div>';
    html += '<div class="team-meta">' + esc(team.div) + '</div>';
    html += '<div class="match-count">' + team.matches.length + ' ottelua</div>';
    html += '<div class="accordion-arrow">\u25BE</div></div>';
    html += '<div class="round-group collapsed">';

    html += '<div class="players-section"><div class="players-header"><span class="players-icon">\u26BD</span><span class="players-title">Pelaajat (' + team.players.length + ')</span><span class="players-arrow">\u25BE</span></div><div class="players-content">';
    if (team.players.length) { html += '<div class="players-list">'; for (var p = 0; p < team.players.length; p++) { html += '<span class="player-name">' + esc(team.players[p]) + '</span>'; } html += '</div>'; }
    else { html += '<div class="players-empty">Pelaajatietoja ei ole viel\u00e4 lis\u00e4tty.</div>'; }
    html += '</div></div>';

    for (var gi = 0; gi < groups.length; gi++) {
      var g = groups[gi];
      html += '<div class="date-group' + (g.open ? ' open-window' : '') + '"><div class="date-venue-row">';
      if (g.open) {
        html += '<div class="date-badge open-badge">Avoin \u00a0' + esc(g.open) + '</div></div>';
        html += '<div class="open-note">P\u00e4iv\u00e4 ja paikka sovitaan kotijoukkueen kanssa</div>';
      } else {
        var arena = g.matches[0].arena;
        html += '<div class="date-badge">' + weekday(g.d) + ' \u00a0' + esc(shortDate(g.d)) + '</div>';
        html += '<a class="venue-tag" href="https://www.google.com/maps/search/' + encodeURIComponent(mapQuery(arena)) + '" target="_blank" rel="noopener"><span class="pin">\uD83D\uDCCD</span> ' + esc(arena) + '</a></div>';
        html += '<div class="gather-time">\uD83D\uDCE2 Kokoontuminen klo ' + gatherTime(g.matches[0].t, arena) + '</div>';
      }
      var restNames = restFor(team, g, gi);
      if (restNames.length) { html += '<div class="rest-note">\uD83D\uDECB Huilaa: ' + esc(restNames.join(', ')) + '</div>'; }
      html += '<div class="match-list">';
      for (var k = 0; k < g.matches.length; k++) {
        var mx = g.matches[k]; var hi = isOurTeam(mx.h, team.name);
        html += '<div class="match-row ' + (hi ? 'home-match' : 'away-match') + '">';
        html += '<div class="match-row-top"><span class="col-time">' + esc(mx.t || '\u2013') + '</span>' + (mx.field ? '<span class="field-detail">' + esc(mx.field) + '</span>' : '') + '</div>';
        html += '<div class="match-row-bottom"><span class="col-home">' + tag(mx.h, team.name) + '</span><span class="col-vs">\u2014</span><span class="col-away">' + tag(mx.a, team.name) + '</span><span class="col-score' + (hasScore(mx.s) ? ' played' : '') + '">' + (hasScore(mx.s) ? esc(mx.s) : '\u2014') + '</span></div>';
        html += '</div>';
      }
      html += '</div></div>';
    }

    if (upcoming > 0) {
      html += '<div class="cal-export-wrap"><button class="cal-export-btn" data-team-idx="' + teamIdx + '">';
      html += '<svg class="cal-icon" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="4" width="16" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M2 8h16" stroke="currentColor" stroke-width="1.5"/><path d="M6 2v4M14 2v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
      html += '<span class="cal-text">Vie ' + upcoming + (upcoming === 1 ? ' pelitapahtuma' : ' pelitapahtumaa') + ' kalenteriin</span></button></div>';
    }
    html += '</div></div>';
    return html;
  }

  function renderAll(data) {
    TEAMS = data.teams;
    var el = document.getElementById('content'); var html = filtersHtml(); var lastDiv = -1;
    for (var i = 0; i < TEAMS.length; i++) {
      var team = TEAMS[i];
      if (team.divIdx !== lastDiv) {
        html += '<div class="division-header" data-type="Futsal"><div class="division-pill">' + esc(team.div) + '</div><div class="division-title">' + esc(team.divTitle) + '</div></div>';
        lastDiv = team.divIdx;
      }
      html += renderTeamCard(team, i).replace('<div class="team-card">', '<div class="team-card" data-type="Futsal">');
    }
    html += renderOtherTeams();
    el.innerHTML = html;

    el.addEventListener('click', function (e) {
      if (e.target.closest('a')) { return; }
      var chip = e.target.closest('.chip');
      if (chip) { applyFilter(el, chip); return; }
      var calBtn = e.target.closest('.cal-export-btn');
      if (calBtn) { e.stopPropagation(); generateICS(parseInt(calBtn.getAttribute('data-team-idx'), 10)); return; }
      var pl = e.target.closest('.players-header');
      if (pl) { e.stopPropagation(); var s = pl.closest('.players-section'); if (s) { s.classList.toggle('open'); } return; }
      var header = e.target.closest('.team-header');
      if (header) { var card = header.closest('.team-card'); if (card) { card.classList.toggle('open'); } return; }
      var row = e.target.closest('.match-row');
      if (row && window.innerWidth <= 650) { row.classList.toggle('expanded'); }
    });

    if (window.renderPlayerSearch) { window.renderPlayerSearch({teams: TEAMS}); }

    var upd = document.getElementById('updated-date'); if (upd) { upd.textContent = data.updated || '\u2013'; }
    var pdfBtn = document.getElementById('pdf-btn'); if (pdfBtn) { pdfBtn.style.display = 'inline-block'; }
  }


  /* ── LAJIT ── */
  var CAL_TYPES = ['Futsal', 'Miniliiga', 'Talviliiga', 'Talvisarja', '3v3', 'Harjoitusottelut', 'Turnaus', 'Muu'];
  function evType(name) { for (var i = 1; i < CAL_TYPES.length; i++) { if (name.toLowerCase().indexOf(CAL_TYPES[i].toLowerCase()) >= 0) { return CAL_TYPES[i]; } } return 'Muu'; }
  function playersHtml(list) {
    if (!list.length) { return '<div class="players-empty">Pelaajat nimetään myöhemmin.</div>'; }
    var s = list.slice().sort(function (x, y) { return x.localeCompare(y, 'fi'); }); var h = '<div class="players-list">';
    for (var i = 0; i < s.length; i++) { h += '<span class="player-name">' + esc(s[i]) + '</span>'; }
    return h + '</div>';
  }
  /* ── SUODATTIMET (yhteiset molemmille välilehdille) ── */
  function filtersHtml() {
    var h = '<div class="cal-filters"><button type="button" class="chip active" data-filter="">Kaikki</button>';
    var used = {Futsal: 1}; (window.TALVI_EVENTS || []).forEach(function (ev) { used[evType(ev.name)] = 1; });
    for (var c = 0; c < CAL_TYPES.length; c++) { if (used[CAL_TYPES[c]]) { h += '<button type="button" class="chip" data-filter="' + CAL_TYPES[c] + '">' + CAL_TYPES[c] + '</button>'; } }
    return h + '</div>';
  }
  function applyFilter(el, chip) {
    var f = chip.getAttribute('data-filter');
    var chips = el.querySelectorAll('.chip'); for (var a = 0; a < chips.length; a++) { chips[a].classList.toggle('active', chips[a] === chip); }
    var cards = el.querySelectorAll('[data-type]'); for (var b = 0; b < cards.length; b++) { cards[b].classList.toggle('hidden', !!f && cards[b].getAttribute('data-type') !== f); }
    var ds = el.querySelectorAll('[data-types]'); for (var x = 0; x < ds.length; x++) { ds[x].classList.toggle('hidden', !!f && (' ' + ds[x].getAttribute('data-types') + ' ').indexOf(' ' + f + ' ') < 0); }
  }

  /* ── MUUT JOUKKUEET (Miniliiga, Talviliiga, Talvisarja, 3v3) futsalkorttien muodossa ── */
  function venueQuery(v) { if (/vapari/i.test(v)) { return 'Pikku-Vaparihalli, Aittom\u00e4entie 9, Lemp\u00e4\u00e4l\u00e4'; } return /tammela|kauppi|pirkkahalli/i.test(v) && v.indexOf(',') < 0 ? v + ' Tampere' : v; }
  /* Muiden pelien kokoontuminen: 30 min Tampereen seudulla, 45 min muualla */
  function otherGatherMinutes(v) { return /vapari|tammela|kauppi|pirkkahalli|hervanta|tesoma|kaleva|tampere|ylöjärv|kangasala|lempäälä|nokia|pirkkala/i.test(v || '') || !v ? 30 : 45; }
  function minusMinutes(h, m, d) { var x = h * 60 + m - d; if (x < 0) { x = 0; } return pad2(Math.floor(x / 60)) + ':' + pad2(x % 60); }
  /* info -> ottelurivit: "11.00 TPS A (k2) · 11.25 KäPa A (k3)" tai "Lohko B: TamU, ViiPV · 3v3 + 4v4" */
  function parseInfo(info) {
    var out = {rows: [], notes: [], timed: false}; if (!info) { return out; }
    var parts = info.split(/\s+·\s+/);
    for (var i = 0; i < parts.length; i++) {
      var hm = /^(\d{1,2})[.:](\d{2})\s+(.+?)\s+\u2013\s+(.+?)(?:\s+\(([^)]+)\))?$/.exec(parts[i]);
      if (hm) { var hf = hm[5] || ''; var hk = /^k(\d+)$/i.exec(hf); out.rows.push({t: pad2(+hm[1]) + ':' + hm[2], h: hm[3], a: hm[4], field: hk ? 'Kentt\u00e4 ' + hk[1] : hf}); out.timed = true; continue; }
      var m = /^(\d{1,2})[.:](\d{2})\s+(.+?)(?:\s+\(([^)]+)\))?$/.exec(parts[i]);
      if (m) { var f = m[4] || ''; var km = /^k(\d+)$/i.exec(f); out.rows.push({t: pad2(+m[1]) + ':' + m[2], opp: m[3], field: km ? 'Kenttä ' + km[1] : f}); out.timed = true; continue; }
      var l = /^(Lohko\s+\S+):\s*(.+)$/.exec(parts[i]);
      if (l) { out.notes.push(l[1]); l[2].split(/\s*,\s*/).forEach(function (o) { out.rows.push({t: '', opp: o, field: ''}); }); continue; }
      out.notes.push(parts[i]);
    }
    return out;
  }
  function renderOtherTeams() {
    var evs = window.TALVI_EVENTS || []; var html = '';
    var today = new Date(); today.setHours(0, 0, 0, 0);
    for (var c = 1; c < CAL_TYPES.length; c++) {
      var type = CAL_TYPES[c]; var order = [], map = {};
      for (var i = 0; i < evs.length; i++) {
        if (evType(evs[i].name) !== type) { continue; }
        for (var j = 0; j < evs[i].teams.length; j++) {
          var t = evs[i].teams[j];
          if (!map[t.name]) { map[t.name] = []; order.push(t.name); }
          map[t.name].push({ev: evs[i], t: t});
        }
      }
      if (!order.length) { continue; }
      html += '<div class="division-header" data-type="' + type + '"><div class="division-pill">' + esc(type) + '</div><div class="division-title">' + esc(type) + ' 2026–27</div></div>';
      for (var n = 0; n < order.length; n++) {
        var list = map[order[n]];
        html += '<div class="team-card" data-type="' + type + '"><div class="team-header"><div class="team-name">' + esc(order[n]) + '</div><div class="team-meta">' + esc(type) + '</div><div class="match-count">' + list.length + (list.length === 1 ? ' tapahtuma' : ' tapahtumaa') + '</div><div class="accordion-arrow">▾</div></div><div class="round-group collapsed">';
        for (var k = 0; k < list.length; k++) {
          var ev = list[k].ev, tm = list[k].t;
          var label = ev.date.replace(/\s*klo.*$/, '').replace(/\.\d{4}/, '.');
          var klo = tm.time || (/klo\s*[\d.:–-]+/.exec(ev.date) || [''])[0];
          var parsed = parseInfo(tm.info);
          var st = /(\d{1,2})(?:[.:](\d{2}))?/.exec(klo.replace('klo', ''));
          html += '<div class="players-section"><div class="players-header"><span class="players-icon">\u26BD</span><span class="players-title">Pelaajat' + (list.length > 1 ? ' ' + esc(label) : '') + ' (' + (tm.players.length || 'avoin') + ')</span><span class="players-arrow">\u25BE</span></div><div class="players-content">' + playersHtml(tm.players) + '</div></div>';
          html += '<div class="date-group"><div class="date-venue-row"><div class="date-badge">' + esc(label) + '</div>';
          if (ev.venue) { html += '<a class="venue-tag" href="https://www.google.com/maps/search/' + encodeURIComponent(venueQuery(ev.venue)) + '" target="_blank" rel="noopener"><span class="pin">📍</span> ' + esc(ev.venue) + '</a>'; }
          html += '</div>';
          if (ev.gather || st) { html += '<div class="gather-time">📢 Kokoontuminen klo ' + (ev.gather ? esc(ev.gather.replace('.', ':')) : minusMinutes(+st[1], +(st[2] || 0), otherGatherMinutes(ev.venue))) + '</div>'; }
          var note = []; if (ev.name !== type) { note.push(ev.name); } if (klo && !parsed.timed) { note.push(klo); } else if (!klo) { note.push('kellonaika tarkentuu'); }
          note = note.concat(parsed.notes);
          if (note.length) { html += '<div class="rest-note">\u2139\uFE0F ' + esc(note.join(' · ')) + '</div>'; }
          if (parsed.rows.length) {
            html += '<div class="match-list">';
            for (var r = 0; r < parsed.rows.length; r++) {
              var row = parsed.rows[r];
              var us = tm.us || order[n]; var hasHA = !!row.h; html += '<div class="match-row ' + ((hasHA ? row.h !== us : r % 2) ? 'away-match' : 'home-match') + '"><div class="match-row-top"><span class="col-time">' + esc(row.t || '–') + '</span>' + (row.field ? '<span class="field-detail">' + esc(row.field) + '</span>' : '') + '</div>';
              if (hasHA) { html += '<div class="match-row-bottom"><span class="col-home">' + tag(row.h, us) + '</span><span class="col-vs">\u2014</span><span class="col-away">' + tag(row.a, us) + '</span><span class="col-score">\u2014</span></div></div>'; }
              else { html += '<div class="match-row-bottom"><span class="col-home"><span class="ilves">' + esc(order[n]) + '</span></span><span class="col-vs">—</span><span class="col-away">' + esc(row.opp) + '</span><span class="col-score">—</span></div></div>'; }
            }
            html += '</div>';
          }
          html += '</div>';
        }
        html += '</div></div>';
      }
    }
    return html;
  }

  /* \u2500\u2500 WIDGET \u2500\u2500 */
  function hasScore(sc) { return !!sc && /\d+\s*[\u2013-]\s*\d+/.test(sc); }
  function seasonYear(month) { return month >= 8 ? 2026 : 2027; }

  /* "2.-29.11." / "4.-24.1.2027" / "30.11.-20.12." -> "2.11.\u201329.11.2026" */
  function normRange(txt) {
    var p = txt.replace(/\s/g, '').split('-');
    var b = p[1].split('.').filter(function (x) { return x !== ''; });
    var a = p[0].split('.').filter(function (x) { return x !== ''; });
    var bm = parseInt(b[1], 10); var by = b[2] ? parseInt(b[2], 10) : seasonYear(bm);
    if (by < 100) { by += 2000; }
    var am = a[1] ? parseInt(a[1], 10) : bm;
    return parseInt(a[0], 10) + '.' + am + '.\u2013' + parseInt(b[0], 10) + '.' + bm + '.' + by;
  }
  function normDate(txt) {
    var p = txt.replace(/^(ma|ti|ke|to|pe|la|su)\s+/i, '').split('.').filter(function (x) { return x !== ''; });
    var m = parseInt(p[1], 10); var y = p[2] ? parseInt(p[2], 10) : seasonYear(m);
    if (y < 100) { y += 2000; }
    return parseInt(p[0], 10) + '.' + m + '.' + y;
  }
  function splitVenue(v) {
    var m = v.match(/^(.+?)\s+(Futsal\s+.+)$/i);
    if (m) { return {arena: m[1].replace(/,.*$/, ''), field: m[2]}; }
    m = v.match(/^(.+?)\s+(\d+)$/);
    if (m) { return {arena: m[1], field: 'Kentt\u00e4 ' + m[2]}; }
    return {arena: v.replace(/,.*$/, ''), field: ''};
  }

  function fetchWidget(team) {
    var url = 'https://spl.torneopal.fi/torneopal/ajax/[torneopal:team_schedule:team=' + team.id + String.fromCharCode(38) + 'key=' + team.key + ']';
    return fetch(url, {cache: 'no-store'})
      .then(function (r) { return r.text(); })
      .then(function (txt) {
        var m = txt.match(/innerHTML\s*=\s*"([\s\S]*?)";/);
        if (!m) { throw new Error('no widget'); }
        var tmp = document.createElement('div');
        tmp.innerHTML = m[1].replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\\\/g, '\\');
        var rows = tmp.querySelectorAll('tr'); var out = [];
        for (var i = 0; i < rows.length; i++) {
          var c = rows[i].querySelectorAll('td'); if (c.length < 6) { continue; }
          var get = function (n) { return ((c[n] || {}).textContent || '').trim(); };
          var d = get(1), t = get(2), v = get(3), h = get(4), a = get(5), sc = get(6);
          if (!h && !a) { continue; }
          if (/canceled/.test(rows[i].className)) { continue; }
          if (d.indexOf('-') >= 0 || !/\d/.test(t)) {
            out.push({open: d.indexOf('-') >= 0 ? normRange(d) : normDate(d) + '\u2013' + normDate(d), h: h, a: a, s: sc});
          } else {
            var sv = splitVenue(v);
            out.push({d: normDate(d), t: t, arena: sv.arena, field: sv.field, h: h, a: a, s: sc});
          }
        }
        if (!out.length) { throw new Error('empty'); }
        return out;
      });
  }

  function load() {
    var fallback = null;
    function getFallback() {
      if (!fallback) { fallback = fetch(FALLBACK_URL, {cache: 'no-store'}).then(function (r) { return r.json(); }).catch(function () { return {teams: []}; }); }
      return fallback;
    }
    var jobs = CONFIG.map(function (team) {
      return fetchWidget(team).catch(function () {
        return getFallback().then(function (fb) {
          for (var i = 0; i < fb.teams.length; i++) { if (fb.teams[i].id === team.id) { return fb.teams[i].matches; } }
          return [];
        });
      }).then(function (matches) {
        return {id: team.id, name: team.name, div: team.div, divTitle: team.divTitle, divIdx: team.divIdx, players: team.players, rests: team.rests || [], matches: matches};
      });
    });
    Promise.all(jobs)
      .then(function (teams) {
        document.getElementById('loading').classList.add('hidden');
        var now = new Date();
        renderAll({teams: teams, updated: now.getDate() + '.' + (now.getMonth() + 1) + '.' + now.getFullYear()});
      })
      .catch(function () { document.getElementById('loading').innerHTML = '<div style="color:#F5B000">\u26A0\uFE0F Ottelutietoja ei voitu ladata.</div>'; });
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', load); } else { load(); }
})();
