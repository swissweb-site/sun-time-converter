(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var ANIMALS = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
  var regions = new Intl.DisplayNames(['en'], { type: 'region' });
  var plain = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };

  var cities = SUN_CITIES.rows.split('\n').map(function (row) {
    var p = row.split('|');
    return { name: p[0], country: regions.of(p[1]), lat: +p[2], lon: +p[3], zone: SUN_CITIES.zones[+p[4]], find: plain(p[0]) };
  });
  var city = cities.filter(function (c) { return c.name === 'Singapore'; })[0];
  var useMap = false;
  var last = null;

  // ---------- small formatters ----------
  var two = function (n) { return (n < 10 ? '0' : '') + n; };
  var hm = function (ms) { var d = new Date(ms); return two(d.getUTCHours()) + ':' + two(d.getUTCMinutes()); };
  var hourOf = function (ms) { var d = new Date(ms); return d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600; };
  function signed(minutes) {
    var s = Math.round(Math.abs(minutes) * 60);
    var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
    var text = [h && h + ' h', m && m + ' min', (sec || !(h || m)) && sec + ' s'].filter(Boolean).join(' ');
    return (s === 0 ? '' : minutes < 0 ? '−' : '+') + text;
  }
  function utcLabel(minutes) {
    var s = Math.round(Math.abs(minutes) * 60);
    return 'UTC' + (minutes < 0 ? '−' : '+') + Math.floor(s / 3600) + (s % 3600 ? ':' + two(Math.floor(s % 3600 / 60)) : '') + (s % 60 ? ':' + two(s % 60) : '');
  }
  function degrees(lon) { return +Math.abs(lon).toFixed(2) + '° ' + (lon < 0 ? 'west' : 'east'); }
  var doubleHour = function (h) { return Math.floor(((h + 1) % 24) / 2); };

  // ---------- city search ----------
  var input = $('city'), list = $('cityList'), shown = [], active = -1;
  function label(c) { return c.name === c.country ? c.name : c.name + ', ' + c.country; }
  function search(q) {
    q = plain(q.split(',')[0].trim());
    if (!q) return [];
    var starts = [], has = [];
    for (var i = 0; i < cities.length; i++) {
      var at = cities[i].find.indexOf(q);
      if (at === 0) starts.push(cities[i]); else if (at > 0 && /[\s'-]/.test(cities[i].find[at - 1])) has.push(cities[i]);
    }
    return starts.concat(has).slice(0, 8);
  }
  function closeList() { list.hidden = true; active = -1; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); }
  function mark(i) {
    active = i;
    Array.prototype.forEach.call(list.children, function (li, n) { li.setAttribute('aria-selected', n === i ? 'true' : 'false'); });
    if (i >= 0) input.setAttribute('aria-activedescendant', 'city' + i);
  }
  function choose(c) { city = c; input.value = label(c); closeList(); update(); }
  input.addEventListener('focus', function () { input.select(); });
  input.addEventListener('input', function () {
    shown = search(input.value);
    list.textContent = '';
    shown.forEach(function (c, i) {
      var li = document.createElement('li'), s = document.createElement('span');
      li.id = 'city' + i; li.setAttribute('role', 'option');
      li.append(c.name + ' '); s.textContent = c.name === c.country ? '' : c.country; li.append(s);
      li.addEventListener('mousedown', function (e) { e.preventDefault(); choose(c); });
      list.append(li);
    });
    list.hidden = !shown.length;
    input.setAttribute('aria-expanded', String(!!shown.length));
    mark(shown.length ? 0 : -1);
    $('error').textContent = input.value.trim() && !shown.length ? 'No city found. Try a bigger city nearby, or use map coordinates.' : '';
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); if (!list.hidden && active >= 0) choose(shown[active]); }
    if (list.hidden) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mark((active + (e.key === 'ArrowDown' ? 1 : shown.length - 1)) % shown.length); }
    if (e.key === 'Escape') { closeList(); input.value = label(city); }
  });
  input.addEventListener('blur', function () { closeList(); input.value = label(city); $('error').textContent = ''; update(); });

  // ---------- map coordinates ----------
  var zones = Intl.supportedValuesOf ? Intl.supportedValuesOf('timeZone') : SUN_CITIES.zones;
  $('modeButton').addEventListener('click', function () {
    useMap = !useMap;
    $('cityField').hidden = useMap;
    $('placeField').hidden = $('zoneField').hidden = !useMap;
    this.textContent = useMap ? 'Choose a city' : 'Use map coordinates';
    this.nextSibling.textContent = useMap ? ' from the list instead.' : ' if your town is not in the list.';
    if (useMap) {
      if (!$('zone').options.length) {
        if (zones.indexOf(city.zone) < 0) zones = zones.concat(city.zone).sort();
        zones.forEach(function (z) { $('zone').add(new Option(z.replace(/_/g, ' '), z)); });
      }
      $('coords').value = city.lat.toFixed(2) + ', ' + city.lon.toFixed(2);
      $('zone').value = city.zone;
      $('coords').focus();
    }
    update();
  });
  function place() {
    if (!useMap) return { name: 'in ' + city.name, lat: city.lat, lon: city.lon, zone: city.zone };
    var m = $('coords').value.trim().match(/^(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)$/);
    if (!m || Math.abs(m[1]) > 90 || Math.abs(m[2]) > 180) return null;
    return { name: 'at this place', lat: +m[1], lon: +m[2], zone: $('zone').value };
  }

  // ---------- result ----------
  function update() {
    var d = $('date').value.split('-').map(Number), t = $('time').value.split(':').map(Number), p = place();
    var problem = d.length < 3 || d[0] < 1900 || d[0] > 2100 ? 'Enter a date between 1900 and 2100.'
      : t.length < 2 ? 'Enter a clock time, for example 09:20.'
      : !p ? 'Enter latitude and longitude like this: 46.20, 6.15. Use a minus sign for south and west.' : '';
    $('error').textContent = problem;
    if (problem) return;
    var r = SunTime.convert({
      year: d[0], month: d[1], day: d[2], hour: t[0], minute: t[1],
      timeZone: p.zone, longitude: p.lon,
      secondTime: document.querySelector('[name=which]:checked').value === 'second'
    });
    $('twice').hidden = r.status !== 'twice';
    last = { r: r, p: p };
    say(r, p); draw(r, p); addUp(r, p);
  }

  function say(r, p) {
    var day = r.dayShift < 0 ? ' the day before' : r.dayShift > 0 ? ' the next day' : '';
    var s = $('sentence');
    s.textContent = '';
    var clock = document.createElement('span'), sun = document.createElement('span');
    clock.textContent = hm(r.clockMs); sun.textContent = hm(r.sunMs);
    s.append('When the clock ' + p.name + ' said ', clock, ', the sun said ', sun, day + '.');

    var a = doubleHour(hourOf(r.clockMs)), b = doubleHour(hourOf(r.sunMs)), h = hourOf(r.sunMs);
    var edge = (h + 1) % 2 * 60, near = Math.min(edge, 120 - edge);
    var text = a === b ? 'Both times are in the ' + ANIMALS[b] + ' hour of the Chinese day.'
      : 'By the clock this is the ' + ANIMALS[a] + ' hour of the Chinese day. By the sun it is the ' + ANIMALS[b] + ' hour.';
    if (near < 5) text += ' The ' + ANIMALS[edge < 60 ? (b + 11) % 12 : (b + 1) % 12] + ' hour is less than ' + Math.max(1, Math.ceil(near)) + ' min away, so check that your clock time is exact.';
    $('hours').textContent = text;
  }

  function addUp(r, p) {
    var body = $('sum').tBodies[0]; body.textContent = '';
    function row(name, detail, value, end) {
      var tr = body.insertRow(), th = document.createElement('th'), td = document.createElement('td');
      th.scope = 'row'; th.append(name);
      if (detail) { var s = document.createElement('small'); s.textContent = detail; th.append(s); }
      td.textContent = value; tr.append(th, td); if (end) tr.className = 'end';
    }
    var summer = r.summer || 0, line = (r.offset - summer) / 4;
    row('Clock time', utcLabel(r.offset) + (r.summer === null || r.summer ? ', with summer time' : ''), hm(r.clockMs));
    if (summer) row('Summer time', 'The clock was moved forward', signed(-summer));
    row('Your place', degrees(p.lon) + '. The time zone is right at ' + degrees(line), signed(r.place + summer));
    row('The sun itself', r.equation < 0 ? 'It runs late on this date' : 'It runs early on this date', signed(r.equation));
    row('Sun time', '', hm(r.sunMs), true);
    $('notes').textContent = r.status === 'skipped' ? 'The clocks went forward that night and skipped the time you entered. We used ' + hm(r.clockMs) + ' instead.' : '';
  }

  // ---------- the sky ----------
  function draw(r, p) {
    var W = Math.max(280, $('scene').clientWidth), small = W < 640, H = small ? 290 : 360, ground = H - (small ? 78 : 88);
    var up = ground - 78, down = small ? 30 : 34;
    var x = function (h) { return h / 24 * W; };
    var y = function (a) { return a >= 0 ? ground - a / 90 * up : ground - a / 90 * down; };
    var alt = function (h) { return SunTime.altitude(h, p.lat, r.declination); };
    var sunH = hourOf(r.sunMs), clockH = hourOf(r.clockMs), sx = Math.min(W - 20, Math.max(20, x(sunH))), cx = Math.min(W - 2, Math.max(2, x(clockH))), a = alt(sunH), sy = y(a);
    var night = a < -6, low = !night && a < 8;
    var path = '';
    for (var h = 0; h <= 24.01; h += .25) path += (h ? 'L' : 'M') + x(h).toFixed(1) + ' ' + y(alt(h)).toFixed(1);

    var on = [doubleHour(clockH), doubleHour(sunH)], ticks = '', names = '';
    for (var i = 0; i < 12; i++) {
      ticks += '<path d="M' + x(i * 2 + 1).toFixed(1) + ' ' + (H - 36) + 'v8" stroke="#fff" stroke-opacity=".6"/>';
      if (small && on.indexOf(i) < 0) continue;
      var nx = i ? x(i * 2) : x(sunH < 1 || (sunH < 23 && clockH < 1) ? .5 : 23.5);
      if (!i && !small) nx = x(0) + 8;
      names += '<text class="ground' + (on.indexOf(i) >= 0 ? ' on' : '') + '" x="' + Math.min(W - 18, Math.max(i || small ? 18 : 8, nx)).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="' + (!i && !small ? 'start' : 'middle') + '">' + ANIMALS[i] + '</text>';
    }
    if (small && Math.abs(on[0] - on[1]) === 1) { // two neighbours: write them to each side of their shared line
      var m = Math.max(on[0], on[1]), mx = x(m * 2 - 1), mid = Math.min(W - 70, Math.max(70, mx));
      names = '<text class="ground on" x="' + (mid - 6).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="end">' + ANIMALS[m - 1] + '</text>' +
        '<text class="ground on" x="' + (mid + 6).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="start">' + ANIMALS[m] + '</text>';
    }
    // Labels: the sun's label sits on the side away from the clock line.
    var left = sx <= cx, room = left ? sx > 118 : sx < W - 118, lx, ly = sy + 6, anchor;
    if (room) { lx = left ? sx - 26 : sx + 26; anchor = left ? 'end' : 'start'; }
    else { lx = Math.min(W - 48, Math.max(48, sx)); ly = sy - 28; anchor = 'middle'; }
    if (a < 0) ly = ground - 14;
    var cLeft = cx > W - 110;
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" height="' + H + '" role="img" aria-label="The sun ' + (a < 0 ? 'is below the horizon' : 'stands ' + Math.round(a) + ' degrees above the horizon') + ' at sun time ' + hm(r.sunMs) + '. A red line marks clock time ' + hm(r.clockMs) + '." class="' + (night ? 'night' : low ? 'low' : 'day') + '">' +
      '<path class="sky" fill="' + (night ? '#1b3a5a' : low ? '#f3bd93' : '#9fd0ea') + '" d="M0 0H' + W + 'V' + H + 'H0z"/>' +
      '<path d="' + path + '" fill="none" stroke="' + (night ? '#fff' : '#0f2e47') + '" stroke-opacity=".45" stroke-width="1.5"/>' +
      (a >= 0 ? '<path d="M' + sx.toFixed(1) + ' ' + sy.toFixed(1) + 'V' + ground + '" stroke="#0f2e47" stroke-opacity=".5"/>' : '') +
      '<path fill="#285443" d="M0 ' + ground + 'H' + W + 'V' + H + 'H0z"/>' +
      '<path d="' + path + '" clip-path="url(#below)" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="2 5"/>' +
      '<clipPath id="below"><path d="M0 ' + ground + 'H' + W + 'V' + H + 'H0z"/></clipPath>' +
      '<path d="M' + sx.toFixed(1) + ' ' + ground + (r.dayShift ? 'H' + (r.dayShift < 0 ? W : 0) + 'M' + (r.dayShift < 0 ? 0 : W) + ' ' + ground : '') + 'H' + cx.toFixed(1) + '" stroke="#ffc629" stroke-width="7"/>' +
      '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="' + (a < 0 ? 11 : 17) + '" fill="' + (a < 0 ? '#285443' : '#ffc629') + '" stroke="' + (a < 0 ? '#ffc629' : 'none') + '" stroke-width="3"/>' +
      '<path d="M' + cx.toFixed(1) + ' 14V' + (ground + 4) + '" stroke="#c22a1c" stroke-width="4"/>' +
      '<rect x="' + (cLeft ? cx - 102 : cx) + '" y="14" width="102" height="28" fill="#c22a1c"/>' +
      '<text x="' + (cLeft ? cx - 51 : cx + 51) + '" y="34" text-anchor="middle" style="fill:#fff">Clock ' + hm(r.clockMs) + '</text>' +
      '<text class="air" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + anchor + '">Sun ' + hm(r.sunMs) + '</text>' +
      ticks + names + '</svg>';
    $('scene').innerHTML = svg;
  }

  // ---------- start ----------
  input.value = label(city);
  ['date', 'time', 'coords', 'zone'].forEach(function (id) { $(id).addEventListener('input', update); });
  Array.prototype.forEach.call(document.getElementsByName('which'), function (e) { e.addEventListener('change', update); });
  $('form').addEventListener('submit', function (e) { e.preventDefault(); });
  window.addEventListener('resize', function () { if (last) draw(last.r, last.p); });
  update();
})();
