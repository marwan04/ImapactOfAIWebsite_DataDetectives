import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Plotly from 'plotly.js-dist-min';
import aiDiffusion from '../data/ai_diffusion_q2_2026.json';
import './Visualization03.css';

const PERIODS = aiDiffusion.periods;
const COUNTRIES = aiDiffusion.countries;
const DEFAULT_PERIOD = 'q2_2026';

const formatPercent = (value) => `${value.toFixed(1)}%`;
const formatChange = (value) =>
  `${value > 0 ? '+' : ''}${value.toFixed(1)} percentage points`;

function createMapFigure(period) {
  const periodLabel = PERIODS.find((item) => item.key === period)?.label ?? period;

  return {
    data: [{
      type: 'choropleth',
      locationmode: 'ISO-3',
      locations: COUNTRIES.map((country) => country.iso3),
      z: COUNTRIES.map((country) => country[period]),
      text: COUNTRIES.map((country) => country.economy),
      customdata: COUNTRIES.map((country) => [country.h1_2025]),
      zmin: 0,
      zmax: 80,
      autocolorscale: false,
      colorscale: [
        [0.0, '#e8f3ff'],
        [0.2, '#c6e2fc'],
        [0.4, '#8fc2f1'],
        [0.6, '#4d8cda'],
        [0.8, '#225db0'],
        [1.0, '#12316b'],
      ],
      marker: { line: { color: '#ffffff', width: 0.45 } },
      colorbar: {
        title: { text: 'Usage (%)', side: 'top' },
        len: 0.72,
        thickness: 15,
        outlinewidth: 0,
        ticksuffix: '%',
        tickfont: { size: 11 },
      },
      hovertemplate:
        '<b>%{text}</b><br>' +
        `Period: ${periodLabel}<br>` +
        'Estimated generative AI usage: %{z:.1f}%<br>' +
        'H1 2025 baseline: %{customdata[0]:.1f}%' +
        '<extra></extra>',
    }],
    layout: {
      height: 585,
      margin: { l: 12, r: 12, t: 12, b: 12 },
      font: { family: 'Fira Sans, Arial, sans-serif', color: '#253550' },
      geo: {
        scope: 'world',
        projection: { type: 'natural earth', scale: 1.03 },
        showframe: false,
        showcoastlines: false,
        showcountries: true,
        countrycolor: '#ffffff',
        countrywidth: 0.55,
        showland: true,
        landcolor: '#e2e8f0',
        showocean: true,
        oceancolor: '#f5f9ff',
        bgcolor: 'rgba(0,0,0,0)',
      },
      dragmode: 'pan',
      paper_bgcolor: 'rgba(0,0,0,0)',
      autosize: true,
    },
  };
}

function WorldMap({ figure, onCountrySelect }) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;
    let cancelled = false;

    Plotly.newPlot(element, figure.data, figure.layout, {
      responsive: true,
      displayModeBar: false,
      displaylogo: false,
      scrollZoom: false,
    }).then((graph) => {
      if (cancelled) return;
      graph.on('plotly_click', (event) => {
        const iso3 = event.points?.[0]?.location;
        if (typeof iso3 === 'string') onCountrySelect(iso3);
      });
    });

    const observer = new ResizeObserver(() => {
      if (!cancelled) Plotly.Plots.resize(element);
    });
    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
      Plotly.purge(element);
    };
  }, [figure, onCountrySelect]);

  return (
    <div
      className="worldmap-plot"
      ref={elementRef}
      role="img"
      aria-label="Interactive world choropleth map of estimated generative AI usage. Choose a period or country with the controls below the map."
    />
  );
}

function Visualization03() {
  const [period, setPeriod] = useState(DEFAULT_PERIOD);
  const [selectedIso, setSelectedIso] = useState('ARE');

  const onCountrySelect = useCallback((iso3) => {
    if (COUNTRIES.some((country) => country.iso3 === iso3)) {
      setSelectedIso(iso3);
    }
  }, []);

  const figure = useMemo(() => createMapFigure(period), [period]);
  const ranked = useMemo(
    () => [...COUNTRIES].sort((a, b) => b[period] - a[period] || a.economy.localeCompare(b.economy)),
    [period]
  );
  const selectedCountry = COUNTRIES.find((country) => country.iso3 === selectedIso) ?? COUNTRIES[0];
  const selectedRank = ranked.findIndex((country) => country.iso3 === selectedCountry.iso3) + 1;
  const periodLabel = PERIODS.find((item) => item.key === period)?.label ?? period;
  const change = selectedCountry[period] - selectedCountry.h1_2025;

  return (
    <main className="viz-page worldmap-page" id="main-content">
      <a className="viz-back" href={import.meta.env.BASE_URL}>← Back to home</a>

      <header className="viz-hero worldmap-hero">
        <span className="viz-eyebrow">DATADETECTIVES / VISUALIZATION 03 / MAPS</span>
        <h1>Where Is Generative AI Being Used?</h1>
        <p className="viz-intro">
          From how people perceive AI to where it is being used:
          explore the geographic distribution of estimated generative AI usage
          around the world.
        </p>
        <nav className="viz-navigation" aria-label="Map page sections">
          <a href="#world-map">01 · Explore the map</a>
          <a href="#map-method">02 · About the data</a>
        </nav>
      </header>

      <section className="worldmap-introduction" aria-labelledby="worldmap-intro-title">
        <span className="viz-section-label">05 / AI & GEOGRAPHY</span>
        <h2 id="worldmap-intro-title">A global story with unequal adoption</h2>
        <p>
          The map shows Microsoft's AI Diffusion estimates: the percentage of
          working-age people who used a generative AI product during each reporting
          period. These estimates are based on aggregated, anonymized usage signals
          with adjustments for device access, internet penetration and population.
          They are <strong>not</strong> counts of posts, statements of AI capability,
          or measurements of AI's overall impact.
        </p>
        <div className="worldmap-highlights">
          <div><strong>{COUNTRIES.length}</strong><span>Economies in the source</span></div>
          <div><strong>{PERIODS.length}</strong><span>Reporting periods</span></div>
          <div><strong>{formatPercent(ranked[0][period])}</strong><span>Highest reported share · {periodLabel}</span></div>
        </div>
      </section>

      <section className="worldmap-card" id="world-map" aria-labelledby="worldmap-heading">
        <div className="worldmap-card-header">
          <span className="viz-card-index">INTERACTIVE GEOGRAPHIC VISUALIZATION</span>
          <h2 id="worldmap-heading">Estimated generative AI usage by economy</h2>
          <p>Natural Earth projection · Percentage of working-age population · {periodLabel}</p>
        </div>

        <div className="worldmap-content">
          <div className="worldmap-control-block">
            <strong>Choose a reporting period</strong>
            <div className="worldmap-periods" role="group" aria-label="Select AI adoption reporting period">
              {PERIODS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={period === item.key}
                  onClick={() => setPeriod(item.key)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="worldmap-legend-note">
              All periods use the same 0–80% color scale. Gray means no value
              was provided or a territory is not individually drawn on the map.
            </p>
          </div>

          <WorldMap figure={figure} onCountrySelect={onCountrySelect} />

          <div className="worldmap-bottom-grid">
            <div className="worldmap-selection">
              <label htmlFor="worldmap-country">Inspect an economy</label>
              <select
                id="worldmap-country"
                value={selectedIso}
                onChange={(event) => setSelectedIso(event.target.value)}
              >
                {[...COUNTRIES].sort((a, b) => a.economy.localeCompare(b.economy)).map((country) => (
                  <option key={country.iso3} value={country.iso3}>{country.economy}</option>
                ))}
              </select>
              <div className="worldmap-selected-stat" aria-live="polite">
                <strong>{formatPercent(selectedCountry[period])}</strong>
                <span>Estimated usage · {selectedCountry.economy} · {periodLabel}</span>
                <span>Rank {selectedRank} of {COUNTRIES.length} economies</span>
                <span>Change since H1 2025: {formatChange(change)}</span>
              </div>

              <table className="worldmap-period-table">
                <caption>Available estimated rates for {selectedCountry.economy}</caption>
                <tbody>
                  {PERIODS.map((item) => (
                    <tr key={item.key}>
                      <th scope="row">{item.label}</th>
                      <td>{formatPercent(selectedCountry[item.key])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="worldmap-ranking">
              <h3>Top five economies · {periodLabel}</h3>
              <ol>
                {ranked.slice(0, 5).map((country) => (
                  <li key={country.iso3}>
                    <button type="button" onClick={() => setSelectedIso(country.iso3)}>
                      <span>{country.economy}</span>
                      <strong>{formatPercent(country[period])}</strong>
                    </button>
                  </li>
                ))}
              </ol>
              <p>
                Select a country on the map, use the country selector, or choose
                one of the top five. Rankings are within the economies in the
                released CSV, not necessarily every country in the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="worldmap-method" id="map-method" aria-labelledby="worldmap-method-heading">
        <span className="viz-section-label">DATA / METHODS / LIMITATIONS</span>
        <h2 id="worldmap-method-heading">How to read this map</h2>
        <p>
          Each mapped economy receives the percentage reported by Microsoft for
          the selected period. We retain the source's country values and convert
          percentage strings into numbers; we do not calculate national averages
          or extrapolate values for missing places. Country names are matched to
          ISO-3 codes for the geographic map.
        </p>
        <p>
          Microsoft describes AI diffusion as estimated use by working-age people
          (ages 15–64). It is based on anonymized telemetry with adjustment models,
          not a direct population census. Geographic coverage, modeling choices,
          and access to devices may affect comparisons. Changes in this chart
          are differences in <strong>percentage points</strong>, not percentage growth.
        </p>
        <div className="worldmap-references">
          <a href={aiDiffusion.sourceCsv} target="_blank" rel="noopener noreferrer">Original Microsoft dataset ↗</a>
          <a href={aiDiffusion.sourceRepository} target="_blank" rel="noopener noreferrer">Source and methodology ↗</a>
          <a href="https://doi.org/10.48550/arXiv.2511.02781" target="_blank" rel="noopener noreferrer">Technical paper ↗</a>
        </div>
      </section>

      <footer className="viz-page-footer">
        <p>
          Data: Microsoft AI Economy Institute, Q2 2026 AI Diffusion update
          (MIT-licensed). All reported rates refer to the source estimates,
          not findings independently measured by DataDetectives.
        </p>
        <a href="#main-content">Back to top ↑</a>
      </footer>
    </main>
  );
}

export default Visualization03;
