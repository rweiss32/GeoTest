'use strict';

// ============================================================
// COUNTRY DATA  –  ISO 3166-1 numeric id → { name, continent }
// ============================================================
const COUNTRIES_DATA = {
  // ── AFRICA ──────────────────────────────────────────────
   12: { name: 'Algeria',                    continent: 'Africa' },
   24: { name: 'Angola',                     continent: 'Africa' },
  204: { name: 'Benin',                      continent: 'Africa' },
   72: { name: 'Botswana',                   continent: 'Africa' },
  854: { name: 'Burkina Faso',               continent: 'Africa' },
  108: { name: 'Burundi',                    continent: 'Africa' },
  120: { name: 'Cameroon',                   continent: 'Africa' },
  132: { name: 'Cape Verde',                 continent: 'Africa' },
  140: { name: 'Central African Republic',   continent: 'Africa' },
  148: { name: 'Chad',                       continent: 'Africa' },
  174: { name: 'Comoros',                    continent: 'Africa' },
  178: { name: 'Republic of the Congo',      continent: 'Africa' },
  180: { name: 'DR Congo',                   continent: 'Africa' },
  262: { name: 'Djibouti',                   continent: 'Africa' },
  818: { name: 'Egypt',                      continent: 'Africa' },
  226: { name: 'Equatorial Guinea',          continent: 'Africa' },
  232: { name: 'Eritrea',                    continent: 'Africa' },
  231: { name: 'Ethiopia',                   continent: 'Africa' },
  266: { name: 'Gabon',                      continent: 'Africa' },
  270: { name: 'Gambia',                     continent: 'Africa' },
  288: { name: 'Ghana',                      continent: 'Africa' },
  324: { name: 'Guinea',                     continent: 'Africa' },
  624: { name: 'Guinea-Bissau',              continent: 'Africa' },
  384: { name: 'Ivory Coast',                continent: 'Africa' },
  404: { name: 'Kenya',                      continent: 'Africa' },
  426: { name: 'Lesotho',                    continent: 'Africa' },
  430: { name: 'Liberia',                    continent: 'Africa' },
  434: { name: 'Libya',                      continent: 'Africa' },
  450: { name: 'Madagascar',                 continent: 'Africa' },
  454: { name: 'Malawi',                     continent: 'Africa' },
  466: { name: 'Mali',                       continent: 'Africa' },
  478: { name: 'Mauritania',                 continent: 'Africa' },
  480: { name: 'Mauritius',                  continent: 'Africa' },
  504: { name: 'Morocco',                    continent: 'Africa' },
  508: { name: 'Mozambique',                 continent: 'Africa' },
  516: { name: 'Namibia',                    continent: 'Africa' },
  562: { name: 'Niger',                      continent: 'Africa' },
  566: { name: 'Nigeria',                    continent: 'Africa' },
  646: { name: 'Rwanda',                     continent: 'Africa' },
  678: { name: 'São Tomé and Príncipe',      continent: 'Africa' },
  686: { name: 'Senegal',                    continent: 'Africa' },
  694: { name: 'Sierra Leone',               continent: 'Africa' },
  706: { name: 'Somalia',                    continent: 'Africa' },
  710: { name: 'South Africa',               continent: 'Africa' },
  728: { name: 'South Sudan',                continent: 'Africa' },
  729: { name: 'Sudan',                      continent: 'Africa' },
  748: { name: 'Eswatini',                   continent: 'Africa' },
  834: { name: 'Tanzania',                   continent: 'Africa' },
  768: { name: 'Togo',                       continent: 'Africa' },
  788: { name: 'Tunisia',                    continent: 'Africa' },
  800: { name: 'Uganda',                     continent: 'Africa' },
  732: { name: 'Western Sahara',             continent: 'Africa' },
  894: { name: 'Zambia',                     continent: 'Africa' },
  716: { name: 'Zimbabwe',                   continent: 'Africa' },

  // ── ASIA ─────────────────────────────────────────────────
    4: { name: 'Afghanistan',               continent: 'Asia' },
   51: { name: 'Armenia',                   continent: 'Asia' },
   31: { name: 'Azerbaijan',                continent: 'Asia' },
   48: { name: 'Bahrain',                   continent: 'Asia' },
   50: { name: 'Bangladesh',                continent: 'Asia' },
   64: { name: 'Bhutan',                    continent: 'Asia' },
   96: { name: 'Brunei',                    continent: 'Asia' },
  116: { name: 'Cambodia',                  continent: 'Asia' },
  156: { name: 'China',                     continent: 'Asia' },
  268: { name: 'Georgia',                   continent: 'Asia' },
  356: { name: 'India',                     continent: 'Asia' },
  360: { name: 'Indonesia',                 continent: 'Asia' },
  364: { name: 'Iran',                      continent: 'Asia' },
  368: { name: 'Iraq',                      continent: 'Asia' },
  376: { name: 'Israel',                    continent: 'Asia' },
  392: { name: 'Japan',                     continent: 'Asia' },
  400: { name: 'Jordan',                    continent: 'Asia' },
  398: { name: 'Kazakhstan',                continent: 'Asia' },
  414: { name: 'Kuwait',                    continent: 'Asia' },
  417: { name: 'Kyrgyzstan',                continent: 'Asia' },
  418: { name: 'Laos',                      continent: 'Asia' },
  422: { name: 'Lebanon',                   continent: 'Asia' },
  458: { name: 'Malaysia',                  continent: 'Asia' },
  462: { name: 'Maldives',                  continent: 'Asia' },
  496: { name: 'Mongolia',                  continent: 'Asia' },
  104: { name: 'Myanmar',                   continent: 'Asia' },
  524: { name: 'Nepal',                     continent: 'Asia' },
  408: { name: 'North Korea',               continent: 'Asia' },
  512: { name: 'Oman',                      continent: 'Asia' },
  586: { name: 'Pakistan',                  continent: 'Asia' },
  608: { name: 'Philippines',               continent: 'Asia' },
  634: { name: 'Qatar',                     continent: 'Asia' },
  682: { name: 'Saudi Arabia',              continent: 'Asia' },
  702: { name: 'Singapore',                 continent: 'Asia' },
  410: { name: 'South Korea',               continent: 'Asia' },
  144: { name: 'Sri Lanka',                 continent: 'Asia' },
  760: { name: 'Syria',                     continent: 'Asia' },
  158: { name: 'Taiwan',                    continent: 'Asia' },
  762: { name: 'Tajikistan',                continent: 'Asia' },
  764: { name: 'Thailand',                  continent: 'Asia' },
  626: { name: 'Timor-Leste',               continent: 'Asia' },
  792: { name: 'Turkey',                    continent: 'Asia' },
  795: { name: 'Turkmenistan',              continent: 'Asia' },
  784: { name: 'United Arab Emirates',      continent: 'Asia' },
  860: { name: 'Uzbekistan',                continent: 'Asia' },
  704: { name: 'Vietnam',                   continent: 'Asia' },
  887: { name: 'Yemen',                     continent: 'Asia' },

  // ── EUROPE ───────────────────────────────────────────────
    8: { name: 'Albania',                   continent: 'Europe' },
   20: { name: 'Andorra',                   continent: 'Europe' },
   40: { name: 'Austria',                   continent: 'Europe' },
  112: { name: 'Belarus',                   continent: 'Europe' },
   56: { name: 'Belgium',                   continent: 'Europe' },
   70: { name: 'Bosnia and Herzegovina',    continent: 'Europe' },
  100: { name: 'Bulgaria',                  continent: 'Europe' },
  191: { name: 'Croatia',                   continent: 'Europe' },
  196: { name: 'Cyprus',                    continent: 'Europe' },
  203: { name: 'Czech Republic',            continent: 'Europe' },
  208: { name: 'Denmark',                   continent: 'Europe' },
  233: { name: 'Estonia',                   continent: 'Europe' },
  246: { name: 'Finland',                   continent: 'Europe' },
  250: { name: 'France',                    continent: 'Europe' },
  276: { name: 'Germany',                   continent: 'Europe' },
  300: { name: 'Greece',                    continent: 'Europe' },
  348: { name: 'Hungary',                   continent: 'Europe' },
  352: { name: 'Iceland',                   continent: 'Europe' },
  372: { name: 'Ireland',                   continent: 'Europe' },
  380: { name: 'Italy',                     continent: 'Europe' },
  383: { name: 'Kosovo',                    continent: 'Europe' },
  428: { name: 'Latvia',                    continent: 'Europe' },
  438: { name: 'Liechtenstein',             continent: 'Europe' },
  440: { name: 'Lithuania',                 continent: 'Europe' },
  442: { name: 'Luxembourg',                continent: 'Europe' },
  470: { name: 'Malta',                     continent: 'Europe' },
  498: { name: 'Moldova',                   continent: 'Europe' },
  492: { name: 'Monaco',                    continent: 'Europe' },
  499: { name: 'Montenegro',                continent: 'Europe' },
  528: { name: 'Netherlands',               continent: 'Europe' },
  807: { name: 'North Macedonia',           continent: 'Europe' },
  578: { name: 'Norway',                    continent: 'Europe' },
  616: { name: 'Poland',                    continent: 'Europe' },
  620: { name: 'Portugal',                  continent: 'Europe' },
  642: { name: 'Romania',                   continent: 'Europe' },
  643: { name: 'Russia',                    continent: 'Europe' },
  674: { name: 'San Marino',                continent: 'Europe' },
  688: { name: 'Serbia',                    continent: 'Europe' },
  703: { name: 'Slovakia',                  continent: 'Europe' },
  705: { name: 'Slovenia',                  continent: 'Europe' },
  724: { name: 'Spain',                     continent: 'Europe' },
  752: { name: 'Sweden',                    continent: 'Europe' },
  756: { name: 'Switzerland',               continent: 'Europe' },
  804: { name: 'Ukraine',                   continent: 'Europe' },
  826: { name: 'United Kingdom',            continent: 'Europe' },

  // ── NORTH AMERICA ────────────────────────────────────────
   28: { name: 'Antigua and Barbuda',        continent: 'North America' },
   44: { name: 'Bahamas',                    continent: 'North America' },
   52: { name: 'Barbados',                   continent: 'North America' },
   84: { name: 'Belize',                     continent: 'North America' },
  124: { name: 'Canada',                     continent: 'North America' },
  188: { name: 'Costa Rica',                 continent: 'North America' },
  192: { name: 'Cuba',                       continent: 'North America' },
  212: { name: 'Dominica',                   continent: 'North America' },
  214: { name: 'Dominican Republic',         continent: 'North America' },
  222: { name: 'El Salvador',                continent: 'North America' },
  308: { name: 'Grenada',                    continent: 'North America' },
  304: { name: 'Greenland',                  continent: 'North America' },
  320: { name: 'Guatemala',                  continent: 'North America' },
  332: { name: 'Haiti',                      continent: 'North America' },
  340: { name: 'Honduras',                   continent: 'North America' },
  388: { name: 'Jamaica',                    continent: 'North America' },
  484: { name: 'Mexico',                     continent: 'North America' },
  558: { name: 'Nicaragua',                  continent: 'North America' },
  591: { name: 'Panama',                     continent: 'North America' },
  659: { name: 'Saint Kitts and Nevis',      continent: 'North America' },
  662: { name: 'Saint Lucia',                continent: 'North America' },
  670: { name: 'Saint Vincent and the Grenadines', continent: 'North America' },
  780: { name: 'Trinidad and Tobago',        continent: 'North America' },
  840: { name: 'United States',              continent: 'North America' },

  // ── SOUTH AMERICA ────────────────────────────────────────
   32: { name: 'Argentina',  continent: 'South America' },
   68: { name: 'Bolivia',    continent: 'South America' },
   76: { name: 'Brazil',     continent: 'South America' },
  152: { name: 'Chile',      continent: 'South America' },
  170: { name: 'Colombia',   continent: 'South America' },
  218: { name: 'Ecuador',    continent: 'South America' },
  328: { name: 'Guyana',     continent: 'South America' },
  600: { name: 'Paraguay',   continent: 'South America' },
  604: { name: 'Peru',       continent: 'South America' },
  740: { name: 'Suriname',   continent: 'South America' },
  858: { name: 'Uruguay',    continent: 'South America' },
  862: { name: 'Venezuela',  continent: 'South America' },

  // ── OCEANIA ──────────────────────────────────────────────
   36: { name: 'Australia',         continent: 'Oceania' },
  242: { name: 'Fiji',              continent: 'Oceania' },
  296: { name: 'Kiribati',          continent: 'Oceania' },
  584: { name: 'Marshall Islands',  continent: 'Oceania' },
  583: { name: 'Micronesia',        continent: 'Oceania' },
  520: { name: 'Nauru',             continent: 'Oceania' },
  554: { name: 'New Zealand',       continent: 'Oceania' },
  585: { name: 'Palau',             continent: 'Oceania' },
  598: { name: 'Papua New Guinea',  continent: 'Oceania' },
  882: { name: 'Samoa',             continent: 'Oceania' },
   90: { name: 'Solomon Islands',   continent: 'Oceania' },
  776: { name: 'Tonga',             continent: 'Oceania' },
  798: { name: 'Tuvalu',            continent: 'Oceania' },
  548: { name: 'Vanuatu',           continent: 'Oceania' },
};

// ============================================================
// TERRITORY REMAPS  –  territories treated as part of another country
// ============================================================
// key = TopoJSON feature ID to remap, value = country ID it belongs to
const ID_REMAP = {
  275: 376,   // Palestinian territories → Israel
};

// ============================================================
// D3 / MAP SETUP
// ============================================================
const SVG_W = 960;
const SVG_H = 500;

const svgEl        = document.getElementById('map');
const questionEl   = document.getElementById('question-text');
const scoreEl      = document.getElementById('score-display');
const startBtn     = document.getElementById('start-btn');
const regionSelect = document.getElementById('region-select');
const progressFill = document.getElementById('progress-fill');

const svg = d3.select('#map');

// Ocean background (outside zoom group so it stays fixed)
svg.append('rect')
  .attr('class', 'ocean-bg')
  .attr('width', SVG_W)
  .attr('height', SVG_H);

const g = svg.append('g');

const projection = d3.geoNaturalEarth1()
  .scale(SVG_W / 6.3)
  .translate([SVG_W / 2, SVG_H / 2]);

const pathGen = d3.geoPath().projection(projection);

const zoom = d3.zoom()
  .scaleExtent([0.5, 40])
  .on('zoom', event => g.attr('transform', event.transform));

svg.call(zoom);

// Double-click to reset zoom
svg.on('dblclick.zoom', null);
svg.on('dblclick', () => {
  svg.transition().duration(600).call(zoom.transform, d3.zoomIdentity);
});

// Zoom hint
const mapContainer = document.getElementById('map-container');
const hint = document.createElement('div');
hint.id = 'zoom-hint';
hint.textContent = 'Scroll to zoom  •  Drag to pan  •  Double-click to reset';
mapContainer.appendChild(hint);

// ============================================================
// GAME STATE
// ============================================================
let worldData       = null;
let worldFeatures   = [];      // all GeoJSON features from TopoJSON
let availableIds    = [];      // IDs present in both TopoJSON & COUNTRIES_DATA
let gameQueue       = [];      // shuffled list of country IDs to quiz
let currentIndex    = 0;
let score           = 0;
let answered        = false;
let gameActive      = false;

// ============================================================
// GEOMETRY MERGING
// ============================================================
function mergeRemappedTerritories() {
  for (const [territoryIdStr, parentId] of Object.entries(ID_REMAP)) {
    const tid = +territoryIdStr;
    const pid = +parentId;

    const geomsToMerge = worldData.objects.countries.geometries
      .filter(g => +g.id === tid || +g.id === pid);

    if (geomsToMerge.length < 2) continue;

    // Union the two geometries into one
    const mergedGeom = topojson.merge(worldData, geomsToMerge);

    // Replace both features with the single merged feature under the parent ID
    worldFeatures = worldFeatures.filter(f => +f.id !== tid && +f.id !== pid);
    worldFeatures.push({ type: 'Feature', id: pid, properties: {}, geometry: mergedGeom });
  }
}

// ============================================================
// INITIALISE  –  fetch map data, draw map
// ============================================================
async function init() {
  try {
    const res = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json');
    worldData = await res.json();

    worldFeatures = topojson.feature(worldData, worldData.objects.countries).features;

    // Merge remapped territories into their parent country geometry
    mergeRemappedTerritories();

    // Only quiz countries that exist in *both* the TopoJSON and our data table
    availableIds = worldFeatures
      .map(f => +f.id)
      .filter(id => COUNTRIES_DATA[id]);

    drawMap();

    startBtn.textContent = 'Start';
    startBtn.disabled = false;
  } catch (err) {
    console.error(err);
    questionEl.textContent = 'Failed to load map data. Check your internet connection.';
  }
}

function drawMap() {
  // Country fills
  g.selectAll('.country')
    .data(worldFeatures)
    .join('path')
      .attr('class', 'country')
      .attr('d', pathGen)
      .attr('id', d => `c${d.id}`)
      .on('click', onCountryClick);

  // Empty border path – filled by filterMapToRegion
  g.append('path').attr('class', 'borders');

  // Show all countries initially
  filterMapToRegion('World');
}

// ============================================================
// REGION FILTER
// ============================================================

// IDs of countries that need geographic clipping per region
const CLIP_IDS = { Europe: [250, 643] };  // France, Russia

// ── helpers ──────────────────────────────────────────────────────────────────

function ringBounds(ring) {
  // Use a loop – spread operator can overflow the stack on large rings
  let minLon = Infinity, maxLon = -Infinity;
  let minLat = Infinity, maxLat = -Infinity;
  for (const [lon, lat] of ring) {
    if (lon < minLon) minLon = lon;
    if (lon > maxLon) maxLon = lon;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
  }
  return { minLon, maxLon, minLat, maxLat };
}

// Clip a polygon ring so only coords with lon >= minLon are kept.
// Returns null if fewer than 3 coords remain.
function clipRingToMinLon(ring, minLon) {
  const kept = ring.filter(([lon]) => lon >= minLon);
  if (kept.length < 3) return null;
  // Ensure the ring is closed
  const f = kept[0], l = kept[kept.length - 1];
  if (f[0] !== l[0] || f[1] !== l[1]) kept.push([...f]);
  return kept;
}

// ── France: centroid-in-box (removes French Guiana etc.) ─────────────────────
function clipFranceForEurope(feature) {
  if (feature.geometry.type !== 'MultiPolygon') return feature;
  const BOX = { minLon: -30, maxLon: 65, minLat: 34, maxLat: 82 };
  const kept = feature.geometry.coordinates.filter(poly => {
    const { minLon, maxLon, minLat, maxLat } = ringBounds(poly[0]);
    if (maxLon - minLon > 180) return false;       // antimeridian → skip
    const cLon = (minLon + maxLon) / 2;
    const cLat = (minLat + maxLat) / 2;
    return cLon >= BOX.minLon && cLon <= BOX.maxLon &&
           cLat >= BOX.minLat && cLat <= BOX.maxLat;
  });
  if (!kept.length) return null;
  return { ...feature, geometry: { type: 'MultiPolygon', coordinates: kept } };
}

// ── Russia: keep all polygons, but clip antimeridian ones to lon >= -30 ──────
// Russia's main continental polygon spans -180→+180 (crosses the antimeridian).
// Filtering its coordinates to lon >= -30 removes the small far-west Chukotka
// fragment while preserving the entire continental landmass (28°E–180°E).
function clipRussiaForEurope(feature) {
  if (feature.geometry.type !== 'MultiPolygon') return feature;
  const MIN_LON = -30;
  const newPolygons = [];
  for (const polygon of feature.geometry.coordinates) {
    const { minLon, maxLon } = ringBounds(polygon[0]);
    if (maxLon - minLon > 180) {
      // Antimeridian-crossing polygon → clip coordinates
      const clippedRing = clipRingToMinLon(polygon[0], MIN_LON);
      if (clippedRing) newPolygons.push([clippedRing]);
    } else {
      // Normal island polygon → keep as-is
      newPolygons.push(polygon);
    }
  }
  if (!newPolygons.length) return null;
  return { ...feature, geometry: { type: 'MultiPolygon', coordinates: newPolygons } };
}

// ── apply / restore ───────────────────────────────────────────────────────────
const CLIP_FNS = { 250: clipFranceForEurope, 643: clipRussiaForEurope };

function applyGeographicClipping(region) {
  // Restore all clippable countries to their full geometry first
  for (const id of [250, 643]) {
    const feature = worldFeatures.find(f => +f.id === id);
    if (feature) d3.select(`#c${id}`).attr('d', pathGen(feature));
  }

  if (region !== 'Europe') return;

  for (const id of [250, 643]) {
    const feature = worldFeatures.find(f => +f.id === id);
    if (!feature) continue;
    const clipped = CLIP_FNS[id](feature);
    if (clipped) d3.select(`#c${id}`).attr('d', pathGen(clipped));
  }
}

function getVisibleIds(region) {
  if (region === 'World') return new Set(worldFeatures.map(f => +f.id));
  return new Set(
    worldFeatures
      .filter(f => { const d = COUNTRIES_DATA[+f.id]; return d && d.continent === region; })
      .map(f => +f.id)
  );
}

function filterMapToRegion(region) {
  const visibleIds = getVisibleIds(region);

  // Show only countries in the region
  g.selectAll('.country')
    .style('display', d => visibleIds.has(+d.id) ? null : 'none');

  // Clip overseas polygons for countries that span multiple continents
  applyGeographicClipping(region);

  // Redraw borders only between two visible countries
  g.select('.borders')
    .datum(topojson.mesh(
      worldData,
      worldData.objects.countries,
      (a, b) => a !== b && visibleIds.has(+a.id) && visibleIds.has(+b.id)
    ))
    .attr('d', pathGen);
}

function applyRegion(region) {
  filterMapToRegion(region);
  if (region === 'World') {
    svg.transition().duration(700).call(zoom.transform, d3.zoomIdentity);
  } else {
    zoomToContinent(region);
  }
}

// ============================================================
// GAME LOGIC
// ============================================================
function startGame() {
  const region = regionSelect.value;

  const pool = region === 'World'
    ? availableIds
    : availableIds.filter(id => COUNTRIES_DATA[id].continent === region);

  if (pool.length === 0) {
    questionEl.textContent = 'No countries available for this region.';
    return;
  }

  gameQueue    = shuffle([...pool]);
  currentIndex = 0;
  score        = 0;
  answered     = false;
  gameActive   = true;

  clearHighlights(true);
  updateProgress();

  startBtn.textContent = 'Restart';

  applyRegion(region);
  showQuestion();
}

function showQuestion() {
  if (currentIndex >= gameQueue.length) {
    endGame();
    return;
  }

  answered = false;
  clearHighlights();

  const name = COUNTRIES_DATA[gameQueue[currentIndex]].name;
  questionEl.className = '';
  questionEl.innerHTML = `Find: <span class="target">${name}</span>`;

  updateScoreDisplay();
  updateProgress();
}

// Highlight a country id + any remapped territories that belong to it
function applyClass(id, cssClass) {
  d3.select(`#c${id}`).classed(cssClass, true);
  Object.entries(ID_REMAP).forEach(([territory, parent]) => {
    if (+parent === id) d3.select(`#c${territory}`).classed(cssClass, true);
  });
}

function onCountryClick(event, d) {
  if (!gameActive || answered) return;

  // Remap territory clicks to their parent country
  const rawId     = +d.id;
  const clickedId = ID_REMAP[rawId] ?? rawId;
  const targetId  = gameQueue[currentIndex];

  // Ignore clicks on territories we don't know
  if (!COUNTRIES_DATA[clickedId]) return;

  answered = true;

  if (clickedId === targetId) {
    // ── Correct ──
    score++;
    applyClass(clickedId, 'correct');

    const name = COUNTRIES_DATA[targetId].name;
    questionEl.className = 'state-correct';
    questionEl.textContent = `Correct! – ${name}`;

    currentIndex++;
    updateScoreDisplay();
    updateProgress();
    setTimeout(() => { markVisited(targetId); showQuestion(); }, 900);

  } else {
    // ── Wrong ──
    applyClass(clickedId, 'wrong');
    applyClass(targetId,  'show-correct');

    const clicked = COUNTRIES_DATA[clickedId].name;
    const target  = COUNTRIES_DATA[targetId].name;
    questionEl.className = 'state-wrong';
    questionEl.textContent = `Wrong – that was ${clicked}. Correct: ${target} (shown in orange)`;

    currentIndex++;
    updateScoreDisplay();
    updateProgress();
    setTimeout(() => { markVisited(targetId); showQuestion(); }, 2200);
  }
}

function endGame() {
  gameActive = false;
  clearHighlights();

  const total  = gameQueue.length;
  const pct    = Math.round((score / total) * 100);
  questionEl.className = '';
  questionEl.innerHTML = `Game over! Final score: <span class="target">${score} / ${total}</span> (${pct}%)`;
  scoreEl.innerHTML = '';
  progressFill.style.width = '100%';
  startBtn.textContent = 'Play Again';
}

// ============================================================
// UI HELPERS
// ============================================================
function updateScoreDisplay() {
  const total     = gameQueue.length;
  const answered_ = currentIndex;       // questions answered so far
  scoreEl.innerHTML =
    `<strong>${score}</strong> correct &nbsp;|&nbsp; Q ${answered_} / ${total}`;
}

function updateProgress() {
  const pct = gameQueue.length > 0 ? (currentIndex / gameQueue.length) * 100 : 0;
  progressFill.style.width = pct + '%';
}

// Clears per-question feedback colours. Pass true to also wipe visited state
// (used on game reset).
function clearHighlights(full = false) {
  const sel = g.selectAll('.country')
    .classed('correct',      false)
    .classed('wrong',        false)
    .classed('show-correct', false);
  if (full) sel.classed('visited', false);
}

function markVisited(id) {
  d3.select(`#c${id}`).classed('visited', true);
  // Also mark any remapped territories (e.g. Palestinian territories → Israel)
  Object.entries(ID_REMAP).forEach(([territory, parent]) => {
    if (+parent === id) d3.select(`#c${territory}`).classed('visited', true);
  });
}

// ============================================================
// ZOOM TO CONTINENT
// ============================================================
function zoomToContinent(continent) {
  const features = worldFeatures.filter(f => {
    const d = COUNTRIES_DATA[+f.id];
    if (!d || d.continent !== continent) return false;
    // Russia's geometry spans the whole world – exclude it from Europe's bounds
    // so the zoom fits to the rest of Europe correctly.
    if (continent === 'Europe' && +f.id === 643) return false;
    return true;
  });
  if (!features.length) return;

  const [[x0, y0], [x1, y1]] = pathGen.bounds({ type: 'FeatureCollection', features });
  const padding = 30;
  const scale = Math.min(
    (SVG_W - padding * 2) / (x1 - x0),
    (SVG_H - padding * 2) / (y1 - y0)
  ) * 0.92;

  const tx = SVG_W / 2 - scale * (x0 + x1) / 2;
  const ty = SVG_H / 2 - scale * (y0 + y1) / 2;

  svg.transition().duration(750).call(
    zoom.transform,
    d3.zoomIdentity.translate(tx, ty).scale(scale)
  );
}

// ============================================================
// UTILITIES
// ============================================================
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ============================================================
// EVENTS
// ============================================================
startBtn.addEventListener('click', startGame);

// Change region → filter map and zoom; restart game if one is running
regionSelect.addEventListener('change', () => {
  applyRegion(regionSelect.value);
  if (gameActive) startGame();
});

// ============================================================
// BOOT
// ============================================================
init();
