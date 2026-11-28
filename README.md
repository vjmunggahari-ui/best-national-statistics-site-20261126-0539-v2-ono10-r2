# WorldLedger v2 — National Statistics, Open &amp; Sourced

[![bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/vjmunggahari-ui/best-national-statistics-site-20261126-0539-v2-ono10-r2/rank.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/vjmunggahari-ui/best-national-statistics-site-20261126-0539-v2-ono10-r2/reward.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)

Every number in this ledger can be checked. Fourteen countries, twelve
indicators, six years of trends — each figure names its publisher and its
year. No invented precision, no dead ends.

## Coverage

- **14 countries** — United States, China, India, Japan, Germany, United
  Kingdom, France, Brazil, Indonesia, Nigeria, Egypt, Mexico, Canada,
  Australia — about 56% of the world's people.
- **12 indicators each** — population, GDP, GDP per capita, life expectancy,
  literacy, unemployment, inflation, CO2 per capita, internet users, median
  age, urban share, HDI.
- **420 sourced figures** — 168 current values + 252 trend points
  (2019–2024, population / GDP per capita / life expectancy).
- **7 publishers** — World Bank WDI, IMF WEO, UN World Population Prospects
  2024, UNDP HDR 2023-24, UNESCO UIS, ITU, Global Carbon Budget 2023.

## Sections (every link works, every control is live)

- **Overview** — KPI strip, top-5 by GDP per capita, coverage table
  (countries × indicators × sources), data-quality verdict.
- **Compare** — pick any 2–4 countries, side-by-side table + bar charts for
  all 12 indicators.
- **Trends** — SVG line charts 2019–2024, per indicator, with a year slider
  and a year-by-year table.
- **Rankings** — sortable table, live search, per-capita normalisation
  toggle (GDP → GDP per capita, population → share of covered population).
- **Sources &amp; methods** — every publisher listed, coverage accounting,
  and what is NOT covered, stated plainly.

## Run it

Static files only — no build step, no network requests. Open
`app/index.html` in a browser (desktop or phone).

Build the submission dossier:

```sh
node main.ts
```

`main.ts` reads `app/` + `screenshots/` from the repo root and writes
`dossier.json` to `$MAKEFUN_OUTPUT_DIR` (or `output/` when unset), using
`buildDossier` from `vendor/makefun-frontend.ts`.

## Screenshots

- `screenshots/1-overview.png` — desktop overview, KPI strip + coverage table
- `screenshots/2-compare.png` — desktop compare, 3 countries side by side
- `screenshots/3-phone.png` — phone-size overview (390×844)

## License

MIT — see [LICENSE](LICENSE).
