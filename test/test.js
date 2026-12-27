// Local apparent solar time from NASA JPL Horizons (quantity 34, observer on
// Earth, target Sun), for 72 random moments between 1900 and 2100.
// Each row: place, longitude, UTC, sun time.
var JPL = [
  ["Singapore", 103.85, "1917-04-30T02:28:00Z", "09:26:08.5078"],
  ["Singapore", 103.85, "1920-10-25T17:19:00Z", "00:30:15.8098"],
  ["Singapore", 103.85, "1921-03-19T19:18:00Z", "02:05:29.4765"],
  ["Singapore", 103.85, "1922-03-15T19:41:00Z", "02:27:16.6910"],
  ["Singapore", 103.85, "1930-11-05T14:48:00Z", "21:59:44.7820"],
  ["Singapore", 103.85, "1934-12-19T18:41:00Z", "01:39:18.7216"],
  ["Singapore", 103.85, "1942-04-10T19:29:00Z", "02:23:01.8924"],
  ["Singapore", 103.85, "1944-06-05T07:37:00Z", "14:34:06.6847"],
  ["Singapore", 103.85, "1951-10-08T18:27:00Z", "01:34:42.4604"],
  ["Singapore", 103.85, "1964-11-09T03:31:00Z", "10:42:32.3067"],
  ["Singapore", 103.85, "1967-06-03T12:42:00Z", "19:39:28.6776"],
  ["Singapore", 103.85, "1977-01-17T01:16:00Z", "08:01:23.9330"],
  ["Singapore", 103.85, "1979-05-04T01:35:00Z", "08:33:32.8435"],
  ["Singapore", 103.85, "1986-05-14T03:05:00Z", "10:04:05.6836"],
  ["Singapore", 103.85, "2003-12-06T14:18:00Z", "21:22:29.3798"],
  ["Singapore", 103.85, "2010-09-14T19:07:00Z", "02:06:53.7540"],
  ["Singapore", 103.85, "2016-03-18T05:08:00Z", "11:55:22.9621"],
  ["Singapore", 103.85, "2031-03-26T19:53:00Z", "02:42:45.9018"],
  ["Singapore", 103.85, "2041-09-08T22:13:00Z", "05:10:58.2450"],
  ["Singapore", 103.85, "2042-05-09T01:41:00Z", "08:39:55.2992"],
  ["Singapore", 103.85, "2050-01-24T02:23:00Z", "09:06:26.4614"],
  ["Singapore", 103.85, "2092-04-22T03:12:00Z", "10:08:57.3084"],
  ["Singapore", 103.85, "2097-09-30T14:29:00Z", "21:34:41.4141"],
  ["Singapore", 103.85, "2099-10-07T04:32:00Z", "11:39:34.6615"],
  ["Geneva", 6.15, "1921-05-23T21:07:00Z", "21:35:03.2680"],
  ["Geneva", 6.15, "1922-07-14T19:15:00Z", "19:34:01.0552"],
  ["Geneva", 6.15, "1926-04-09T04:01:00Z", "04:23:43.1830"],
  ["Geneva", 6.15, "1927-11-09T19:02:00Z", "19:42:44.9680"],
  ["Geneva", 6.15, "1933-08-03T09:12:00Z", "09:30:32.1219"],
  ["Geneva", 6.15, "1954-07-17T16:41:00Z", "16:59:36.6623"],
  ["Geneva", 6.15, "1959-03-14T11:40:00Z", "11:55:08.3690"],
  ["Geneva", 6.15, "1964-07-06T23:51:00Z", "00:10:51.7307"],
  ["Geneva", 6.15, "1973-11-29T16:56:00Z", "17:32:12.6381"],
  ["Geneva", 6.15, "1987-08-07T02:47:00Z", "03:05:44.5270"],
  ["Geneva", 6.15, "2007-07-30T08:28:00Z", "08:46:08.1855"],
  ["Geneva", 6.15, "2007-10-01T17:55:00Z", "18:29:55.4515"],
  ["Geneva", 6.15, "2012-08-04T11:36:00Z", "11:54:33.3525"],
  ["Geneva", 6.15, "2012-09-25T15:53:00Z", "16:26:08.9193"],
  ["Geneva", 6.15, "2025-08-31T20:17:00Z", "20:41:27.2958"],
  ["Geneva", 6.15, "2051-05-01T01:20:00Z", "01:47:24.5146"],
  ["Geneva", 6.15, "2061-01-25T09:49:00Z", "10:01:16.5475"],
  ["Geneva", 6.15, "2062-08-18T12:20:00Z", "12:40:44.3196"],
  ["Geneva", 6.15, "2063-09-18T02:20:00Z", "02:50:18.9418"],
  ["Geneva", 6.15, "2070-02-19T23:47:00Z", "23:57:58.7211"],
  ["Geneva", 6.15, "2077-09-04T11:43:00Z", "12:08:44.4288"],
  ["Geneva", 6.15, "2078-03-28T19:47:00Z", "20:06:47.2239"],
  ["Geneva", 6.15, "2083-09-18T14:16:00Z", "14:46:31.5604"],
  ["Geneva", 6.15, "2090-10-24T14:35:00Z", "15:15:31.0152"],
  ["San Francisco", -122.42, "1921-02-27T07:26:00Z", "23:03:21.8525"],
  ["San Francisco", -122.42, "1923-04-30T02:04:00Z", "17:56:59.0886"],
  ["San Francisco", -122.42, "1928-12-01T05:40:00Z", "21:41:20.1273"],
  ["San Francisco", -122.42, "1942-01-08T16:51:00Z", "08:34:36.3557"],
  ["San Francisco", -122.42, "1949-02-20T14:41:00Z", "06:17:27.4756"],
  ["San Francisco", -122.42, "1954-02-28T02:49:00Z", "18:26:34.3100"],
  ["San Francisco", -122.42, "1960-04-22T20:51:00Z", "12:42:54.5827"],
  ["San Francisco", -122.42, "1963-03-29T05:09:00Z", "20:54:13.6340"],
  ["San Francisco", -122.42, "1983-03-30T22:28:00Z", "14:13:49.1209"],
  ["San Francisco", -122.42, "1983-09-26T00:24:00Z", "16:22:41.5090"],
  ["San Francisco", -122.42, "1988-11-10T13:34:00Z", "05:40:20.1210"],
  ["San Francisco", -122.42, "2003-02-24T04:24:00Z", "20:01:00.5760"],
  ["San Francisco", -122.42, "2011-02-08T22:05:00Z", "13:41:09.0109"],
  ["San Francisco", -122.42, "2024-07-11T00:46:00Z", "16:30:46.3718"],
  ["San Francisco", -122.42, "2036-07-11T07:52:00Z", "23:36:41.9310"],
  ["San Francisco", -122.42, "2038-06-12T22:49:00Z", "14:39:17.4922"],
  ["San Francisco", -122.42, "2040-04-18T16:56:00Z", "08:47:08.4155"],
  ["San Francisco", -122.42, "2049-01-12T12:14:00Z", "03:55:53.8181"],
  ["San Francisco", -122.42, "2059-12-04T09:42:00Z", "01:42:14.6440"],
  ["San Francisco", -122.42, "2061-03-12T13:42:00Z", "05:22:47.9852"],
  ["San Francisco", -122.42, "2065-09-07T12:07:00Z", "03:59:26.4436"],
  ["San Francisco", -122.42, "2074-01-13T20:06:00Z", "11:47:30.5662"],
  ["San Francisco", -122.42, "2097-03-04T09:29:00Z", "01:07:53.7223"],
  ["San Francisco", -122.42, "2097-06-14T09:30:00Z", "01:19:42.3192"]
];

// Clock times with a known answer: [name, input, expected sun time, status]
var CASES = [
  ['Singapore example', { year: 1992, month: 8, day: 12, hour: 9, minute: 20, timeZone: 'Asia/Singapore', longitude: 103.85 }, '1992-08-12 08:10', 'once'],
  ['Falls on the day before', { year: 1992, month: 8, day: 12, hour: 0, minute: 30, timeZone: 'Asia/Singapore', longitude: 103.85 }, '1992-08-11 23:20', 'once'],
  ['Singapore was UTC+7:30 in 1975', { year: 1975, month: 8, day: 12, hour: 9, minute: 20, timeZone: 'Asia/Singapore', longitude: 103.85 }, '1975-08-12 08:40', 'once'],
  ['Clocks go back, first time', { year: 2026, month: 10, day: 25, hour: 2, minute: 30, timeZone: 'Europe/Zurich', longitude: 8.55 }, '2026-10-25 01:20', 'twice'],
  ['Clocks go back, second time', { year: 2026, month: 10, day: 25, hour: 2, minute: 30, timeZone: 'Europe/Zurich', longitude: 8.55, secondTime: true }, '2026-10-25 02:20', 'twice'],
  ['Clocks go forward', { year: 2026, month: 3, day: 29, hour: 2, minute: 30, timeZone: 'Europe/Zurich', longitude: 8.55 }, '2026-03-29 01:59', 'skipped'],
  ['Birth in Ürümqi, Beijing time', { year: 1990, month: 3, day: 1, hour: 12, minute: 0, timeZone: 'Asia/Shanghai', longitude: 87.6 }, '1990-03-01 09:37', 'once'],
  ['Falls on the next day', { year: 2026, month: 11, day: 1, hour: 23, minute: 55, timeZone: 'Asia/Tokyo', longitude: 141.35 }, '2026-11-02 00:36', 'once']
];

(function () {
  var rows = [], failed = 0, worst = 0;
  function add(ok, name, got, want) { if (!ok) failed++; rows.push([ok ? 'Pass' : 'FAIL', name, got, want]); }
  CASES.forEach(function (c) {
    var r = SunTime.convert(c[1]), got = new Date(r.sunMs).toISOString().slice(0, 16).replace('T', ' ');
    add(got === c[2] && r.status === c[3], c[0], got + ', ' + r.status, c[2] + ', ' + c[3]);
  });
  JPL.forEach(function (j) {
    var t = new Date(j[2]);
    var r = SunTime.convert({ year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate(), hour: t.getUTCHours(), minute: t.getUTCMinutes(), timeZone: 'UTC', longitude: j[1] });
    var p = j[3].split(':'), want = p[0] * 3600 + p[1] * 60 + +p[2], got = (r.sunMs % 86400000 + 86400000) % 86400000 / 1000;
    var d = Math.abs(got - want); d = Math.min(d, 86400 - d); worst = Math.max(worst, d);
    add(d < 5, j[0] + ', ' + j[2].replace('T', ' ').replace(':00Z', ' UTC'), new Date(r.sunMs).toISOString().slice(11, 21), j[3].slice(0, 10));
  });
  document.getElementById('summary').textContent = (failed ? failed + ' of ' : 'All ') + rows.length + ' tests ' + (failed ? 'failed' : 'passed') + '. Largest difference from NASA JPL: ' + worst.toFixed(1) + ' seconds.';
  var body = document.querySelector('tbody');
  rows.forEach(function (r) { var tr = body.insertRow(); r.forEach(function (c) { tr.insertCell().textContent = c; }); });
})();
