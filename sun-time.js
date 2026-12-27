/*
 * sun-time.js: turn clock time into sun time (true solar time).
 * No dependencies. MIT licence.
 *
 *   SunTime.convert({ year: 1992, month: 8, day: 12, hour: 9, minute: 20,
 *                     timeZone: 'Asia/Singapore', longitude: 103.85 })
 *
 * Sun time = clock time - time zone offset + 4 minutes per degree of
 * longitude (east is positive) + equation of time.
 *
 * The equation of time follows Jean Meeus, Astronomical Algorithms (2nd ed.),
 * chapters 25 and 28. It is good to a few seconds between 1900 and 2100.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SunTime = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MINUTE = 60000;
  var DAY = 86400000;
  var RAD = Math.PI / 180;
  var formatters = {};

  function mod(n, m) { return ((n % m) + m) % m; }

  function formatter(timeZone) {
    if (!formatters[timeZone]) {
      formatters[timeZone] = new Intl.DateTimeFormat('en-US', {
        timeZone: timeZone, calendar: 'gregory', numberingSystem: 'latn', hourCycle: 'h23',
        year: 'numeric', month: 'numeric', day: 'numeric',
        hour: 'numeric', minute: 'numeric', second: 'numeric',
        timeZoneName: 'long'
      });
    }
    return formatters[timeZone];
  }

  // Offset from UTC in minutes at one instant, and whether it is summer time.
  function zoneAt(utcMs, timeZone) {
    var p = {};
    formatter(timeZone).formatToParts(utcMs).forEach(function (x) { p[x.type] = x.value; });
    var wall = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    return {
      offset: (wall - Math.floor(utcMs / 1000) * 1000) / MINUTE,
      summer: /summer|daylight/i.test(p.timeZoneName || '')
    };
  }

  // Clock time in a time zone to a real instant. When clocks go back, one
  // clock time happens twice. When they go forward, some never happen.
  function toUtc(wallMs, timeZone) {
    var before = zoneAt(wallMs - DAY, timeZone).offset;
    var after = zoneAt(wallMs + DAY, timeZone).offset;
    var found = [];
    [before, after].forEach(function (offset) {
      var utc = wallMs - offset * MINUTE;
      if (zoneAt(utc, timeZone).offset === offset && found.indexOf(utc) < 0) found.push(utc);
    });
    found.sort(function (a, b) { return a - b; });
    if (found.length) return { times: found, status: found.length > 1 ? 'twice' : 'once' };
    return { times: [wallMs - before * MINUTE], status: 'skipped' };
  }

  // Minutes that the sun is ahead of (+) or behind (-) the average sun, and
  // its declination in degrees.
  function sunAt(utcMs) {
    var t = (utcMs / DAY + 2440587.5 - 2451545) / 36525;
    var L0 = mod(280.46646 + t * (36000.76983 + t * 0.0003032), 360);
    var M = (357.52911 + t * (35999.05029 - t * 0.0001537)) * RAD;
    var C = (1.914602 - t * (0.004817 + t * 0.000014)) * Math.sin(M) +
      (0.019993 - t * 0.000101) * Math.sin(2 * M) + 0.000289 * Math.sin(3 * M);
    var node = (125.04 - 1934.136 * t) * RAD;
    var lambda = (L0 + C - 0.00569 - 0.00478 * Math.sin(node)) * RAD;
    var eps = (23.4392911 - t * (0.0130042 + t * (0.00000016 - t * 0.000000504)) + 0.00256 * Math.cos(node)) * RAD;
    var alpha = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda)) / RAD;
    var nutation = -0.00478 * Math.sin(node) * Math.cos(eps);
    var e = mod(L0 - 0.0057183 - alpha + nutation + 180, 360) - 180;
    return { equation: e * 4, declination: Math.asin(Math.sin(eps) * Math.sin(lambda)) / RAD };
  }

  // Height of the sun above the horizon in degrees, for a sun time in hours.
  function altitude(sunHours, latitude, declination) {
    var h = (sunHours - 12) * 15 * RAD, f = latitude * RAD, d = declination * RAD;
    return Math.asin(Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(h)) / RAD;
  }

  // How many minutes of the offset are summer time. Null when no normal time
  // is found within a year (for example Britain during the Second World War).
  function summerMinutes(utcMs, timeZone, zone) {
    if (!zone.summer) return 0;
    for (var i = 1; i <= 12; i++) {
      for (var s = -1; s <= 1; s += 2) {
        var z = zoneAt(utcMs + s * i * 30 * DAY, timeZone);
        if (!z.summer) return zone.offset - z.offset;
      }
    }
    return null;
  }

  function convert(o) {
    var wall = Date.UTC(o.year, o.month - 1, o.day, o.hour, o.minute, o.second || 0);
    var hit = toUtc(wall, o.timeZone);
    var utc = o.secondTime ? hit.times[hit.times.length - 1] : hit.times[0];
    var zone = zoneAt(utc, o.timeZone);
    var sun = sunAt(utc);
    var clock = utc + zone.offset * MINUTE; // differs from wall only when skipped
    var solar = utc + (o.longitude * 4 + sun.equation) * MINUTE;
    return {
      clockMs: clock,                       // clock time, read with getUTC*
      sunMs: solar,                         // sun time, read with getUTC*
      utcMs: utc,
      status: hit.status,                   // 'once', 'twice' or 'skipped'
      offset: zone.offset,                  // minutes from UTC, summer time included
      summer: summerMinutes(utc, o.timeZone, zone),
      place: o.longitude * 4 - zone.offset, // minutes from longitude
      equation: sun.equation,               // minutes from the sun itself
      total: (solar - clock) / MINUTE,
      dayShift: Math.floor(solar / DAY) - Math.floor(clock / DAY),
      declination: sun.declination
    };
  }

  return { convert: convert, altitude: altitude, sunAt: sunAt, zoneAt: zoneAt };
});
