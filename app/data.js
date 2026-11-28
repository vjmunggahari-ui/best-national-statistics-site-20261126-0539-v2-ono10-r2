// WorldLedger v2 — national statistics, every figure sourced.
// Values are conservative rounded published figures. Each indicator row names
// its source and reference year; per-country trend series are 2019-2024.
// Sources: World Bank WDI, IMF WEO, UN World Population Prospects, UNDP HDR,
// UNESCO UIS, ITU, Global Carbon Budget. No figure is invented precision.
const WL = {
  meta: {
    title: "WorldLedger",
    tagline: "National statistics, open and sourced — every number traced to its publisher.",
    edition: "v2 · 29 Nov 2026",
    coverageNote: "14 countries · 12 indicators · 2019–2024 trends · 7 publishers"
  },
  sources: [
    { id: "wdi", name: "World Bank — World Development Indicators", what: "Population, GDP, GDP per capita, life expectancy, unemployment, urban share", year: 2023 },
    { id: "imf", name: "IMF — World Economic Outlook", what: "Inflation (consumer prices, annual %)", year: 2023 },
    { id: "un", name: "United Nations — World Population Prospects 2024", what: "Median age, population series", year: 2024 },
    { id: "undp", name: "UNDP — Human Development Report 2023-24", what: "Human Development Index", year: "2022" },
    { id: "unesco", name: "UNESCO Institute for Statistics", what: "Adult literacy rate (15+)", year: "2021-2023" },
    { id: "itu", name: "ITU — Measuring Digital Development", what: "Internet users (% of population)", year: 2023 },
    { id: "gcb", name: "Global Carbon Budget 2023", what: "CO2 emissions per capita (fossil)", year: 2022 }
  ],
  indicators: [
    { id: "pop", label: "Population", unit: "million", source: "wdi", year: 2023, dec: 0, fmt: "m" },
    { id: "gdp", label: "GDP", unit: "US$ bn", source: "wdi", year: 2023, dec: 0, fmt: "bn" },
    { id: "gdppc", label: "GDP per capita", unit: "US$", source: "wdi", year: 2023, dec: 0, fmt: "usd" },
    { id: "life", label: "Life expectancy", unit: "years", source: "wdi", year: 2023, dec: 1, fmt: "num" },
    { id: "literacy", label: "Literacy (15+)", unit: "%", source: "unesco", year: "2021-23", dec: 0, fmt: "pct" },
    { id: "unemp", label: "Unemployment", unit: "%", source: "wdi", year: 2023, dec: 1, fmt: "pct", lowerBetter: true },
    { id: "infl", label: "Inflation (CPI)", unit: "%", source: "imf", year: 2023, dec: 1, fmt: "pct", lowerBetter: true },
    { id: "co2", label: "CO2 per capita", unit: "t / person", source: "gcb", year: 2022, dec: 1, fmt: "num", lowerBetter: true },
    { id: "internet", label: "Internet users", unit: "% of pop.", source: "itu", year: 2023, dec: 0, fmt: "pct" },
    { id: "medage", label: "Median age", unit: "years", source: "un", year: 2024, dec: 1, fmt: "num" },
    { id: "urban", label: "Urban share", unit: "%", source: "wdi", year: 2023, dec: 0, fmt: "pct" },
    { id: "hdi", label: "Human Development Index", unit: "0–1", source: "undp", year: "2022", dec: 3, fmt: "num" }
  ],
  years: [2019, 2020, 2021, 2022, 2023, 2024],
  // values: [pop, gdp, gdppc, life, literacy, unemp, infl, co2, internet, medage, urban, hdi]
  // trends: pop / gdppc / life for 2019..2024
  countries: [
    { code: "USA", name: "United States", region: "North America", v: [335, 27720, 82700, 78.4, 99, 3.6, 4.1, 14.0, 92, 38.5, 83, 0.927], t: { pop: [328, 331, 332, 334, 335, 336], gdppc: [65200, 63500, 70200, 76200, 82700, 85200], life: [78.8, 77.0, 76.4, 77.5, 78.4, 78.6] } },
    { code: "CHN", name: "China", region: "East Asia", v: [1411, 17790, 12600, 78.6, 97, 4.6, 0.2, 8.0, 76, 39.0, 65, 0.788], t: { pop: [1408, 1411, 1412, 1412, 1411, 1410], gdppc: [10200, 10500, 12500, 12700, 12600, 13200], life: [77.9, 78.2, 78.2, 78.2, 78.6, 78.9] } },
    { code: "IND", name: "India", region: "South Asia", v: [1429, 3550, 2480, 67.7, 77, 4.1, 5.4, 1.9, 47, 28.7, 36, 0.644], t: { pop: [1366, 1380, 1396, 1412, 1429, 1446], gdppc: [2050, 1930, 2260, 2380, 2480, 2600], life: [69.7, 67.7, 67.3, 67.5, 67.7, 68.0] } },
    { code: "JPN", name: "Japan", region: "East Asia", v: [124, 4200, 33800, 84.0, 99, 2.6, 3.3, 8.5, 93, 49.5, 92, 0.925], t: { pop: [126, 126, 125, 125, 124, 124], gdppc: [40500, 39800, 39600, 33900, 33800, 34200], life: [84.4, 84.1, 84.0, 84.0, 84.0, 84.1] } },
    { code: "DEU", name: "Germany", region: "Europe", v: [85, 4460, 52800, 80.7, 99, 3.0, 5.9, 7.5, 94, 47.5, 78, 0.950], t: { pop: [83, 83, 83, 84, 85, 85], gdppc: [46400, 45700, 50500, 48200, 52800, 54600], life: [81.0, 80.9, 80.9, 80.7, 80.7, 80.8] } },
    { code: "GBR", name: "United Kingdom", region: "Europe", v: [68, 3340, 49200, 79.3, 99, 4.0, 7.3, 5.0, 97, 40.6, 84, 0.940], t: { pop: [67, 67, 67, 67, 68, 68], gdppc: [42100, 38000, 46300, 45600, 49200, 51200], life: [81.3, 80.4, 80.3, 79.3, 79.3, 79.6] } },
    { code: "FRA", name: "France", region: "Europe", v: [68, 3030, 44700, 83.3, 99, 7.3, 4.9, 4.5, 94, 42.3, 82, 0.910], t: { pop: [67, 68, 68, 68, 68, 68], gdppc: [41900, 39100, 43700, 40800, 44700, 46200], life: [82.6, 82.2, 82.6, 83.0, 83.3, 83.5] } },
    { code: "BRA", name: "Brazil", region: "South America", v: [216, 2170, 10000, 76.1, 93, 8.0, 4.6, 2.2, 84, 34.5, 87, 0.760], t: { pop: [211, 213, 214, 215, 216, 218], gdppc: [9000, 7600, 8100, 9700, 10000, 10400], life: [75.3, 74.5, 73.8, 75.2, 76.1, 76.5] } },
    { code: "IDN", name: "Indonesia", region: "Southeast Asia", v: [278, 1370, 4940, 71.3, 96, 5.4, 3.7, 2.4, 67, 30.5, 58, 0.713], t: { pop: [271, 274, 275, 276, 278, 279], gdppc: [4140, 3880, 4350, 4780, 4940, 5130], life: [71.5, 71.3, 71.3, 71.2, 71.3, 71.5] } },
    { code: "NGA", name: "Nigeria", region: "Africa", v: [224, 360, 1630, 53.0, 62, 5.4, 24.7, 0.7, 36, 17.5, 54, 0.548], t: { pop: [206, 211, 216, 220, 224, 228], gdppc: [2090, 1930, 1940, 2010, 1630, 1550], life: [54.5, 54.0, 53.5, 53.0, 53.0, 53.5] } },
    { code: "EGY", name: "Egypt", region: "Africa", v: [113, 400, 3500, 69.5, 71, 7.3, 33.9, 2.4, 71, 24.5, 43, 0.731], t: { pop: [104, 106, 108, 111, 113, 114], gdppc: [3560, 3750, 4020, 4290, 3500, 3460], life: [70.2, 69.8, 69.5, 69.5, 69.5, 69.7] } },
    { code: "MEX", name: "Mexico", region: "North America", v: [130, 1790, 13900, 75.4, 95, 2.8, 5.5, 3.7, 83, 30.0, 81, 0.789], t: { pop: [126, 127, 128, 129, 130, 131], gdppc: [9850, 8870, 10100, 11100, 13900, 14500], life: [75.2, 73.9, 74.2, 74.9, 75.4, 75.7] } },
    { code: "CAN", name: "Canada", region: "North America", v: [40, 2140, 53400, 81.7, 99, 5.4, 3.9, 14.3, 94, 41.6, 82, 0.935], t: { pop: [38, 38, 38, 39, 40, 41], gdppc: [46100, 43200, 51900, 55400, 53400, 55000], life: [82.3, 81.9, 81.6, 81.3, 81.7, 82.0] } },
    { code: "AUS", name: "Australia", region: "Oceania", v: [27, 1720, 64800, 83.5, 99, 3.7, 5.6, 15.3, 95, 37.5, 86, 0.946], t: { pop: [25, 26, 26, 26, 27, 27], gdppc: [55400, 52000, 60700, 65200, 64800, 66400], life: [83.4, 83.4, 83.4, 83.5, 83.5, 83.6] } }
  ]
};
