function _1(htl){return(
htl.html`<h1 style="color:royalblue">Data Visualization Project</h1>`
)}

function _2(htl){return(
htl.html`<h4>By: Alexander Cadena, with teammates Alexis and Dayanna</h4>`
)}

function _3(htl){return(
htl.html`<h3 style="color:red"><strong>Note:</strong></h3>
<ul>
  <li>Rather than taking the raw totals for stops, they have been normalized to a rate of 1000 residents per county.</li>
  <br>
  <li>This allows for a fair comparison between counties with varying sizes and populations</li>
</ul>
`
)}

function _4(htl){return(
htl.html`<h1 style="color:steelblue">Task 1 - </h1>
<h3>Where are traffic stops most concentrated across Illinois counties in 2023?</h3>`
)}

function _5(htl){return(
htl.html`<h1 style="color:steelblue">Task 2</h1>
<h3>Are certain racial groups stopped at a disproportiante rate to their share of county population?</h3>`
)}

function _6(htl){return(
htl.html`<h1 style="color:steelblue">Task 3</h1>
<h3> Once stopped, are certain racial groups more likely to recieve a citation or warnings?</h3>
<br>
<h3>Is this pattern consistent accross counties?</h3>`
)}

function _7(htl){return(
htl.html`<h1 style="color:steelblue">Task 4</h1>
<h3>How have stop patterns changed accross a 5 years span, 2019 -2023?</h3>`
)}

function _8(html,mapChart,countyTransition,disparityChart,trafficLightChart,state,invalidation)
{
  const container = html`<div style="font-family:sans-serif; max-width:1100px;"></div>`;

  const controls = html`
    <div style="display:flex; align-items:center; margin-bottom:16px;">
      <span id="hint-text" style="font-size:12px;color:#666;font-style:italic;">
        Click a county to investigate
      </span>
    </div>`;
  container.appendChild(controls);

  const mapTitle = html`
    <div id="map-title" style="
      font-size:13px; font-weight:bold;
      text-align:center; margin-bottom:8px; color:#333;
    ">Illinois Traffic Stops 2023 — Click a county to begin</div>`;
  container.appendChild(mapTitle);

  const mainRow = html`
    <div style="display:flex; gap:24px; align-items:flex-start; flex-wrap:wrap;">
      <div style="flex:0 0 auto;">
        ${mapChart}
      </div>
      <div id="slip-wrap" style="flex:1; min-width:320px; padding-top:20px;">
        ${countyTransition}
      </div>
    </div>`;
  container.appendChild(mainRow);

  const chartsSection = html`
    <div id="charts-row" style="
      display:none; opacity:0;
      transition:opacity 0.6s;
      margin-top:32px;
    ">
      <!-- Section divider -->
      <div style="
        display:flex; align-items:center;
        gap:12px; margin-bottom:24px;
      ">
        <div style="flex:1; height:1px; background:#e0e0e0;"></div>
        <div style="
          font-size:11px; font-weight:bold;
          color:#999; letter-spacing:2px; white-space:nowrap;
        ">RACIAL ANALYSIS</div>
        <div style="flex:1; height:1px; background:#e0e0e0;"></div>
      </div>

      <!-- Chart 1: Stop Rate Disparity -->
      <div style="margin-bottom:40px;">
        <div style="
          font-size:14px; font-weight:bold;
          color:#333; margin-bottom:4px;
        ">Stop Rate Disparity by Race</div>
        <div style="
          font-size:11px; color:#888;
          margin-bottom:16px; line-height:1.5;
        ">
          Compares each race's share of traffic stops vs their share of the
          county population. Dots to the right are stopped more than their
          population would suggest — dots to the left, less.
        </div>
        ${disparityChart}
      </div>

      <div style="height:1px; background:#f0f0f0; margin-bottom:40px;"></div>

      <!-- Chart 2: Stop Outcomes Traffic Light -->
      <div style="margin-bottom:40px;">
        <div style="
          font-size:14px; font-weight:bold;
          color:#333; margin-bottom:4px;
        ">Stop Outcomes by Race</div>
        <div style="
          font-size:11px; color:#888;
          margin-bottom:16px; line-height:1.5;
        ">
          For each outcome — citation, written warning, or verbal warning —
          shows what percentage of each racial group received that result.
          A ▲ means that group is above the county average for that outcome.
        </div>
        ${trafficLightChart}
      </div>

    </div>`;
  container.appendChild(chartsSection);

  const update = () => {
    const mode     = state.displayMode;
    const hintEl   = container.querySelector("#hint-text");
    const titleEl  = container.querySelector("#map-title");
    const chartsEl = container.querySelector("#charts-row");

    if (mode === "map-only") {
      hintEl.textContent     = "Click a county to investigate";
      titleEl.style.display  = "block";
      chartsEl.style.display = "none";
      chartsEl.style.opacity = "0";

    } else if (mode === "split") {
      hintEl.textContent     = "Click another county to update";
      titleEl.style.display  = "none";
      chartsEl.style.display = "none";
      chartsEl.style.opacity = "0";

    } else if (mode === "full") {
      hintEl.textContent     = "Scroll down for racial analysis";
      titleEl.style.display  = "none";
      chartsEl.style.display = "block";
      setTimeout(() => { chartsEl.style.opacity = "1"; }, 30);
    }
  };

  update();
  state.bus.addEventListener("statechange", update);
  invalidation.then(() => state.bus.removeEventListener("statechange", update));

  return container;
}


function _9(html,comparisonCounty,comparisonKey,trendLineChart,raceShiftChart){return(
html`
<div style="
  font-family: sans-serif;
  max-width: 860px;
  margin-top: 60px;
">

  <!-- Section header -->
  <div style="
    border-top: 2px solid #1a3a6b;
    padding-top: 24px;
    margin-bottom: 24px;
  ">
    <div style="
      font-size: 11px;
      letter-spacing: 3px;
      color: #888;
      margin-bottom: 8px;
    ">5-YEAR COMPARISON</div>
    <h2 style="
      font-size: 24px;
      font-weight: bold;
      color: #1a3a6b;
      margin: 0 0 8px;
    ">How Have Stop Patterns Changed?</h2>
    <p style="
      font-size: 14px;
      color: #555;
      line-height: 1.8;
      margin: 0 0 20px;
      max-width: 640px;
    ">
      Comparing traffic stop rates and racial composition across all five years
      of data — 2019 through 2023. Select a county below to view its trend
      alongside the statewide average, or view Illinois as a whole.
      Note that 2020 and 2021 reflect reduced activity due to COVID-19.
    </p>

    <!-- County selector -->
    <div style="
      display: inline-flex;
      align-items: center;
      gap: 12px;
      background: #f8f9fb;
      border: 1px solid #e0e8f0;
      border-radius: 6px;
      padding: 10px 16px;
    ">
      ${comparisonCounty}
    </div>
  </div>

  <!-- Chart A: Trend line -->
  <div style="margin-bottom: 48px;">
    <div style="
      font-size: 14px;
      font-weight: bold;
      color: #333;
      margin-bottom: 4px;
    ">Overall Stop Rate Trend</div>
    <div style="
      font-size: 12px;
      color: #888;
      margin-bottom: 16px;
      line-height: 1.6;
    ">
      Total, male, and female stop rates per 1,000 residents from 2019–2023.
      ${comparisonKey !== "ALL"
        ? "The dashed gray line shows the statewide average for comparison."
        : ""
      }
    </div>
    ${trendLineChart}
  </div>

  <!-- Divider -->
  <div style="height:1px; background:#f0f0f0; margin-bottom:48px;"></div>

  <!-- Chart B: Race shift -->
  <div style="margin-bottom: 48px;">
    <div style="
      font-size: 14px;
      font-weight: bold;
      color: #333;
      margin-bottom: 4px;
    ">Racial Composition of Stops Over Time</div>
    <div style="
      font-size: 12px;
      color: #888;
      margin-bottom: 16px;
      line-height: 1.6;
    ">
      What percentage of total stops involved each racial group each year?
      Rising lines indicate that group made up a growing share of stops.
    </div>
    ${raceShiftChart}
  </div>

</div>
`
)}

function _comparisonCounty(Inputs,countyRatiosByYear){return(
Inputs.select(
  ["ALL — Statewide", ...Array.from(countyRatiosByYear.get(2023).keys()).sort()],
  {
    label: "Select county:",
    value: "ALL — Statewide"
  }
)
)}

async function _client(DuckDBClient)
{
  const client = await DuckDBClient.of();
  await client.sql`
    CREATE VIEW stops2023 AS SELECT * FROM read_parquet("https://raw.githubusercontent.com/dakoop/il-traffic-stops/refs/heads/main/stops-2023.parquet");
  `;

    await client.sql`
    CREATE VIEW stops2022 AS SELECT * FROM read_parquet("https://raw.githubusercontent.com/dakoop/il-traffic-stops/refs/heads/main/stops-2022.parquet");
  `;

    await client.sql`
    CREATE VIEW stops2021 AS SELECT * FROM read_parquet("https://raw.githubusercontent.com/dakoop/il-traffic-stops/refs/heads/main/stops-2021.parquet");
  `;

    await client.sql`
    CREATE VIEW stops2020 AS SELECT * FROM read_parquet("https://raw.githubusercontent.com/dakoop/il-traffic-stops/refs/heads/main/stops-2020.parquet");
  `;

    await client.sql`
    CREATE VIEW stops2019 AS SELECT * FROM read_parquet("https://raw.githubusercontent.com/dakoop/il-traffic-stops/refs/heads/main/stops-2019.parquet");
  `;

  await client.sql`
    CREATE VIEW agencyData AS SELECT * FROM read_parquet("https://raw.githubusercontent.com/dakoop/il-traffic-stops/refs/heads/main/agency_data.parquet");
  `;

    await client.sql`
    CREATE VIEW agencies AS SELECT * FROM read_parquet("https://raw.githubusercontent.com/dakoop/il-traffic-stops/refs/heads/main/agencies.parquet");
  `;
  
  return client;
}


function _stops2023(client){return(
client.sql`SELECT * from stops2023`
)}

function _stops2022(client){return(
client.sql`SELECT * from stops2022`
)}

function _stops2021(client){return(
client.sql`SELECT * from stops2021`
)}

function _stops2020(client){return(
client.sql`SELECT * from stops2020`
)}

function _stops2019(client){return(
client.sql`SELECT * from stops2019`
)}

function _agencyData(client){return(
client.sql`SELECT * from agencyData`
)}

function _agencies(client){return(
client.sql`SELECT * from agencies`
)}

function _ilCounties(d3){return(
d3.json(
  "https://gist.githubusercontent.com/dakoop/11ac27773f7387dcab5e3feaa3bfb149/raw/f45f17d63b59feaaa23b632950353655a2a91224/il-counties.geojson"
)
)}

function _agencyCountyMap(agencies){return(
new Map(
  agencies.map(a => {
    const regions = a.regions || "";
    if (!regions) return [a.id, null];

    // Try "Counties:" first, then fall back to "County:"
    // We split into two separate patterns because Counties? 
    // is not matching correctly in Observable's runtime
    const match =
      regions.match(/Counties:\s*(.+)/i) ||
      regions.match(/County:\s*(.+)/i);

    if (!match) return [a.id, null];

    // Take the first county listed, trim and uppercase
    const firstCounty = match[1]
      .split(",")[0]
      .trim()
      .toUpperCase();

    if (!firstCounty) return [a.id, null];

    // Normalize all Cook variants to "COOK"
    const county = firstCounty.startsWith("COOK") ? "COOK" : firstCounty;

    return [a.id, county];
  })
)
)}

function _populationByCounty(agencies,agencyCountyMap){return(
(() => {
  const popMap = new Map();

  for (const agency of agencies) {
    // Use the same lookup as Cell 8 — no regex here
    const county = agencyCountyMap.get(agency.id);
    if (!county) continue;

    const pop = +agency.total_pop || 0;
    popMap.set(county, (popMap.get(county) || 0) + pop);
  }

  return popMap;
})()
)}

function _raceLabels(){return(
{
  "1": "White",
  "2": "Black/AA",
  "3": "Native Am.",
  "4": "Hispanic",
  "5": "Asian/PI"
}
)}

function _colorPalette(d3){return(
{

  // ── RACE COLORS ─────────────────────────────────────────────────
  // Consistent across: disparity dot plot, traffic light bars,
  // citation slip race bar, race shift line chart
  race: {
    "White":      "#0d2b6e",  // dark navy
    "Black/AA":   "#c0392b",  // deep red
    "Hispanic":   "#d35400",  // burnt orange
    "Asian/PI":   "#1a8fa0",  // teal
    "Native Am.": "#7d3c98"   // purple
  },

  // ── GENDER COLORS ───────────────────────────────────────────────
  // Consistent across: map pills, citation slip metrics,
  // trend line chart (total/male/female lines)
  gender: {
    "total":  "#1a3a6b",  // navy  — neutral total
    "male":   "#4361ee",  // blue
    "female": "#e63946"   // red
  },

  // ── OUTCOME COLORS ──────────────────────────────────────────────
  // Consistent across: traffic light chart
  // Maps directly to real traffic light colors
  outcome: {
    "Citation":        "#e63946",  // red light
    "Written Warning": "#e8971a",  // amber light
    "Verbal Warning":  "#1faa96"   // green/teal light
  },

  // ── MAP SCHEMES ─────────────────────────────────────────────────
  // D3 interpolator per gender for the choropleth
  mapScheme: {
    "total":  d3.interpolateBlues,
    "male":   d3.interpolatePurples,
    "female": d3.interpolateGreens
  },

  // Plot legend scheme names (must match D3 scheme names)
  mapSchemeName: {
    "total":  "blues",
    "male":   "purples",
    "female": "greens"
  }
}
)}

function _reasonLabels(){return(
{
  "1": "Moving Violation",
  "2": "Equipment",
  "3": "License/Reg",
  "4": "Commercial"
}
)}

function _outcomeLabels(){return(
{
  "1": "Citation",
  "2": "Written Warning",
  "3": "Verbal Warning"
}
)}

function _aggregatedStops(stops2023,agencyCountyMap,raceLabels,reasonLabels,outcomeLabels,populationByCounty){return(
(() => {
  // Use a Map keyed by "COUNTY|RACE|REASON|OUTCOME" to accumulate counts
  const counts = new Map();

  for (const stop of stops2023) {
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

  // Convert Map to flat array of objects
  const rows = [];
  for (const [key, count] of counts) {
    const [county, race, reason, outcome, gender] = key.split("|");
    const pop = populationByCounty.get(county) || 0;
    rows.push({ county, race, reason, outcome, gender, count, pop });
  }

  return rows;
})()
)}

function _aggregateYear(agencyCountyMap,raceLabels,reasonLabels,outcomeLabels,populationByCounty){return(
(stopsData, year) => {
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

  const rows = [];
  for (const [key, count] of counts) {
    const [county, race, reason, outcome, gender] = key.split("|");
    const pop = populationByCounty.get(county) || 0;
    rows.push({ county, race, reason, outcome, gender, count, pop, year });
  }

  return rows;
}
)}

function _aggregatedByYear(aggregateYear,stops2019,stops2020,stops2021,stops2022,stops2023)
{
  const byYear = new Map();

  byYear.set(2019, aggregateYear(stops2019, 2019));
  byYear.set(2020, aggregateYear(stops2020, 2020));
  byYear.set(2021, aggregateYear(stops2021, 2021));
  byYear.set(2022, aggregateYear(stops2022, 2022));
  byYear.set(2023, aggregateYear(stops2023, 2023));

  return byYear;
}


function _countyRatios(aggregatedStops){return(
(() => {
  const totals = new Map();

  for (const row of aggregatedStops) {
    if (!totals.has(row.county)) {
      totals.set(row.county, { county: row.county, total: 0, male: 0, female: 0, pop: row.pop });
    }
    const entry = totals.get(row.county);
    entry.total += row.count;
    if (row.gender === "Male")   entry.male   += row.count;
    if (row.gender === "Female") entry.female += row.count;
  }

  // Convert to ratio per 1,000
  return Array.from(totals.values()).map(d => ({
    county:      d.county,
    total:       d.pop > 0 ? (d.total  / d.pop) * 1000 : 0,
    male:        d.pop > 0 ? (d.male   / d.pop) * 1000 : 0,
    female:      d.pop > 0 ? (d.female / d.pop) * 1000 : 0,
    population:  d.pop
  }));
})()
)}

function _countyRatiosByYear(aggregatedByYear)
{
  const result = new Map();

  for (const [year, stops] of aggregatedByYear) {
    const totals = new Map();

    for (const row of stops) {
      if (!totals.has(row.county)) {
        totals.set(row.county, {
          county: row.county,
          total:  0,
          male:   0,
          female: 0,
          pop:    row.pop
        });
      }
      const entry = totals.get(row.county);
      entry.total += row.count;
      if (row.gender === "Male")   entry.male   += row.count;
      if (row.gender === "Female") entry.female += row.count;
    }

    // Convert to ratios per 1,000
    const ratioMap = new Map();
    for (const [county, d] of totals) {
      ratioMap.set(county, {
        total:      d.pop > 0 ? (d.total  / d.pop) * 1000 : 0,
        male:       d.pop > 0 ? (d.male   / d.pop) * 1000 : 0,
        female:     d.pop > 0 ? (d.female / d.pop) * 1000 : 0,
        population: d.pop
      });
    }

    result.set(year, ratioMap);
  }

  return result;
}


function _statewideTrend(countyRatiosByYear,aggregatedByYear,populationByCounty,d3)
{
  const trend = [];

  for (const [year, ratioMap] of countyRatiosByYear) {
    // Sum all raw stops and population across all counties
    const allStops = aggregatedByYear.get(year);
    const totalPop = Array.from(populationByCounty.values())
      .reduce((a,b) => a+b, 0);

    const totalStops  = d3.sum(allStops, d => d.count);
    const maleStops   = d3.sum(allStops.filter(d => d.gender === "Male"),   d => d.count);
    const femaleStops = d3.sum(allStops.filter(d => d.gender === "Female"), d => d.count);

    trend.push({
      year,
      total:  totalPop > 0 ? (totalStops  / totalPop) * 1000 : 0,
      male:   totalPop > 0 ? (maleStops   / totalPop) * 1000 : 0,
      female: totalPop > 0 ? (femaleStops / totalPop) * 1000 : 0
    });
  }

  return trend.sort((a,b) => a.year - b.year);
}


function _state(html)
{
  const bus = html`<span></span>`;
  const obj = {
    county:      "ALL",
    displayMode: "map-only",
    bus,
    setCounty(val) {
      this.county      = val;
      this.displayMode = "split";
      this.bus.dispatchEvent(new CustomEvent("statechange"));
    },
    showFull() {
      this.displayMode = "full";
      this.bus.dispatchEvent(new CustomEvent("statechange"));
    },
    reset() {
      this.county      = "ALL";
      this.displayMode = "map-only";
      this.bus.dispatchEvent(new CustomEvent("statechange"));
    }
  };
  return obj;
}


function _mapChart(html,colorPalette,d3,ilCounties,countyRatios,state,Plot,invalidation)
{
  const container = html`<div></div>`;
  let genderMode = "total";

  const draw = () => {
    container.innerHTML = "";

    // ── GENDER PILLS ──────────────────────────────────────────────
    const toggleWrap = html`
      <div style="display:flex; gap:6px; margin-bottom:10px; font-family:sans-serif;">
        ${["total","male","female"].map(g => `
          <button
            data-gender="${g}"
            style="
              padding: 5px 14px;
              border-radius: 20px;
              border: 1.5px solid ${g === genderMode
                ? colorPalette.gender[g]
                : "#ddd"};
              background: ${g === genderMode
                ? colorPalette.gender[g]
                : "white"};
              color: ${g === genderMode ? "white" : "#888"};
              font-size: 12px;
              font-family: sans-serif;
              cursor: pointer;
              font-weight: ${g === genderMode ? "bold" : "normal"};
            "
          >${g.charAt(0).toUpperCase() + g.slice(1)}</button>
        `).join("")}
      </div>`;

    toggleWrap.querySelectorAll("button").forEach(btn => {
      btn.addEventListener("click", () => {
        genderMode = btn.dataset.gender;
        draw();
      });
    });
    container.appendChild(toggleWrap);

    // Year label
    const yearLabel = document.createElement("div");
    yearLabel.style.cssText = `
      font-family: monospace; font-size: 13px;
      color: #1a3a6b; font-weight: bold;
      letter-spacing: 2px; margin-bottom: 6px; text-align: center;
    `;
    yearLabel.textContent = "YEAR: 2023";
    container.appendChild(yearLabel);

    const width  = 420;
    const height = 580;

    const svg = d3.create("svg")
      .attr("width", width)
      .attr("height", height)
      .style("cursor", "pointer");

    const projection = d3.geoAlbers()
      .fitSize([width - 40, height - 60], ilCounties);
    const path = d3.geoPath().projection(projection);

    const ratioMap = new Map(
      countyRatios.map(d => [d.county, d[genderMode]])
    );

    const values = countyRatios
      .map(d => d[genderMode])
      .filter(v => v != null && !isNaN(v));

    const colorScale = d3.scaleSequential()
      .domain(d3.extent(values))
      .interpolator(colorPalette.mapScheme[genderMode]);

    svg.selectAll("path.county")
      .data(ilCounties.features)
      .join("path")
      .attr("class", "county")
      .attr("d", path)
      .attr("fill", feature => {
        const name = feature.properties.COUNTY_NAM?.toUpperCase();
        if (name === state.county) return "#f4a261";
        const val  = ratioMap.get(name);
        return val != null ? colorScale(val) : "#ddd";
      })
      .attr("stroke", feature => {
        const name = feature.properties.COUNTY_NAM?.toUpperCase();
        return name === state.county ? "#e76f51" : "#fff";
      })
      .attr("stroke-width", feature => {
        const name = feature.properties.COUNTY_NAM?.toUpperCase();
        return name === state.county ? 2.5 : 0.6;
      })
      .on("click", (event, feature) => {
        const name = feature.properties.COUNTY_NAM?.toUpperCase();
        state.setCounty(name);
      })
      .append("title")
      .text(feature => {
        const name = feature.properties.COUNTY_NAM?.toUpperCase();
        const val  = ratioMap.get(name);
        return val != null
          ? `${feature.properties.COUNTY_NAM}: ${val.toFixed(1)} per 1,000`
          : `${feature.properties.COUNTY_NAM}: No data`;
      });

    const legend = Plot.legend({
      color: {
        type:   "sequential",
        domain: d3.extent(values),
        scheme: colorPalette.mapSchemeName[genderMode],
        label:  `${genderMode.charAt(0).toUpperCase() + genderMode.slice(1)} stops per 1,000`
      },
      width: 240
    });

    container.appendChild(svg.node());
    container.appendChild(legend);
  };

  draw();

  state.bus.addEventListener("statechange", () => {
    const ratioMap = new Map(countyRatios.map(d => [d.county, d[genderMode]]));
    const values   = countyRatios.map(d => d[genderMode]).filter(v => v != null);
    const colorScale = d3.scaleSequential()
      .domain(d3.extent(values))
      .interpolator(colorPalette.mapScheme[genderMode]);

    container.querySelectorAll("path.county").forEach(p => {
      const name = p.__data__?.properties?.COUNTY_NAM?.toUpperCase();
      if (!name) return;
      if (name === state.county) {
        p.setAttribute("fill",         "#f4a261");
        p.setAttribute("stroke",       "#e76f51");
        p.setAttribute("stroke-width", "2.5");
      } else {
        const val = ratioMap.get(name);
        p.setAttribute("fill",         val != null ? colorScale(val) : "#ddd");
        p.setAttribute("stroke",       "#fff");
        p.setAttribute("stroke-width", "0.6");
      }
    });
  });

  invalidation.then(() => state.bus.removeEventListener("statechange", draw));
  return container;
}


function _disparityChart(html,state,agencies,agencyCountyMap,d3,aggregatedStops,colorPalette,invalidation)
{
  const container = html`<div></div>`;

  const draw = () => {
    if (state.displayMode !== "full") return;
    container.innerHTML = "";

    const currentCounty = state.county;
    const isAll = currentCounty === "ALL";

    const relevant = isAll
      ? agencies
      : agencies.filter(a => agencyCountyMap.get(a.id) === currentCounty);

    const popTotals = {
      "White":      d3.sum(relevant, a => +a.white_nh || 0),
      "Black/AA":   d3.sum(relevant, a => +a.black_nh || 0),
      "Hispanic":   d3.sum(relevant, a => +a.latino   || 0),
      "Asian/PI":   d3.sum(relevant, a => +a.asian_nh || 0),
      "Native Am.": d3.sum(relevant, a => +a.aian_nh  || 0)
    };
    const grandPop = Object.values(popTotals).reduce((a,b) => a+b, 0);

    const filtered    = aggregatedStops
      .filter(d => isAll || d.county === currentCounty);
    const totalStops  = d3.sum(filtered, d => d.count);
    const stopsByRace = d3.rollup(
      filtered, v => d3.sum(v, d => d.count), d => d.race
    );

    const races = Object.keys(colorPalette.race);

    const disparityData = races.map(race => {
      const popPct  = grandPop   > 0
        ? (popTotals[race]             / grandPop)   * 100 : 0;
      const stopPct = totalStops > 0
        ? ((stopsByRace.get(race)||0)  / totalStops) * 100 : 0;
      return { race, popPct, stopPct, diff: stopPct - popPct };
    }).sort((a,b) => b.diff - a.diff);

    const margin = { top: 70, right: 220, bottom: 60, left: 150 };
    const width  = 860 - margin.left - margin.right;
    const height = 380 - margin.top  - margin.bottom;

    const svg = d3.create("svg")
      .attr("width",  width  + margin.left + margin.right)
      .attr("height", height + margin.top  + margin.bottom)
      .style("font-family", "sans-serif");

    const g = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const absMax  = d3.max(disparityData, d => Math.abs(d.diff)) * 1.3 || 10;
    const xScale  = d3.scaleLinear().domain([-absMax, absMax]).range([0, width]);
    const yScale  = d3.scaleBand()
      .domain(disparityData.map(d => d.race))
      .range([0, height])
      .padding(0.45);

    // Background zones
    g.append("rect")
      .attr("x", xScale(0)).attr("y", -16)
      .attr("width",  xScale(absMax) - xScale(0))
      .attr("height", height + 16)
      .attr("fill", "#fff5f5").attr("rx", 3);

    g.append("rect")
      .attr("x", 0).attr("y", -16)
      .attr("width",  xScale(0))
      .attr("height", height + 16)
      .attr("fill", "#f0f4ff").attr("rx", 3);

    g.append("text")
      .attr("x", xScale(-absMax * 0.5)).attr("y", -30)
      .attr("text-anchor", "middle")
      .style("font-size", "13px").style("fill", "#4361ee")
      .style("font-weight", "bold")
      .text("◀  UNDERREPRESENTED IN STOPS");

    g.append("text")
      .attr("x", xScale(absMax * 0.5)).attr("y", -30)
      .attr("text-anchor", "middle")
      .style("font-size", "13px").style("fill", "#e63946")
      .style("font-weight", "bold")
      .text("OVERREPRESENTED IN STOPS  ▶");

    g.append("line")
      .attr("x1", xScale(0)).attr("y1", -16)
      .attr("x2", xScale(0)).attr("y2", height + 16)
      .attr("stroke", "#bbb").attr("stroke-width", 2);

    g.append("text")
      .attr("x", xScale(0)).attr("y", height + 36)
      .attr("text-anchor", "middle")
      .style("font-size", "11px").style("fill", "#999")
      .text("PROPORTIONAL  (0%)");

    g.append("g")
      .call(d3.axisBottom(xScale)
        .ticks(6)
        .tickFormat(d => `${d > 0 ? "+" : ""}${d.toFixed(0)}%`)
        .tickSize(-height)
      )
      .attr("transform", `translate(0,${height})`)
      .call(ax => ax.select(".domain").remove())
      .call(ax => ax.selectAll(".tick line")
        .style("stroke", "#e8e8e8").style("stroke-dasharray", "4,4"))
      .call(ax => ax.selectAll(".tick text")
        .style("font-size", "12px").style("fill", "#aaa"));

    for (const d of disparityData) {
      const cy       = yScale(d.race) + yScale.bandwidth() / 2;
      // Use race color from palette — consistent with all other charts
      const dotColor = colorPalette.race[d.race] || "#888";

      g.append("line")
        .attr("x1", xScale(-absMax)).attr("y1", cy)
        .attr("x2", xScale(absMax)).attr("y2", cy)
        .attr("stroke", "#eee").attr("stroke-width", 1.5);

      g.append("line")
        .attr("x1", xScale(0)).attr("y1", cy)
        .attr("x2", xScale(d.diff)).attr("y2", cy)
        .attr("stroke", dotColor).attr("stroke-width", 5).attr("opacity", 0.35);

      g.append("circle")
        .attr("cx", xScale(d.diff)).attr("cy", cy).attr("r", 11)
        .attr("fill", dotColor).attr("stroke", "white").attr("stroke-width", 2)
        .append("title")
        .text(`${d.race}\nPop: ${d.popPct.toFixed(1)}%\nStops: ${d.stopPct.toFixed(1)}%\nDisparity: ${d.diff > 0 ? "+" : ""}${d.diff.toFixed(1)}pp`);

      g.append("text")
        .attr("x", -12).attr("y", cy)
        .attr("text-anchor", "end").attr("dominant-baseline", "central")
        .style("font-size", "14px").style("fill", dotColor)
        .style("font-weight", "bold")
        .text(d.race);

      g.append("text")
        .attr("x", xScale(d.diff) + (d.diff >= 0 ? 18 : -18))
        .attr("y", cy)
        .attr("text-anchor", d.diff >= 0 ? "start" : "end")
        .attr("dominant-baseline", "central")
        .style("font-size", "13px").style("fill", dotColor)
        .style("font-weight", "bold")
        .text(`${d.diff > 0 ? "+" : ""}${d.diff.toFixed(1)}pp`);

      g.append("text")
        .attr("x", width + 16).attr("y", cy - 9)
        .style("font-size", "11px").style("fill", "#888")
        .text(`pop  ${d.popPct.toFixed(1)}%`);

      g.append("text")
        .attr("x", width + 16).attr("y", cy + 9)
        .style("font-size", "12px").style("fill", dotColor)
        .style("font-weight", "bold")
        .text(`stops  ${d.stopPct.toFixed(1)}%`);
    }

    // ── RACE LEGEND ───────────────────────────────────────────────
    const legendG = svg.append("g")
      .attr("transform", `translate(${margin.left}, ${height + margin.top + 20})`);

    legendG.append("text")
      .attr("x", 0).attr("y", 0)
      .style("font-size", "10px").style("fill", "#aaa")
      .text("Race colors are consistent across all charts in this notebook");

    let lx = 0;
    for (const [race, color] of Object.entries(colorPalette.race)) {
      legendG.append("circle")
        .attr("cx", lx + 6).attr("cy", 18)
        .attr("r", 6).attr("fill", color);

      legendG.append("text")
        .attr("x", lx + 16).attr("y", 18)
        .attr("dominant-baseline", "central")
        .style("font-size", "11px").style("fill", "#555")
        .text(race);

      lx += race.length * 7 + 28;
    }

    container.appendChild(svg.node());
  };

  state.bus.addEventListener("statechange", draw);
  invalidation.then(() => state.bus.removeEventListener("statechange", draw));
  return container;
}


function _trafficLightChart(html,state,aggregatedStops,d3,raceLabels,outcomeLabels,colorPalette,invalidation)
{
  const container = html`<div></div>`;

  const draw = () => {
    if (state.displayMode !== "full") return;
    container.innerHTML = "";

    const currentCounty = state.county;
    const isAll = currentCounty === "ALL";

    const filtered = aggregatedStops
      .filter(d => isAll || d.county === currentCounty);

    const raceTotals = d3.rollup(
      filtered, v => d3.sum(v, d => d.count), d => d.race
    );

    const races    = Object.values(raceLabels);
    const outcomes = Object.values(outcomeLabels);

    const rawRollup = new Map(
      d3.rollups(
        filtered,
        v => d3.sum(v, d => d.count),
        d => d.race,
        d => d.outcome
      ).flatMap(([race, outs]) =>
        outs.map(([outcome, count]) => [`${race}|${outcome}`, count])
      )
    );

    const data = races.flatMap(race =>
      outcomes.map(outcome => {
        const count = rawRollup.get(`${race}|${outcome}`) || 0;
        const total = raceTotals.get(race) || 0;
        return {
          race, outcome,
          pct:      total > 0 ? (count / total) * 100 : 0,
          rawCount: count
        };
      })
    );

    const lightConfig = [
      {
        outcome: "Citation",
        color:   colorPalette.outcome["Citation"],
        glow:    "#ff6b6b",
        label:   "CITATION",
        sub:     "Ticket issued — most serious"
      },
      {
        outcome: "Written Warning",
        color:   colorPalette.outcome["Written Warning"],
        glow:    "#ffcc80",
        label:   "WRITTEN WARNING",
        sub:     "Formal written notice"
      },
      {
        outcome: "Verbal Warning",
        color:   colorPalette.outcome["Verbal Warning"],
        glow:    "#80ffe8",
        label:   "VERBAL WARNING",
        sub:     "Let off verbally — least serious"
      }
    ];

    const wrap = document.createElement("div");
    wrap.style.cssText = `
      display: flex; gap: 0; align-items: stretch;
      font-family: sans-serif; max-width: 760px;
      border: 1.5px solid #ddd; border-radius: 12px;
      overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.1);
    `;

    // ── STOPLIGHT HOUSING ─────────────────────────────────────────
    const lightHousing = document.createElement("div");
    lightHousing.style.cssText = `
      background: #1a1a2e; width: 120px; flex-shrink: 0;
      display: flex; flex-direction: column;
      align-items: center; padding: 20px 0 16px;
      border-right: 4px solid #111;
    `;

    lightHousing.innerHTML = `
      <div style="width:18px;height:18px;background:#333;
        border-radius:50%;border:2px solid #555;margin-bottom:12px;"></div>
    `;

    for (const cfg of lightConfig) {
      const outcomeData = data.filter(d => d.outcome === cfg.outcome);
      const avgPct = d3.mean(outcomeData, d => d.pct);

      const lw = document.createElement("div");
      lw.style.cssText = `
        width:100%; display:flex; flex-direction:column;
        align-items:center; padding:14px 0;
        border-bottom:1px solid #2a2a3e;
      `;
      lw.innerHTML = `
        <div style="width:68px;height:68px;background:#111;border-radius:50%;
          border:4px solid #333;display:flex;align-items:center;
          justify-content:center;box-shadow:inset 0 3px 6px rgba(0,0,0,0.6);">
          <div style="width:52px;height:52px;border-radius:50%;
            background:${cfg.color};
            box-shadow:0 0 18px 6px ${cfg.glow}66,
              inset 0 3px 6px rgba(255,255,255,0.25);">
          </div>
        </div>
        <div style="color:${cfg.color};font-size:9px;font-weight:bold;
          letter-spacing:0.5px;margin-top:8px;text-align:center;
          padding:0 6px;line-height:1.4;">${cfg.label}</div>
        <div style="color:#666;font-size:10px;margin-top:4px;">
          ${avgPct.toFixed(1)}% avg
        </div>
      `;
      lightHousing.appendChild(lw);
    }

    const bolt = document.createElement("div");
    bolt.style.cssText = `width:18px;height:18px;background:#333;
      border-radius:50%;border:2px solid #555;margin-top:12px;`;
    lightHousing.appendChild(bolt);
    wrap.appendChild(lightHousing);

    // ── DATA PANELS ───────────────────────────────────────────────
    const dataSide = document.createElement("div");
    dataSide.style.cssText = `flex:1; display:flex; flex-direction:column;`;

    for (const cfg of lightConfig) {
      const outcomeData = data
        .filter(d => d.outcome === cfg.outcome)
        .sort((a,b) => b.pct - a.pct);

      const avgPct = d3.mean(outcomeData, d => d.pct);
      const maxPct = d3.max(outcomeData,  d => d.pct);

      const panel = document.createElement("div");
      panel.style.cssText = `
        flex:1; padding:14px 20px;
        border-bottom:1px solid #f0f0f0; background:white;
      `;

      const header = document.createElement("div");
      header.style.cssText = `
        display:flex; justify-content:space-between;
        align-items:center; margin-bottom:12px;
      `;
      header.innerHTML = `
        <div style="font-size:14px;font-weight:bold;
          color:${cfg.color};letter-spacing:1px;">
          ${cfg.outcome}
        </div>
        <div style="font-size:11px;color:#fff;background:${cfg.color};
          padding:3px 10px;border-radius:12px;font-weight:bold;">
          avg ${avgPct.toFixed(1)}%
        </div>
      `;
      panel.appendChild(header);

      const subLabel = document.createElement("div");
      subLabel.style.cssText = `font-size:11px;color:#888;
        margin-bottom:12px;font-style:italic;`;
      subLabel.textContent = cfg.sub;
      panel.appendChild(subLabel);

      for (const d of outcomeData) {
        // Use race color from palette — consistent with dot plot
        const shade      = colorPalette.race[d.race] || "#333";
        const isHighest  = d.pct === maxPct;
        const barWidth   = maxPct > 0 ? (d.pct / maxPct) * 100 : 0;
        const isAboveAvg = d.pct > avgPct * 1.05;

        const row = document.createElement("div");
        row.style.cssText = `margin-bottom:8px;`;
        row.title = `${d.race}: ${d.pct.toFixed(1)}% (${d.rawCount.toLocaleString()} stops)`;

        row.innerHTML = `
          <div style="display:flex;justify-content:space-between;
            align-items:center;margin-bottom:4px;">
            <span style="font-size:12px;color:${shade};
              font-weight:${isHighest ? "bold" : "500"};">
              ${d.race}
            </span>
            <span style="font-size:12px;font-weight:bold;
              color:${isAboveAvg ? cfg.color : "#bbb"};">
              ${d.pct.toFixed(1)}%${isAboveAvg ? " ▲" : ""}
            </span>
          </div>
          <div style="height:7px;background:#f0f0f0;
            border-radius:4px;overflow:hidden;">
            <div style="height:100%;width:${barWidth}%;
              background:${shade};border-radius:4px;"></div>
          </div>
        `;
        panel.appendChild(row);
      }

      // ── OUTCOME PANEL LEGEND ─────────────────────────────────────
      // Small race color swatches at the bottom of each panel
      const panelLegend = document.createElement("div");
      panelLegend.style.cssText = `
        margin-top: 10px;
        padding-top: 8px;
        border-top: 1px dashed #f0f0f0;
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      `;

      for (const [race, color] of Object.entries(colorPalette.race)) {
        const item = document.createElement("div");
        item.style.cssText = `
          display:flex; align-items:center; gap:4px;
          font-size:9px; color:#666;
        `;
        item.innerHTML = `
          <div style="width:8px;height:8px;background:${color};
            border-radius:50%;flex-shrink:0;"></div>
          ${race}
        `;
        panelLegend.appendChild(item);
      }

      panel.appendChild(panelLegend);
      dataSide.appendChild(panel);
    }

    wrap.appendChild(dataSide);
    container.appendChild(wrap);
  };

  state.bus.addEventListener("statechange", draw);
  invalidation.then(() => state.bus.removeEventListener("statechange", draw));
  return container;
}


function _countyTransition(html,colorPalette,populationByCounty,countyRatios,aggregatedStops,d3,state,invalidation)
{
  const container = html`<div></div>`;

  // The citation slip — hidden until a county is clicked
  const slip = html`<div id="citation-slip" style="
    display: none;
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.5s ease, transform 0.5s ease;
    font-family: 'Courier New', monospace;
    background: #fffdf0;
    border: 1.5px solid #c8b560;
    border-radius: 4px;
    box-shadow: 2px 3px 12px rgba(0,0,0,0.18);
    overflow: hidden;
    max-width: 480px;
    position: relative;
  ">

    <!-- Perforated top edge -->
    <div style="
      height: 14px;
      background: repeating-linear-gradient(
        90deg,
        #fffdf0 0px, #fffdf0 8px,
        #e8d97a 8px, #e8d97a 10px
      );
      border-bottom: 1px dashed #c8b560;
    "></div>

    <!-- Header bar -->
    <div style="
      background: #1a3a6b;
      color: white;
      padding: 10px 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    ">
      <div>
        <div style="font-size:10px;letter-spacing:2px;opacity:0.7;">STATE OF ILLINOIS</div>
        <div style="font-size:13px;font-weight:bold;letter-spacing:1px;">
          UNIFORM TRAFFIC CITATION
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:9px;opacity:0.6;letter-spacing:1px;">CITATION NO.</div>
        <div id="ct-case" style="font-size:13px;font-weight:bold;letter-spacing:2px;">—</div>
      </div>
    </div>

    <!-- Illinois seal strip -->
    <div style="
      background: #f5f0d8;
      border-bottom: 1px solid #c8b560;
      padding: 5px 16px;
      display: flex;
      align-items: center;
      gap: 10px;
    ">
      <div style="
        width: 28px; height: 28px;
        border: 2px solid #1a3a6b;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        color: #1a3a6b;
        flex-shrink: 0;
      ">✦</div>
      <div>
        <div style="font-size:9px;color:#666;letter-spacing:1px;">
          ILLINOIS DEPT. OF TRANSPORTATION — RACIAL PROFILING STUDY
        </div>
        <div style="font-size:9px;color:#666;letter-spacing:1px;">
          REPORTING PERIOD: JANUARY 1 – DECEMBER 31, 2023
        </div>
      </div>
    </div>

    <!-- Form body -->
    <div style="padding: 14px 16px; display:flex; flex-direction:column; gap:10px;">

      <!-- Jurisdiction row -->
      <div style="display:flex; gap:10px;">
        <div style="flex:2;">
          <div style="font-size:8px;color:#888;letter-spacing:1px;margin-bottom:3px;">
            JURISDICTION / COUNTY
          </div>
          <div id="ct-county" style="
            font-size:16px;
            font-weight:bold;
            color:#1a3a6b;
            border-bottom:1px solid #c8b560;
            padding-bottom:3px;
            letter-spacing:1px;
          ">—</div>
        </div>
        <div style="flex:1;">
          <div style="font-size:8px;color:#888;letter-spacing:1px;margin-bottom:3px;">
            POPULATION
          </div>
          <div id="ct-pop" style="
            font-size:13px;
            font-weight:bold;
            color:#333;
            border-bottom:1px solid #c8b560;
            padding-bottom:3px;
          ">—</div>
        </div>
      </div>

      <!-- Divider -->
      <div style="border-top:1px dashed #c8b560;"></div>

      <!-- Stop statistics -->
      <div style="font-size:8px;color:#888;letter-spacing:1px;margin-bottom:2px;">
        STOP STATISTICS — RATE PER 1,000 RESIDENTS
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;">

        <div style="
          background:#f0f4ff;
          border:1px solid #c8d8f0;
          border-radius:3px;
          padding:8px 10px;
          text-align:center;
        ">
          <div style="font-size:8px;color:#666;letter-spacing:1px;margin-bottom:4px;">TOTAL</div>
          <div id="ct-total" style="font-size:18px;font-weight:bold;color:#1a3a6b;">—</div>
          <div style="font-size:7px;color:#999;margin-top:2px;">per 1,000</div>
        </div>

        <div style="
          background:#f0f4ff;
          border:1px solid #c8d8f0;
          border-radius:3px;
          padding:8px 10px;
          text-align:center;
        ">
          <div style="font-size:8px;color:#666;letter-spacing:1px;margin-bottom:4px;">MALE</div>
          <div id="ct-male" style="font-size:18px;font-weight:bold;color:#4361ee;">—</div>
          <div style="font-size:7px;color:#999;margin-top:2px;">per 1,000</div>
        </div>

        <div style="
          background:#fff0f0;
          border:1px solid #f0c8c8;
          border-radius:3px;
          padding:8px 10px;
          text-align:center;
        ">
          <div style="font-size:8px;color:#666;letter-spacing:1px;margin-bottom:4px;">FEMALE</div>
          <div id="ct-female" style="font-size:18px;font-weight:bold;color:#e63946;">—</div>
          <div style="font-size:7px;color:#999;margin-top:2px;">per 1,000</div>
        </div>

      </div>

      <!-- Divider -->
      <div style="border-top:1px dashed #c8b560;"></div>

      <!-- Violation / reason row -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <div>
          <div style="font-size:8px;color:#888;letter-spacing:1px;margin-bottom:3px;">
            TOTAL STOPS RECORDED
          </div>
          <div id="ct-raw" style="
            font-size:14px;
            font-weight:bold;
            color:#333;
            border-bottom:1px solid #c8b560;
            padding-bottom:3px;
          ">—</div>
        </div>
        <div>
          <div style="font-size:8px;color:#888;letter-spacing:1px;margin-bottom:3px;">
            MOST COMMON VIOLATION
          </div>
          <div id="ct-reason" style="
            font-size:12px;
            font-weight:bold;
            color:#333;
            border-bottom:1px solid #c8b560;
            padding-bottom:3px;
          ">—</div>
        </div>
      </div>

      <!-- Divider -->
      <div style="border-top:1px dashed #c8b560;"></div>

      <!-- Race breakdown -->
      <div>
        <div style="font-size:8px;color:#888;letter-spacing:1px;margin-bottom:6px;">
          RACIAL COMPOSITION OF STOPS
        </div>
        <div id="ct-race-bar" style="
          display:flex;
          height:16px;
          border-radius:2px;
          overflow:hidden;
          gap:1px;
          margin-bottom:8px;
        "></div>
        <div id="ct-race-legend" style="
          display:flex;
          gap:10px;
          flex-wrap:wrap;
        "></div>
      </div>

      <!-- Divider -->
      <div style="border-top:1px dashed #c8b560;"></div>

      <!-- Officer / data source line -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
        <div>
          <div style="font-size:8px;color:#888;letter-spacing:1px;margin-bottom:3px;">
            DATA SOURCE
          </div>
          <div style="
            font-size:10px;
            color:#555;
            border-bottom:1px solid #c8b560;
            padding-bottom:3px;
          ">IDOT RACIAL PROFILING APPLICATION</div>
        </div>
        <div>
          <div style="font-size:8px;color:#888;letter-spacing:1px;margin-bottom:3px;">
            DATE ISSUED
          </div>
          <div style="
            font-size:10px;
            color:#555;
            border-bottom:1px solid #c8b560;
            padding-bottom:3px;
          ">2024 — FY2023 REPORT</div>
        </div>
      </div>

      <!-- View racial analysis button styled like a citation checkbox -->
      <div style="
        background:#f5f0d8;
        border:1px solid #c8b560;
        border-radius:3px;
        padding:10px 14px;
        margin-top:4px;
      ">
        <div style="font-size:8px;color:#888;letter-spacing:1px;margin-bottom:8px;">
          ADDITIONAL ANALYSIS REQUESTED
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <div id="ct-checkbox" style="
            width:16px; height:16px;
            border:2px solid #1a3a6b;
            border-radius:2px;
            flex-shrink:0;
            display:flex;
            align-items:center;
            justify-content:center;
            cursor:pointer;
            font-size:12px;
            color:#1a3a6b;
          "></div>
          <div style="font-size:10px;color:#333;line-height:1.4;">
            <strong>RACIAL ANALYSIS BREAKDOWN</strong><br/>
            <span style="color:#666;">
              Stop reason by race + outcome distribution charts
            </span>
          </div>
          <button id="ct-more-btn" style="
            margin-left:auto;
            padding:6px 14px;
            background:#1a3a6b;
            color:white;
            border:none;
            border-radius:3px;
            font-family:'Courier New',monospace;
            font-size:10px;
            letter-spacing:1px;
            cursor:pointer;
            white-space:nowrap;
          ">VIEW ▶</button>
        </div>
      </div>

    </div>

    <!-- Perforated bottom edge -->
    <div style="
      height:14px;
      background: repeating-linear-gradient(
        90deg,
        #fffdf0 0px, #fffdf0 8px,
        #e8d97a 8px, #e8d97a 10px
      );
      border-top:1px dashed #c8b560;
    "></div>

    <!-- Dismiss button -->
    <div style="
      padding:8px 16px;
      background:#f5f0d8;
      border-top:1px solid #c8b560;
      display:flex;
      justify-content:space-between;
      align-items:center;
    ">
      <span style="font-size:9px;color:#888;letter-spacing:1px;">
        CLICK ANOTHER COUNTY TO UPDATE
      </span>
      <button id="ct-dismiss" style="
        padding:5px 14px;
        background:transparent;
        color:#888;
        border:1px solid #c8b560;
        border-radius:3px;
        font-family:'Courier New',monospace;
        font-size:9px;
        letter-spacing:1px;
        cursor:pointer;
      ">DISMISS ✕</button>
    </div>

  </div>`;

  container.appendChild(slip);

  // ── RACE COLORS ────────────────────────────────────────────────────
const raceColors = colorPalette.race;

  // ── POPULATE CITATION SLIP ─────────────────────────────────────────
  const populateSlip = (countyName) => {
    const isAll  = countyName === "ALL";
    const label  = isAll
      ? "ALL COUNTIES"
      : countyName;

    const pop    = isAll ? null : populationByCounty.get(countyName);
    const ratio  = isAll ? null : countyRatios.find(d => d.county === countyName);
    const stops  = aggregatedStops.filter(d => isAll || d.county === countyName);
    const total  = d3.sum(stops, d => d.count);

    const reasonRollup = d3.rollup(stops, v => d3.sum(v, d => d.count), d => d.reason);
    const topReason    = [...reasonRollup.entries()].sort((a,b) => b[1]-a[1])[0]?.[0] || "—";
    const raceRollup   = d3.rollup(stops, v => d3.sum(v, d => d.count), d => d.race);

    // Fill fields
    slip.querySelector("#ct-case").textContent   =
      `IL-${isAll ? "ALL" : countyName.slice(0,3)}-2023`;
    slip.querySelector("#ct-county").textContent  = label;
    slip.querySelector("#ct-pop").textContent     =
      pop ? pop.toLocaleString() : "STATEWIDE";
    slip.querySelector("#ct-total").textContent   =
      ratio ? ratio.total.toFixed(1)  : "—";
    slip.querySelector("#ct-male").textContent    =
      ratio ? ratio.male.toFixed(1)   : "—";
    slip.querySelector("#ct-female").textContent  =
      ratio ? ratio.female.toFixed(1) : "—";
    slip.querySelector("#ct-raw").textContent     = total.toLocaleString();
    slip.querySelector("#ct-reason").textContent  = topReason;

    // Race bar
    const barEl = slip.querySelector("#ct-race-bar");
    const legEl = slip.querySelector("#ct-race-legend");
    barEl.innerHTML = "";
    legEl.innerHTML = "";

    const raceOrder = ["White","Black/AA","Hispanic","Asian/PI","Native Am."];
    for (const race of raceOrder) {
      const count = raceRollup.get(race) || 0;
      const pct   = total > 0 ? (count / total) * 100 : 0;
      const color = raceColors[race];

      const seg = document.createElement("div");
      seg.title = `${race}: ${pct.toFixed(1)}%`;
      seg.style.cssText =
        `width:${pct}%;background:${color};height:100%;min-width:2px;`;
      barEl.appendChild(seg);

      const leg = document.createElement("div");
      leg.style.cssText = `
        display:flex; align-items:center; gap:4px;
        font-size:9px; color:#555;
        font-family:'Courier New',monospace;
      `;
      leg.innerHTML = `
        <div style="
          width:8px;height:8px;
          background:${color};
          border-radius:1px;
          flex-shrink:0;
        "></div>
        ${race} ${pct.toFixed(1)}%
      `;
      legEl.appendChild(leg);
    }

    // Checkbox + VIEW button
    const checkbox = slip.querySelector("#ct-checkbox");
    const moreBtn  = slip.querySelector("#ct-more-btn");
    checkbox.textContent = "";

    moreBtn.onclick = () => {
      // Tick the checkbox visually
      checkbox.textContent = "✓";
      moreBtn.textContent  = "LOADING...";
      moreBtn.style.opacity = "0.6";
      // Small delay so the tick registers visually before charts render
      setTimeout(() => { state.showFull(); }, 200);
    };

    // Dismiss
    slip.querySelector("#ct-dismiss").onclick = () => {
      slip.style.opacity   = "0";
      slip.style.transform = "translateY(40px)";
      setTimeout(() => {
        slip.style.display = "none";
        state.reset();
      }, 500);
    };
  };

  // ── SHOW / HIDE SLIP ──────────────────────────────────────────────
  const update = () => {
    if (state.displayMode === "map-only") {
      // Hide slip
      slip.style.opacity   = "0";
      slip.style.transform = "translateY(40px)";
      setTimeout(() => { slip.style.display = "none"; }, 500);

    } else if (state.displayMode === "split" || state.displayMode === "full") {
      // Populate then slide up
      populateSlip(state.county);
      slip.style.display = "block";
      setTimeout(() => {
        slip.style.opacity   = "1";
        slip.style.transform = "translateY(0)";
      }, 30);

      // Reset the VIEW button if we came back from full
      const moreBtn = slip.querySelector("#ct-more-btn");
      if (state.displayMode === "split") {
        moreBtn.textContent  = "VIEW ▶";
        moreBtn.style.opacity = "1";
      }
    }
  };

  state.bus.addEventListener("statechange", update);
  invalidation.then(() => state.bus.removeEventListener("statechange", update));

  return container;
}


function _comparisonKey(comparisonCounty){return(
comparisonCounty === "ALL — Statewide" ? "ALL" : comparisonCounty
)}

function _comparisonData(comparisonKey,aggregatedByYear,populationByCounty,d3,raceLabels)
{
  const years = [2019, 2020, 2021, 2022, 2023];
  const isAll = comparisonKey === "ALL";

  // ── CHART A DATA: overall stop rate per year ───────────────────
  // One row per year — total, male, female rates
    const trendRows = years.map(yr => {
    const yrStops  = aggregatedByYear.get(yr) || [];
    const filtered = yrStops.filter(d => isAll || d.county === comparisonKey);
    const totalPop = isAll
      ? Array.from(populationByCounty.values()).reduce((a,b) => a+b, 0)
      : populationByCounty.get(comparisonKey) || 0;

    const total  = d3.sum(filtered, d => d.count);
    const male   = d3.sum(filtered.filter(d => d.gender === "Male"),   d => d.count);
    const female = d3.sum(filtered.filter(d => d.gender === "Female"), d => d.count);

    return {
      yr,                // ← was accidentally "year" before
      total:    totalPop > 0 ? (total  / totalPop) * 1000 : 0,
      male:     totalPop > 0 ? (male   / totalPop) * 1000 : 0,
      female:   totalPop > 0 ? (female / totalPop) * 1000 : 0,
      rawTotal: total
    };
  });

  // ── STATEWIDE COMPARISON LINE ──────────────────────────────────
  // Always compute statewide so we can overlay it on the county line
  const statewideRows = years.map(yr => {
    const yrStops = aggregatedByYear.get(yr) || [];
    const totalPop = Array.from(populationByCounty.values()).reduce((a,b) => a+b, 0);
    const total    = d3.sum(yrStops, d => d.count);
    return {
      yr,
      total: totalPop > 0 ? (total / totalPop) * 1000 : 0
    };
  });

  // ── CHART B DATA: race composition per year ────────────────────
  // One row per year+race combination
  const raceRows = [];
  for (const yr of years) {
    const yrStops  = aggregatedByYear.get(yr) || [];
    const filtered = yrStops.filter(d => isAll || d.county === comparisonKey);
    const totalStops = d3.sum(filtered, d => d.count);

    const raceRollup = d3.rollup(
      filtered, v => d3.sum(v, d => d.count), d => d.race
    );

    for (const race of Object.values(raceLabels)) {
      const count = raceRollup.get(race) || 0;
      raceRows.push({
        yr,
        race,
        count,
        pct: totalStops > 0 ? (count / totalStops) * 100 : 0
      });
    }
  }

  return { trendRows, statewideRows, raceRows };
}


function _trendLineChart(comparisonData,comparisonKey,d3,colorPalette)
{
  const { trendRows, statewideRows } = comparisonData;
  const isAll  = comparisonKey === "ALL";
  const years  = [2019, 2020, 2021, 2022, 2023];

  const margin = { top: 50, right: 180, bottom: 80, left: 70 };
  const width  = 700 - margin.left - margin.right;
  const height = 320 - margin.top  - margin.bottom;

  const svg = d3.create("svg")
    .attr("width",  width  + margin.left + margin.right)
    .attr("height", height + margin.top  + margin.bottom)
    .style("font-family", "sans-serif");

  const g = svg.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  const xScale = d3.scaleLinear().domain([2019, 2023]).range([0, width]);
  const allVals = [
    ...trendRows.flatMap(d => [d.total, d.male, d.female]),
    ...statewideRows.map(d => d.total)
  ].filter(v => v > 0);

  const yScale = d3.scaleLinear()
    .domain([0, d3.max(allVals) * 1.15])
    .range([height, 0]);

  // Gridlines
  g.append("g")
    .call(d3.axisLeft(yScale).ticks(5).tickSize(-width))
    .call(ax => ax.select(".domain").remove())
    .call(ax => ax.selectAll(".tick line")
      .style("stroke", "#f0f0f0").style("stroke-dasharray", "3,3"))
    .call(ax => ax.selectAll(".tick text")
      .style("font-size", "12px").style("fill", "#aaa"));

  g.append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -height / 2).attr("y", -52)
    .attr("text-anchor", "middle")
    .style("font-size", "11px").style("fill", "#aaa")
    .text("Stops per 1,000 residents");

  // COVID band
  g.append("rect")
    .attr("x",      xScale(2019.8)).attr("y", 0)
    .attr("width",  xScale(2021.2) - xScale(2019.8))
    .attr("height", height).attr("fill", "#f5f5f5");

  g.append("text")
    .attr("x", xScale(2020.5)).attr("y", 12)
    .attr("text-anchor", "middle")
    .style("font-size", "10px").style("fill", "#ccc")
    .text("COVID-19");

  const makeLine = d3.line()
    .x(d => xScale(d.yr))
    .y(d => yScale(d.val))
    .curve(d3.curveMonotoneX);

  // Statewide comparison line
  if (!isAll) {
    const statePts = statewideRows.map(d => ({ yr: d.yr, val: d.total }));
    g.append("path")
      .datum(statePts)
      .attr("d", makeLine)
      .attr("fill", "none")
      .attr("stroke", "#ccc")
      .attr("stroke-width", 1.5)
      .attr("stroke-dasharray", "4,4");

    const last = statePts[statePts.length - 1];
    g.append("text")
      .attr("x", xScale(last.yr) + 8).attr("y", yScale(last.val))
      .attr("dominant-baseline", "central")
      .style("font-size", "11px").style("fill", "#bbb")
      .text(`IL avg ${last.val.toFixed(1)}`);
  }

  // Gender lines — use colorPalette.gender
  const lineConfigs = [
    { key: "total",  dash: "none", width: 2.5 },
    { key: "male",   dash: "6,3",  width: 1.5 },
    { key: "female", dash: "3,3",  width: 1.5 }
  ];

  for (const cfg of lineConfigs) {
    const color = colorPalette.gender[cfg.key];
    const pts   = trendRows.map(d => ({ yr: d.yr, val: d[cfg.key] }));

    g.append("path")
      .datum(pts)
      .attr("d", makeLine)
      .attr("fill",             "none")
      .attr("stroke",           color)
      .attr("stroke-width",     cfg.width)
      .attr("stroke-dasharray", cfg.dash);

    g.selectAll(`.dot-${cfg.key}`)
      .data(pts)
      .join("circle")
      .attr("class", `dot-${cfg.key}`)
      .attr("cx", d => xScale(d.yr))
      .attr("cy", d => yScale(d.val))
      .attr("r",  4)
      .attr("fill",   color)
      .attr("stroke", "white")
      .attr("stroke-width", 1.5)
      .append("title")
      .text(d => `${cfg.key} ${d.yr}: ${d.val.toFixed(1)} per 1,000`);

    const last = pts[pts.length - 1];
    g.append("text")
      .attr("x", xScale(last.yr) + 8).attr("y", yScale(last.val))
      .attr("dominant-baseline", "central")
      .style("font-size", "11px")
      .style("fill", color)
      .style("font-weight", "bold")
      .text(`${cfg.key.charAt(0).toUpperCase() + cfg.key.slice(1)} ${last.val.toFixed(1)}`);
  }

  // X axis
  g.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale)
      .tickValues(years).tickFormat(d => d).tickSize(6))
    .call(ax => ax.select(".domain").style("stroke", "#ddd"))
    .call(ax => ax.selectAll(".tick text")
      .style("font-size", "13px").style("fill", "#555"));

  // Title
  svg.append("text")
    .attr("x", margin.left + width / 2).attr("y", 20)
    .attr("text-anchor", "middle")
    .style("font-size", "14px").style("font-weight", "bold")
    .style("fill", "#1a3a6b")
    .text(isAll
      ? "Statewide Stop Rate 2019–2023"
      : `${comparisonKey} County vs Statewide Average 2019–2023`
    );

  // ── GENDER LEGEND ─────────────────────────────────────────────
  const legendG = svg.append("g")
    .attr("transform", `translate(${margin.left}, ${height + margin.top + 30})`);

  const legendItems = [
    { key: "total",  label: "Total",  dash: "none" },
    { key: "male",   label: "Male",   dash: "6,3" },
    { key: "female", label: "Female", dash: "3,3" }
  ];

  if (!isAll) {
    legendItems.push({ key: null, label: "IL Statewide avg", dash: "4,4", color: "#ccc" });
  }

  let lx = 0;
  for (const item of legendItems) {
    const color = item.color || colorPalette.gender[item.key];

    // Line swatch
    legendG.append("line")
      .attr("x1", lx).attr("y1", 6)
      .attr("x2", lx + 24).attr("y2", 6)
      .attr("stroke",           color)
      .attr("stroke-width",     2)
      .attr("stroke-dasharray", item.dash);

    legendG.append("text")
      .attr("x", lx + 28).attr("y", 6)
      .attr("dominant-baseline", "central")
      .style("font-size", "11px").style("fill", "#555")
      .text(item.label);

    lx += item.label.length * 7 + 44;
  }

  return svg.node();
}


function _raceShiftChart(comparisonData,colorPalette,comparisonKey,d3)
{
  const { raceRows } = comparisonData;
  const years = [2019, 2020, 2021, 2022, 2023];
  const races = Object.keys(colorPalette.race);
  const isAll = comparisonKey === "ALL";

  const margin = { top: 50, right: 180, bottom: 80, left: 70 };
  const width  = 700 - margin.left - margin.right;
  const height = 340 - margin.top  - margin.bottom;

  const svg = d3.create("svg")
    .attr("width",  width  + margin.left + margin.right)
    .attr("height", height + margin.top  + margin.bottom)
    .style("font-family", "sans-serif");

  const g = svg.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  const xScale = d3.scaleLinear().domain([2019, 2023]).range([0, width]);
  const yScale = d3.scaleLinear().domain([0, 100]).range([height, 0]);

  // Gridlines
  g.append("g")
    .call(d3.axisLeft(yScale)
      .ticks(5).tickFormat(d => `${d}%`).tickSize(-width))
    .call(ax => ax.select(".domain").remove())
    .call(ax => ax.selectAll(".tick line")
      .style("stroke", "#f0f0f0").style("stroke-dasharray", "3,3"))
    .call(ax => ax.selectAll(".tick text")
      .style("font-size", "12px").style("fill", "#aaa"));

  g.append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -height / 2).attr("y", -52)
    .attr("text-anchor", "middle")
    .style("font-size", "11px").style("fill", "#aaa")
    .text("% of total stops");

  // COVID band
  g.append("rect")
    .attr("x",      xScale(2019.8)).attr("y", 0)
    .attr("width",  xScale(2021.2) - xScale(2019.8))
    .attr("height", height).attr("fill", "#f5f5f5");

  g.append("text")
    .attr("x", xScale(2020.5)).attr("y", 12)
    .attr("text-anchor", "middle")
    .style("font-size", "10px").style("fill", "#ccc")
    .text("COVID-19");

  const makeLine = d3.line()
    .x(d => xScale(d.yr))
    .y(d => yScale(d.pct))
    .curve(d3.curveMonotoneX);

  for (const race of races) {
    const pts   = raceRows.filter(d => d.race === race);
    const color = colorPalette.race[race];

    g.append("path")
      .datum(pts)
      .attr("d", makeLine)
      .attr("fill", "none")
      .attr("stroke", color)
      .attr("stroke-width", 2);

    g.selectAll(`.dot-${race.replace(/[^a-z]/gi,"_")}`)
      .data(pts)
      .join("circle")
      .attr("cx", d => xScale(d.yr))
      .attr("cy", d => yScale(d.pct))
      .attr("r",  4)
      .attr("fill",   color)
      .attr("stroke", "white")
      .attr("stroke-width", 1.5)
      .append("title")
      .text(d => `${race} ${d.yr}: ${d.pct.toFixed(1)}% (${d.count.toLocaleString()} stops)`);

    const last  = pts[pts.length - 1];
    const first = pts[0];

    g.append("text")
      .attr("x", xScale(last.yr) + 8).attr("y", yScale(last.pct))
      .attr("dominant-baseline", "central")
      .style("font-size", "11px").style("fill", color)
      .style("font-weight", "bold")
      .text(`${race} ${last.pct.toFixed(1)}%`);

    g.append("text")
      .attr("x", xScale(first.yr) - 8).attr("y", yScale(first.pct))
      .attr("text-anchor", "end").attr("dominant-baseline", "central")
      .style("font-size", "10px").style("fill", color).style("opacity", 0.6)
      .text(`${first.pct.toFixed(1)}%`);
  }

  // X axis
  g.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale)
      .tickValues(years).tickFormat(d => d).tickSize(6))
    .call(ax => ax.select(".domain").style("stroke", "#ddd"))
    .call(ax => ax.selectAll(".tick text")
      .style("font-size", "13px").style("fill", "#555"));

  // Title
  svg.append("text")
    .attr("x", margin.left + width / 2).attr("y", 20)
    .attr("text-anchor", "middle")
    .style("font-size", "14px").style("font-weight", "bold")
    .style("fill", "#1a3a6b")
    .text(isAll
      ? "Racial Composition of Stops — Statewide 2019–2023"
      : `Racial Composition of Stops — ${comparisonKey} County 2019–2023`
    );

  // ── RACE LEGEND ───────────────────────────────────────────────
  const legendG = svg.append("g")
    .attr("transform", `translate(${margin.left}, ${height + margin.top + 30})`);

  let lx = 0;
  for (const [race, color] of Object.entries(colorPalette.race)) {
    legendG.append("circle")
      .attr("cx", lx + 6).attr("cy", 6).attr("r", 6)
      .attr("fill", color);

    legendG.append("text")
      .attr("x", lx + 16).attr("y", 6)
      .attr("dominant-baseline", "central")
      .style("font-size", "11px").style("fill", "#555")
      .text(race);

    lx += race.length * 7 + 28;
  }

  return svg.node();
}


export default function define(runtime, observer) {
  const main = runtime.module();
  main.variable(observer()).define(["htl"], _1);
  main.variable(observer()).define(["htl"], _2);
  main.variable(observer()).define(["htl"], _3);
  main.variable(observer()).define(["htl"], _4);
  main.variable(observer()).define(["htl"], _5);
  main.variable(observer()).define(["htl"], _6);
  main.variable(observer()).define(["htl"], _7);
  main.variable(observer()).define(["html","mapChart","countyTransition","disparityChart","trafficLightChart","state","invalidation"], _8);
  main.variable(observer()).define(["html","comparisonCounty","comparisonKey","trendLineChart","raceShiftChart"], _9);
  main.variable(observer("viewof comparisonCounty")).define("viewof comparisonCounty", ["Inputs","countyRatiosByYear"], _comparisonCounty);
  main.variable(observer("comparisonCounty")).define("comparisonCounty", ["Generators", "viewof comparisonCounty"], (G, _) => G.input(_));
  main.variable(observer("client")).define("client", ["DuckDBClient"], _client);
  main.variable(observer("stops2023")).define("stops2023", ["client"], _stops2023);
  main.variable(observer("stops2022")).define("stops2022", ["client"], _stops2022);
  main.variable(observer("stops2021")).define("stops2021", ["client"], _stops2021);
  main.variable(observer("stops2020")).define("stops2020", ["client"], _stops2020);
  main.variable(observer("stops2019")).define("stops2019", ["client"], _stops2019);
  main.variable(observer("agencyData")).define("agencyData", ["client"], _agencyData);
  main.variable(observer("agencies")).define("agencies", ["client"], _agencies);
  main.variable(observer("ilCounties")).define("ilCounties", ["d3"], _ilCounties);
  main.variable(observer("agencyCountyMap")).define("agencyCountyMap", ["agencies"], _agencyCountyMap);
  main.variable(observer("populationByCounty")).define("populationByCounty", ["agencies","agencyCountyMap"], _populationByCounty);
  main.variable(observer("raceLabels")).define("raceLabels", _raceLabels);
  main.variable(observer("colorPalette")).define("colorPalette", ["d3"], _colorPalette);
  main.variable(observer("reasonLabels")).define("reasonLabels", _reasonLabels);
  main.variable(observer("outcomeLabels")).define("outcomeLabels", _outcomeLabels);
  main.variable(observer("aggregatedStops")).define("aggregatedStops", ["stops2023","agencyCountyMap","raceLabels","reasonLabels","outcomeLabels","populationByCounty"], _aggregatedStops);
  main.variable(observer("aggregateYear")).define("aggregateYear", ["agencyCountyMap","raceLabels","reasonLabels","outcomeLabels","populationByCounty"], _aggregateYear);
  main.variable(observer("aggregatedByYear")).define("aggregatedByYear", ["aggregateYear","stops2019","stops2020","stops2021","stops2022","stops2023"], _aggregatedByYear);
  main.variable(observer("countyRatios")).define("countyRatios", ["aggregatedStops"], _countyRatios);
  main.variable(observer("countyRatiosByYear")).define("countyRatiosByYear", ["aggregatedByYear"], _countyRatiosByYear);
  main.variable(observer("statewideTrend")).define("statewideTrend", ["countyRatiosByYear","aggregatedByYear","populationByCounty","d3"], _statewideTrend);
  main.variable(observer("state")).define("state", ["html"], _state);
  main.variable(observer("mapChart")).define("mapChart", ["html","colorPalette","d3","ilCounties","countyRatios","state","Plot","invalidation"], _mapChart);
  main.variable(observer("disparityChart")).define("disparityChart", ["html","state","agencies","agencyCountyMap","d3","aggregatedStops","colorPalette","invalidation"], _disparityChart);
  main.variable(observer("trafficLightChart")).define("trafficLightChart", ["html","state","aggregatedStops","d3","raceLabels","outcomeLabels","colorPalette","invalidation"], _trafficLightChart);
  main.variable(observer("countyTransition")).define("countyTransition", ["html","colorPalette","populationByCounty","countyRatios","aggregatedStops","d3","state","invalidation"], _countyTransition);
  main.variable(observer("comparisonKey")).define("comparisonKey", ["comparisonCounty"], _comparisonKey);
  main.variable(observer("comparisonData")).define("comparisonData", ["comparisonKey","aggregatedByYear","populationByCounty","d3","raceLabels"], _comparisonData);
  main.variable(observer("trendLineChart")).define("trendLineChart", ["comparisonData","comparisonKey","d3","colorPalette"], _trendLineChart);
  main.variable(observer("raceShiftChart")).define("raceShiftChart", ["comparisonData","colorPalette","comparisonKey","d3"], _raceShiftChart);
  return main;
}
