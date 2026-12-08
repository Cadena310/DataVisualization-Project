# Illinois Traffic Stops - Interactive Data Story
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow.svg)](https://shields.io/) [![D3](https://img.shields.io/badge/D3-v7-orange.svg)](https://d3js.org/) [![Observable Plot](https://img.shields.io/badge/Observable-Plot-blue.svg)](https://observablehq.com/plot/) [![DuckDB](https://img.shields.io/badge/DuckDB-WASM-yellowgreen.svg)](https://duckdb.org/) [![Team](https://img.shields.io/badge/Team-3%20members-lightgrey.svg)](https://shields.io/)

> Data Visualization - final project. An interactive look at Illinois traffic stops from 2019 to 2023 that answers four questions. Where are stops concentrated? Are some racial groups stopped more than their share of the population? Once stopped, are some groups more likely to get a citation than a warning? And how did all of this change over five years, including during COVID-19? Clicking a county on the map opens a "citation slip" report for it. From there you can open the racial-analysis charts, and a 5-year comparison section follows below.

![Illinois choropleth of stops per 1,000 residents with the county citation slip](images/task1-county-citation-slip.png)

*Clicking a county on the map opens its citation-slip report*

Team project by Alexander Cadena, with teammates Alexis and Dayanna.

**Installation**
---
1. `git clone https://github.com/Cadena310/DataVisualization-Project.git`
2. `cd DataVisualization-Project`
3. `python -m http.server 8080` (or `npx http-server`)
4. Open `http://localhost:8080` in a browser

The notebook streams about 5 years of stop records (parquet files) into DuckDB in the browser, so the first load can take a minute. It must be served over HTTP. Opening `index.html` straight from disk will not work, because the notebook uses ES modules.

**Walkthrough**
---
### Setup - Loading and preparing the data
**Goal:** turn millions of individual stop records into small, per-county summaries that every chart can share.

**Step 1: load the parquet files into DuckDB.** Each year of stops is its own file, so each one becomes its own SQL view. A second table, `agencies`, holds each police agency's location and the population it serves.
```js
client = {
  const client = await DuckDBClient.of();
  await client.sql`
    CREATE VIEW stops2023 AS SELECT * FROM read_parquet(".../stops-2023.parquet");
  `;
  // ...same for 2019-2022, agency_data and agencies
  return client;
}

stops2023 = client.sql`SELECT * from stops2023`
agencies  = client.sql`SELECT * from agencies`
```

**Step 2: map each agency to a county.** Stops are recorded by agency, not by county. The agency table has a free-text `regions` field such as `"County: Kendall"` or `"Counties: Cook, DuPage"`. A regex pulls out the first county. All of the Cook variants are merged into `COOK`.
```js
agencyCountyMap = new Map(
  agencies.map(a => {
    const regions = a.regions || "";
    const match =
      regions.match(/Counties:\s*(.+)/i) ||
      regions.match(/County:\s*(.+)/i);
    if (!match) return [a.id, null];

    const firstCounty = match[1].split(",")[0].trim().toUpperCase();
    const county = firstCounty.startsWith("COOK") ? "COOK" : firstCounty;
    return [a.id, county];
  })
)
```

**Step 3: add up the population per county.** Rates need a denominator, so each agency's `total_pop` is summed into its county.
```js
populationByCounty = {
  const popMap = new Map();
  for (const agency of agencies) {
    const county = agencyCountyMap.get(agency.id);
    if (!county) continue;
    popMap.set(county, (popMap.get(county) || 0) + (+agency.total_pop || 0));
  }
  return popMap;
}
```

**Step 4: decode the codes and aggregate.** The raw data stores race, stop reason, outcome and sex as numeric codes. Small lookup objects turn them into labels. Then one pass over the stops counts them under a composite key. This shrinks the data from one row per stop to one row per county/race/reason/outcome/gender combination.
```js
raceLabels    = { "1": "White", "2": "Black/AA", "3": "Native Am.", "4": "Hispanic", "5": "Asian/PI" }
reasonLabels  = { "1": "Moving Violation", "2": "Equipment", "3": "License/Reg", "4": "Commercial" }
outcomeLabels = { "1": "Citation", "2": "Written Warning", "3": "Verbal Warning" }

aggregateYear = (stopsData, year) => {
  const counts = new Map();
  for (const stop of stopsData) {
    const county  = agencyCountyMap.get(stop.Agency_id) || "UNKNOWN";
    const race    = raceLabels[stop.DriverRace];
    const reason  = reasonLabels[stop.ReasonForStop];
    const outcome = outcomeLabels[stop.ResultOfStop];
    const gender  = stop.DriverSex === "1" ? "Male"
                  : stop.DriverSex === "2" ? "Female" : null;
    if (!race || !reason || !outcome || !gender) continue;

    const key = `${county}|${race}|${reason}|${outcome}|${gender}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  // unpack the keys back into row objects, attaching the county population
  return [...counts].map(([key, count]) => {
    const [county, race, reason, outcome, gender] = key.split("|");
    return { county, race, reason, outcome, gender, count, pop: populationByCounty.get(county) || 0, year };
  });
}

aggregatedByYear = new Map([2019, 2020, 2021, 2022, 2023]
  .map((yr, i) => [yr, aggregateYear([stops2019, stops2020, stops2021, stops2022, stops2023][i], yr)]))
```

**Step 5: normalize to stops per 1,000 residents.** Raw totals mostly show which counties are biggest. Dividing by population lets a rural county be compared fairly with Cook County.
```js
countyRatios = Array.from(totals.values()).map(d => ({
  county: d.county,
  total:  d.pop > 0 ? (d.total  / d.pop) * 1000 : 0,
  male:   d.pop > 0 ? (d.male   / d.pop) * 1000 : 0,
  female: d.pop > 0 ? (d.female / d.pop) * 1000 : 0,
  population: d.pop
}))
```

**Step 6: one shared color palette.** Each race, gender and outcome keeps the same color in every chart, so a reader only has to learn the legend once.
```js
colorPalette = ({
  race:    { "White": "#0d2b6e", "Black/AA": "#c0392b", "Hispanic": "#d35400",
             "Asian/PI": "#1a8fa0", "Native Am.": "#7d3c98" },
  gender:  { total: "#1a3a6b", male: "#4361ee", female: "#e63946" },
  outcome: { "Citation": "#e63946", "Written Warning": "#e8971a", "Verbal Warning": "#1faa96" },
  mapScheme: { total: d3.interpolateBlues, male: d3.interpolatePurples, female: d3.interpolateGreens }
})
```

**Step 7: a shared state object to link the views.** The map, the citation slip and the analysis charts are separate cells. They communicate through a tiny event bus: clicking a county calls `setCounty`, and every chart listening for `statechange` redraws itself. The page has three display modes: map only, map plus slip (`split`), and the full analysis.
```js
state = {
  const bus = html`<span></span>`;
  return {
    county: "ALL", displayMode: "map-only", bus,
    setCounty(val) { this.county = val; this.displayMode = "split";
                     this.bus.dispatchEvent(new CustomEvent("statechange")); },
    showFull()     { this.displayMode = "full";
                     this.bus.dispatchEvent(new CustomEvent("statechange")); },
    reset()        { this.county = "ALL"; this.displayMode = "map-only";
                     this.bus.dispatchEvent(new CustomEvent("statechange")); }
  };
}
```

### Task 1 - Where are traffic stops concentrated?
**Goal:** a county choropleth of 2023 stop rates that can be split by driver gender.

**Step 1: project the Illinois counties.** `d3.geoAlbers().fitSize` fits the state into the SVG, and each county feature becomes a path.
```js
const projection = d3.geoAlbers().fitSize([width - 40, height - 60], ilCounties);
const path = d3.geoPath().projection(projection);
```

**Step 2: color by the selected rate.** The Total/Male/Female pills set `genderMode`. That picks which rate is joined to the counties and which sequential scheme is used (blue, purple or green). Counties with no data are grey, and the selected county is highlighted orange.
```js
const ratioMap = new Map(countyRatios.map(d => [d.county, d[genderMode]]));
const colorScale = d3.scaleSequential()
  .domain(d3.extent(values))
  .interpolator(colorPalette.mapScheme[genderMode]);

svg.selectAll("path.county")
  .data(ilCounties.features)
  .join("path")
  .attr("d", path)
  .attr("fill", feature => {
    const name = feature.properties.COUNTY_NAM?.toUpperCase();
    if (name === state.county) return "#f4a261";          // selected county
    const val = ratioMap.get(name);
    return val != null ? colorScale(val) : "#ddd";        // no data = grey
  })
  .on("click", (event, feature) => state.setCounty(feature.properties.COUNTY_NAM?.toUpperCase()))
  .append("title")                                         // hover tooltip
  .text(f => `${f.properties.COUNTY_NAM}: ${ratioMap.get(f.properties.COUNTY_NAM?.toUpperCase())?.toFixed(1)} per 1,000`);
```

**Step 3: add a legend.** The color legend comes from Observable Plot and is labeled with the current mode.
```js
Plot.legend({
  color: { type: "sequential", domain: d3.extent(values),
           scheme: colorPalette.mapSchemeName[genderMode],
           label: `${genderMode} stops per 1,000` },
  width: 240
})
```

![Choropleth of total stops per 1,000 residents](images/task1-map-total.png)

*Task 1 - Total stops per 1,000 residents by county, 2023*

![Choropleth of male driver stops per 1,000 residents](images/task1-map-male.png)

*Task 1 - Male filter (purple scale)*

![Choropleth of female driver stops per 1,000 residents](images/task1-map-female.png)

*Task 1 - Female filter (green scale)*

**Step 4: the citation slip.** Clicking a county slides in a report styled like an Illinois Uniform Traffic Citation. It shows the county's population, its total/male/female rates, its total stops, its most common stop reason and a stacked bar of the racial makeup of its stops. The most common reason is found with a rollup.
```js
const stops = aggregatedStops.filter(d => d.county === countyName);
const total = d3.sum(stops, d => d.count);

const reasonRollup = d3.rollup(stops, v => d3.sum(v, d => d.count), d => d.reason);
const topReason    = [...reasonRollup.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || "—";
const raceRollup   = d3.rollup(stops, v => d3.sum(v, d => d.count), d => d.race);

slip.querySelector("#ct-case").textContent = `IL-${countyName.slice(0, 3)}-2023`;
```
The **VIEW ▶** button calls `state.showFull()` to reveal the Task 2 and 3 charts. **DISMISS** animates the slip away and calls `state.reset()`.

![Citation slip report for Kendall County](images/task1-county-citation-slip.png)

*Task 1 - Citation slip for a selected county (Kendall, highlighted orange on the map)*

### Task 2 - Are some groups stopped more than their population share?
**Goal:** compare each racial group's share of stops with its share of the population in the selected county.

**Step 1: compute both shares.** Population by race comes from the agency census columns. The share of stops comes from the aggregated stops. The gap is measured in percentage points.
```js
const popTotals = {
  "White":      d3.sum(relevant, a => +a.white_nh || 0),
  "Black/AA":   d3.sum(relevant, a => +a.black_nh || 0),
  "Hispanic":   d3.sum(relevant, a => +a.latino   || 0),
  "Asian/PI":   d3.sum(relevant, a => +a.asian_nh || 0),
  "Native Am.": d3.sum(relevant, a => +a.aian_nh  || 0)
};
const stopsByRace = d3.rollup(filtered, v => d3.sum(v, d => d.count), d => d.race);

const disparityData = races.map(race => {
  const popPct  = (popTotals[race] / grandPop) * 100;
  const stopPct = ((stopsByRace.get(race) || 0) / totalStops) * 100;
  return { race, popPct, stopPct, diff: stopPct - popPct };
}).sort((a, b) => b.diff - a.diff);
```

**Step 2: draw a diverging dot plot.** The x-scale is symmetric around 0. The left half is shaded blue (under-represented) and the right half red (over-represented). Each group is drawn as a lollipop from 0 to its gap, with the raw population and stop shares printed alongside.
```js
const absMax = d3.max(disparityData, d => Math.abs(d.diff)) * 1.3 || 10;
const xScale = d3.scaleLinear().domain([-absMax, absMax]).range([0, width]);
const yScale = d3.scaleBand().domain(disparityData.map(d => d.race)).range([0, height]).padding(0.45);

g.append("rect")   // over-represented zone
  .attr("x", xScale(0)).attr("width", xScale(absMax) - xScale(0))
  .attr("height", height + 16).attr("fill", "#fff5f5");
g.append("rect")   // under-represented zone
  .attr("x", 0).attr("width", xScale(0))
  .attr("height", height + 16).attr("fill", "#f0f4ff");
```

![Diverging dot plot of stop share minus population share by race](images/task2-disparity-dot-plot.png)

*Task 2 - Stop-rate disparity by race for the selected county (percentage points)*

### Task 3 - Once stopped, who gets a citation versus a warning?
**Goal:** for each outcome, show what percentage of each racial group received it, and flag the groups above average.

**Step 1: compute outcome percentages within each race.** A two-level `d3.rollups` counts stops by race and outcome. Each count is then divided by that race's total.
```js
const raceTotals = d3.rollup(filtered, v => d3.sum(v, d => d.count), d => d.race);

const rawRollup = new Map(
  d3.rollups(filtered, v => d3.sum(v, d => d.count), d => d.race, d => d.outcome)
    .flatMap(([race, outs]) => outs.map(([outcome, count]) => [`${race}|${outcome}`, count]))
);

const data = races.flatMap(race => outcomes.map(outcome => {
  const count = rawRollup.get(`${race}|${outcome}`) || 0;
  const total = raceTotals.get(race) || 0;
  return { race, outcome, pct: total > 0 ? (count / total) * 100 : 0 };
}));
```

**Step 2: build the traffic light.** Each outcome gets a "lamp" in its matching color: red for a citation, amber for a written warning and teal for a verbal warning. Next to each lamp is a panel of horizontal bars sorted by percentage. A group is marked ▲ when it is more than 5% above that outcome's average.
```js
const avgPct = d3.mean(outcomeData, d => d.pct);
const isAboveAvg = d.pct > avgPct * 1.05;
```

![Traffic light chart of citation, written warning and verbal warning rates by race](images/task3-traffic-light.png)

*Task 3 - Stop outcomes by race; ▲ marks groups above the average for that outcome*

### Task 4 - How did stop patterns change from 2019 to 2023?
**Goal:** compare five years of stop rates and racial composition, for the whole state or for one chosen county.

**Step 1: a county picker.** An `Inputs.select` lists every county plus "ALL — Statewide". It drives a `comparisonData` cell that builds three row sets: the rate trend, the statewide baseline and the racial composition per year.
```js
const trendRows = years.map(yr => {
  const filtered = (aggregatedByYear.get(yr) || []).filter(d => isAll || d.county === comparisonKey);
  const total  = d3.sum(filtered, d => d.count);
  const male   = d3.sum(filtered.filter(d => d.gender === "Male"),   d => d.count);
  const female = d3.sum(filtered.filter(d => d.gender === "Female"), d => d.count);
  return { yr, total: total / totalPop * 1000, male: male / totalPop * 1000, female: female / totalPop * 1000 };
});

const raceRows = years.flatMap(yr => {
  const filtered = (aggregatedByYear.get(yr) || []).filter(d => isAll || d.county === comparisonKey);
  const totalStops = d3.sum(filtered, d => d.count);
  const raceRollup = d3.rollup(filtered, v => d3.sum(v, d => d.count), d => d.race);
  return Object.values(raceLabels).map(race =>
    ({ yr, race, pct: (raceRollup.get(race) || 0) / totalStops * 100 }));
});
```

**Step 2: the trend line chart.** It draws total, male and female rate lines with `d3.curveMonotoneX`. A shaded band marks the COVID-19 years. When a single county is selected, a dashed grey line shows the statewide average for comparison.
```js
g.append("rect")   // COVID band
  .attr("x", xScale(2019.8)).attr("width", xScale(2021.2) - xScale(2019.8))
  .attr("height", height).attr("fill", "#f5f5f5");

const makeLine = d3.line().x(d => xScale(d.yr)).y(d => yScale(d.val)).curve(d3.curveMonotoneX);

if (!isAll) {
  g.append("path").datum(statewideRows.map(d => ({ yr: d.yr, val: d.total })))
    .attr("d", makeLine).attr("fill", "none")
    .attr("stroke", "#ccc").attr("stroke-dasharray", "4,4");
}
```

**Step 3: the racial composition chart.** The `raceRows` are drawn as one line per group, using the shared race colors, to show each group's share of stops year over year.

![Five-year stop rate trend and racial composition, statewide](images/task4-statewide-trends.png)

*Task 4 - Statewide stop rates and racial composition of stops, 2019-2023*

![Five-year stop rate trend and racial composition for Cook County](images/task4-cook-county-trends.png)

*Task 4 - Cook County compared with the statewide average (dashed line), 2019-2023*

**Data**
---
Illinois traffic stop records from the Illinois Department of Transportation (IDOT) Traffic and Pedestrian Stop Study (2019-2023), with agency service areas and census population estimates. Also uses an Illinois county boundaries GeoJSON. The data was pre-converted to parquet files.

**Lessons learned**
---
- Using DuckDB-WASM to query large parquet files in the browser.
- Mapping messy free-text regions to counties.
- Aggregating millions of rows into small summary tables that every chart reuses.
- Normalizing counts to rates per 1,000 residents.
- Using one consistent color system across views.
- Linking separate cells through a small event bus.
- Designing themed visual metaphors (a citation slip and a traffic light) without losing the underlying data.
- Splitting the work across a three-person team.

**AI use**
---
AI tools were permitted for this project. They were used to help write parts of the chart code and this README. The analysis questions, the data processing approach and the design decisions were made by the team.
