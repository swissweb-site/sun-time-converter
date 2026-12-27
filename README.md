# Sun time converter

![The converter shows the sun at 08:10 when the clock in Singapore says 09:20](preview.png)

Convert clock time to sun time (true solar time) for any date from 1900 to 2100.

A time zone has one time for everybody. The sun does not. In Singapore, a clock that says 09:20 on 12 August 1992 is 70 minutes ahead of the sun, which says 08:10.

The converter corrects for:

- **Longitude:** 4 minutes for each degree away from the line where the time zone is right
- **Summer time:** and other changes in time zone history, from the browser's own time zone data
- **The equation of time:** the sun runs up to 16 minutes early or 14 minutes late, depending on the date

## Use the page

Open it online: <https://swissweb-site.github.io/sun-time-converter/>

Or download the files and open `index.html`. It needs no server and no build step, and it sends nothing anywhere.

## Use the code

`sun-time.js` has no dependencies.

```html
<script src="sun-time.js"></script>
<script>
  const r = SunTime.convert({
    year: 1992, month: 8, day: 12, hour: 9, minute: 20,
    timeZone: 'Asia/Singapore', longitude: 103.85 // east is positive
  });
  new Date(r.sunMs).toISOString().slice(0, 16); // "1992-08-12T08:10"
</script>
```

| Result | Meaning |
|---|---|
| `sunMs`, `clockMs` | Sun time and clock time. Read them with `getUTCHours()` and the other `getUTC` methods |
| `total` | Sun time minus clock time, in minutes |
| `place`, `equation` | The two parts of `total`: longitude (with summer time) and the equation of time |
| `summer` | Minutes of summer time. `null` if it cannot be separated |
| `dayShift` | -1, 0 or 1: sun time falls on the day before, the same day or the next day |
| `status` | `once`, `twice` (clocks went back) or `skipped` (clocks went forward) |

If a clock time happened twice, you get the first one. Pass `secondTime: true` for the second.

## Accuracy

The equation of time follows Jean Meeus, *Astronomical Algorithms*, chapters 25 and 28. For 72 random moments between 1900 and 2100, the largest difference from [NASA JPL Horizons](https://ssd.jpl.nasa.gov/horizons/) is 2.2 seconds. Open `test/index.html` to run the tests.

Limits:

- A city stands for its centre. 25 km further east or west is a minute or two of sun time.
- Time zone data is good from 1970. Before that, some places have gaps.
- Cities in Xinjiang use Beijing time, the official time there.

## Who uses sun time

Sundials, astronomy and prayer times follow the sun. So does BaZi (Four Pillars), the Chinese reading of a birth date, where the hour of birth is counted by the sun. The [free BaZi calculator](https://bazi-oracle.com/bazi-calculator) on BaZi Oracle makes this correction and shows the whole chart.

## Licence

Code: MIT, made by [Swissweb](https://swissweb.site/). City data: [GeoNames](https://www.geonames.org/), CC BY 4.0. Font: Barlow, SIL Open Font License (`fonts/OFL.txt`).
