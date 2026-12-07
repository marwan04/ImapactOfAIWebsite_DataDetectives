import { useEffect, useMemo, useRef, useState } from 'react';
import Plotly from 'plotly.js-dist-min';
import annualData from '../data/historical_transparency_annual.json';
import hourlyBoxplotJson from '../data/chart_hourly_boxplot.json';
import hourlyActivityJson from '../data/chart_hourly_posting_activity.json';
import impervaJson from '../data/imperva_data_export.json';
import {
  getHourlySummary,
  getPostingHourSummary,
  makeHourlyActivityFigure,
  makePostingHourBoxFigure,
  makeWebTrafficFigure,
} from '../charts/botActivityInteractive';
import './Visualization02.css';

const COLORS = {
  Instagram: '#2563eb',
  TikTok: '#e87942',
  Image: '#7c3aed',
  Video: '#0891b2',
};

const YEAR_OPTIONS = [2023, 2024, 2025];
const PLATFORMS = ['Instagram', 'TikTok'];
const SOURCE_URL = annualData.source;

function Plot({ figure, ariaLabel }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    Plotly.newPlot(element, figure.data, {
      ...figure.layout,
      autosize: true,
      width: undefined,
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
    }, {
      responsive: true,
      displaylogo: false,
      scrollZoom: false,
    });

    const observer = new ResizeObserver(() => {
      Plotly.Plots.resize(element);
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      Plotly.purge(element);
    };
  }, [figure]);

  return <div className="evolution-plot" ref={ref} role="img" aria-label={ariaLabel} />;
}

function chartLayout({ height = 450, left = 75, bottom = 65 } = {}) {
  return {
    height,
    margin: { l: left, r: 32, t: 78, b: bottom },
    font: { family: 'Fira Sans, Arial, sans-serif', color: '#243550', size: 12 },
    showlegend: true,
    legend: {
      orientation: 'h',
      x: 0,
      y: 1.16,
      font: { size: 12 },
    },
    hovermode: 'closest',
  };
}

function countIn(rows, selector) {
  return rows.reduce((total, row) => total + selector(row), 0);
}

function annualLineFigure(rows) {
  const data = PLATFORMS.map((platform) => {
    const matching = rows.filter((row) => row.platform === platform);
    return {
      type: 'scatter',
      mode: 'lines+markers',
      name: platform,
      x: matching.map((row) => String(row.year)),
      y: matching.map((row) => (100 * row.labeled) / row.posts),
      customdata: matching.map((row) => [row.labeled, row.posts]),
      line: { color: COLORS[platform], width: 3, shape: 'linear' },
      marker: { color: COLORS[platform], size: 10, line: { width: 2, color: '#fff' } },
      hovertemplate: '<b>%{fullData.name} · %{x}</b><br>%{y:.1f}% of sampled posts labeled<br>%{customdata[0]} of %{customdata[1]} posts<extra></extra>',
    };
  }).filter((trace) => trace.x.length);

  return {
    data,
    layout: {
      ...chartLayout(),
      xaxis: {
        title: { text: 'Publication year' },
        type: 'category',
        categoryorder: 'array',
        categoryarray: YEAR_OPTIONS.map(String),
        fixedrange: true,
      },
      yaxis: {
        title: { text: 'Sampled posts with AI label (%)' },
        range: [0, 100],
        dtick: 20,
        ticksuffix: '%',
        gridcolor: '#e3e9f3',
        zeroline: false,
        fixedrange: true,
      },
    },
  };
}

function jitter(index, salt) {
  const value = Math.sin((index + 1) * 127.1 + salt * 311.7) * 43758.5453;
  return (value - Math.floor(value) - 0.5);
}

function disclosureJitterFigure(rows) {
  const data = PLATFORMS.map((platform, platformIndex) => {
    const x = [];
    const y = [];
    const customdata = [];
    let pointIndex = 0;

    for (const row of rows.filter((item) => item.platform === platform)) {
      row.scores.forEach((frequency, score) => {
        for (let k = 0; k < frequency; k += 1) {
          x.push(row.year + jitter(pointIndex, 1 + platformIndex) * 0.30);
          y.push(score + jitter(pointIndex, 4 + platformIndex) * 0.29);
          customdata.push([row.year, score, platform]);
          pointIndex += 1;
        }
      });
    }

    return {
      type: 'scattergl',
      mode: 'markers',
      name: platform,
      x,
      y,
      customdata,
      marker: {
        size: 8,
        opacity: 0.63,
        color: COLORS[platform],
        line: { color: 'rgba(255,255,255,0.55)', width: 0.4 },
      },
      hovertemplate: '<b>%{customdata[2]}</b><br>Year: %{customdata[0]}<br>Disclosure indicators recorded: %{customdata[1]} of 3<extra></extra>',
    };
  }).filter((trace) => trace.x.length);

  return {
    data,
    layout: {
      ...chartLayout({ height: 480, bottom: 74 }),
      xaxis: {
        title: { text: 'Publication year (points visually jittered)' },
        range: [2022.58, 2025.42],
        tickvals: YEAR_OPTIONS,
        ticktext: YEAR_OPTIONS.map(String),
        showgrid: true,
        gridcolor: '#e3e9f3',
        fixedrange: true,
        zeroline: false,
      },
      yaxis: {
        title: { text: 'Number of AI-disclosure indicators' },
        range: [-0.45, 3.4],
        tickvals: [0, 1, 2, 3],
        gridcolor: '#e3e9f3',
        fixedrange: true,
        zeroline: false,
      },
    },
  };
}

function formatFigure(rows) {
  const years = YEAR_OPTIONS.map((year) => ({
    year,
    image: countIn(rows.filter((row) => row.year === year), (row) => row.image),
    video: countIn(rows.filter((row) => row.year === year), (row) => row.video),
  }));

  return {
    data: ['Image', 'Video'].map((kind) => ({
      type: 'bar',
      name: kind,
      x: years.map((row) => String(row.year)),
      y: years.map((row) => row[kind.toLowerCase()]),
      customdata: years.map((row) => [
        row.image + row.video,
        100 * row[kind.toLowerCase()] / (row.image + row.video || 1),
      ]),
      marker: { color: COLORS[kind], line: { color: '#fff', width: 1 } },
      text: years.map((row) => {
        const n = row[kind.toLowerCase()];
        const pct = 100 * n / (row.image + row.video || 1);
        return pct >= 11 ? `${pct.toFixed(1)}%` : '';
      }),
      texttemplate: '%{text}',
      textposition: 'inside',
      insidetextanchor: 'middle',
      textfont: { color: '#fff', size: 12 },
      hovertemplate: `<b>${kind} · %{x}</b><br>%{y} of %{customdata[0]} posts<br>%{customdata[1]:.1f}% of sampled posts<extra></extra>`,
    })),
    layout: {
      ...chartLayout({ height: 460 }),
      barmode: 'stack',
      barnorm: 'percent',
      bargap: 0.42,
      xaxis: {
        title: { text: 'Publication year' },
        type: 'category',
        categoryorder: 'array',
        categoryarray: YEAR_OPTIONS.map(String),
        fixedrange: true,
      },
      yaxis: {
        title: { text: 'Share of sampled posts (%)' },
        range: [0, 100],
        dtick: 20,
        ticksuffix: '%',
        gridcolor: '#e3e9f3',
        zeroline: false,
        fixedrange: true,
      },
    },
  };
}

function FilterButtons({ label, value, options, onChange }) {
  return (
    <div className="evolution-filters">
      <strong>{label}</strong>
      <div className="viz-chart-controls" role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const platformOptions = [
  { value: 'all', label: 'Both platforms' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'TikTok', label: 'TikTok' },
];

const botFocusOptions = [
  { value: 'all', label: 'Show both groups' },
  { value: 'human', label: 'Highlight humans' },
  { value: 'bot', label: 'Highlight bots' },
];
const webTrafficOptions = [
  { value: 'all', label: 'Show all' },
  { value: 'bad_bot', label: 'Bad bots' },
  { value: 'good_bot', label: 'Good bots' },
  { value: 'human', label: 'Human traffic' },
];

function ChartSection({
  id,
  index,
  title,
  description,
  children,
  controls,
  note,
  sourceUrl = SOURCE_URL,
  sourceLabel = 'Source: Hypervisual Historical Knowledge dataset ↗',
}) {
  return (
    <article className="evolution-card" id={id}>
      <header className="evolution-chart-heading">
        <span className="viz-card-index">CHART {String(index).padStart(2, '0')}</span>
        <h3>{title}</h3>
        <p>{description}</p>
      </header>
      {children}
      <div className="evolution-card-controls">
        {controls}
        {note ? <p className="evolution-annotation">{note}</p> : null}
        {sourceUrl ? (
          <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
            {sourceLabel}
          </a>
        ) : null}
      </div>
    </article>
  );
}

function Visualization02() {
  useEffect(() => {
    // When this React page first mounts, the hash target may not exist yet
    // during the browser's native anchor scroll on GitHub Pages.
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return undefined;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const [platformFilter, setPlatformFilter] = useState('all');
  const [disclosurePlatform, setDisclosurePlatform] = useState('all');
  const [formatPlatform, setFormatPlatform] = useState('all');
  const [botHourFocus, setBotHourFocus] = useState('all');
  const [hourlyFocus, setHourlyFocus] = useState('all');
  const [showPostingPoints, setShowPostingPoints] = useState(false);
  const [trafficFocus, setTrafficFocus] = useState('all');

  const years = useMemo(
    () => (annualData?.rows || []).filter((row) => YEAR_OPTIONS.includes(row.year)),
    []
  );
  const lines = useMemo(
    () => annualLineFigure(years.filter((row) => platformFilter === 'all' || row.platform === platformFilter)),
    [years, platformFilter]
  );
  const disclosureRows = useMemo(
    () => years.filter((row) => disclosurePlatform === 'all' || row.platform === disclosurePlatform),
    [years, disclosurePlatform]
  );
  const jitterFigure = useMemo(() => disclosureJitterFigure(disclosureRows), [disclosureRows]);
  const compositionRows = useMemo(
    () => years.filter((row) => formatPlatform === 'all' || row.platform === formatPlatform),
    [years, formatPlatform]
  );
  const composition = useMemo(() => formatFigure(compositionRows), [compositionRows]);
  const hourlyBoxplot = useMemo(
    () => makePostingHourBoxFigure(hourlyBoxplotJson, botHourFocus, showPostingPoints),
    [botHourFocus, showPostingPoints]
  );
  const hourlyActivity = useMemo(
    () => makeHourlyActivityFigure(hourlyActivityJson, hourlyFocus),
    [hourlyFocus]
  );
  const impervaTraffic = useMemo(
    () => makeWebTrafficFigure(impervaJson.traffic_data, trafficFocus),
    [trafficFocus]
  );
  const postingSummaries = useMemo(() => getPostingHourSummary(hourlyBoxplotJson), []);
  const hourlySummaries = useMemo(() => getHourlySummary(hourlyActivityJson), []);

  const plottedPosts = countIn(years, (row) => row.posts);
  const disclosurePosts = countIn(disclosureRows, (row) => row.posts);
  const formatPosts = countIn(compositionRows, (row) => row.posts);

  return (
    <main className="viz-page evolution-page" id="main-content">
      <a className="viz-back" href={import.meta.env.BASE_URL}>← Back to home</a>

      <header className="viz-hero evolution-hero">
        <span className="viz-eyebrow">DATADETECTIVES / VISUALIZATION 02</span>
        <h1>The Evolution of AI Transparency</h1>
        <p className="viz-intro">
          From AI-disclosure trends to automated activity: explore changing content
          formats, daily bot and human posting rhythms, and global web traffic.
        </p>
        <nav className="viz-navigation" aria-label="New chart sections">
          <a href="#disclosure-timeline">01 · Disclosure over time</a>
          <a href="#disclosure-distribution">02 · Disclosure distribution</a>
          <a href="#formats-over-time">03 · Content formats</a>
          <a href="#bots-on-social-media">04 · Bots on social media</a>
        </nav>
      </header>

      <section className="evolution-introduction" aria-labelledby="evolution-introduction-title">
        <span className="viz-section-label">03 / BEYOND THE COMPARISON</span>
        <h2 id="evolution-introduction-title">What does change look like in the sample?</h2>
        <p>
          Our first visualization compared disclosure practices and public trust. Now we follow the same historical-content dataset over publication years, examine the variation between individual posts, and track image versus video composition. The source contains {annualData.totalPosts} Instagram and TikTok posts published from 2020 to August 2025.
        </p>
        <p>
          We focus on 2023–2025 because 2020–2022 have only 2, 9, and 15 recorded posts, respectively. The 2025 sample ends in August. This is a deliberately collected set of historical-themed posts, <strong>not a representative sample of social media</strong>. Observed changes cannot establish platform-wide trends or causation.
        </p>
        <div className="evolution-kpis" aria-label="Dataset overview">
          <div><strong>307</strong><span>Total posts in source</span></div>
          <div><strong>{plottedPosts}</strong><span>Posts plotted · 2023–2025</span></div>
          <div><strong>2</strong><span>Platforms</span></div>
        </div>
      </section>

      <section className="evolution-chart-list" aria-label="Visualizations over time">
        <ChartSection
          id="disclosure-timeline"
          index={1}
          title="Are sampled posts labeled more often over time?"
          description="Annual AI-labeling rate within each platform's collected posts."
          controls={
            <>
              <FilterButtons label="Compare platforms" value={platformFilter} options={platformOptions} onChange={setPlatformFilter} />
              <span className="evolution-summary">
                Rate = AI-labeled posts ÷ all sampled posts in the same year and platform × 100. Hover over each point to see the numerator and denominator.
              </span>
            </>
          }
          note="2025 covers January–August, not a full year. Lines connect annual sample percentages; they do not measure the entire platform."
        >
          <div className="evolution-chart-area">
            <Plot figure={lines} ariaLabel="Line chart showing percentage of AI-labeled Instagram and TikTok posts by year from 2023 to 2025." />
          </div>
        </ChartSection>

        <ChartSection
          id="disclosure-distribution"
          index={2}
          title="How much AI-related information does each post reveal?"
          description="Each dot is one sampled post; the vertical scale counts AI label, named tool, and prompt indicators."
          controls={
            <>
              <FilterButtons label="Show posts from" value={disclosurePlatform} options={platformOptions} onChange={setDisclosurePlatform} />
              <div className="evolution-summary">
                <strong>{disclosurePosts} posts displayed</strong>
                <span>Score = (AI label: yes) + (tool named: yes) + (prompt supplied: yes). Each indicator contributes one point (0–3).</span>
              </div>
              <div className="evolution-score-legend">
                {[0, 1, 2, 3].map((score) => (
                  <span key={score}>
                    <b>{score}:</b> {countIn(disclosureRows, (row) => row.scores[score])} posts
                  </span>
                ))}
              </div>
            </>
          }
          note="Jitter is deliberately added to reveal overlapping posts; offset positions are not exact dates or disclosure values. The dataset records no posts with all three indicators."
        >
          <div className="evolution-chart-area">
            <Plot figure={jitterFigure} ariaLabel="Jitter plot with one dot per sampled post, comparing disclosure indicator count by year and platform." />
          </div>
        </ChartSection>

        <ChartSection
          id="formats-over-time"
          index={3}
          title="Did this sample shift from images to videos?"
          description="Share of image and video posts within each publication year, with optional platform filtering."
          controls={
            <>
              <FilterButtons label="Filter content from" value={formatPlatform} options={platformOptions} onChange={setFormatPlatform} />
              <span className="evolution-summary">
                {formatPosts} posts displayed. Each year's bar adds up to 100%. Hover to see the exact counts behind each share.
              </span>
            </>
          }
          note="A change in this selected sample's composition is not evidence that all historical AI content on social platforms has shifted format."
        >
          <div className="evolution-chart-area">
            <Plot figure={composition} ariaLabel="100 percent stacked bars of image and video posts by year in the selected sample." />
          </div>
        </ChartSection>
      </section>

      <section className="bots-section" id="bots-on-social-media" aria-labelledby="bots-section-title">
        <header className="bots-section-header">
          <span className="viz-section-label">04 / AUTOMATED ACTIVITY</span>
          <h2 id="bots-section-title">When Do Bots Post, and How Much Web Traffic Is Automated?</h2>
          <p>
            We now move from AI-content disclosure to automated behavior.
            The first two charts compare daily posting hours in the specific Fox8-23
            human and bot samples. The third uses separate Imperva reports to show
            changes in observed worldwide web traffic. These datasets measure
            different things and must not be interpreted as the same population.
          </p>
          <div className="bots-stat-row">
            <div><strong>1,140</strong><span>Bot accounts in boxplot</span></div>
            <div><strong>1,139</strong><span>Human accounts in boxplot</span></div>
            <div><strong>24</strong><span>Hourly values per group</span></div>
          </div>
        </header>

        <div className="evolution-chart-list">
          <ChartSection
            id="bot-hourly-boxplot"
            index={4}
            title="When Does the Average Account Post?"
            description="Distribution of the mean UTC hour of observed posts for each account in the Fox8-23 sample."
            controls={
              <>
                <FilterButtons label="Explore account groups" value={botHourFocus} options={botFocusOptions} onChange={setBotHourFocus} />
                <FilterButtons label="Individual accounts" value={showPostingPoints ? 'points' : 'boxes'} options={[
                  { value: 'boxes', label: 'Boxplot only' },
                  { value: 'points', label: 'Show individual points' },
                ]} onChange={(option) => setShowPostingPoints(option === 'points')} />
                <div className="bots-key-stats" aria-live="polite">
                  {postingSummaries.map((group) => (
                    <div key={group.group}>
                      <strong>{group.group === 'bot' ? 'Bots' : 'Humans'}</strong>
                      <span>
                        Median average posting hour: {String(Math.floor(group.median)).padStart(2, '0')}:{String(Math.round((group.median % 1) * 60)).padStart(2, '0')} UTC
                      </span>
                      <span>{group.accounts.toLocaleString()} accounts</span>
                    </div>
                  ))}
                </div>
              </>
            }
            note="Each value is the arithmetic mean of recorded UTC posting hours for one account. As clock time wraps at midnight, this is not a circular mean and can obscure overnight schedules. The boxplot does not measure frequency or posting intervals. Human and bot samples were collected in different periods."
            sourceUrl="https://zenodo.org/records/8035290"
            sourceLabel="Source: Fox8-23 · Yang & Menczer ↗"
          >
            <div className="evolution-chart-area">
              <Plot figure={hourlyBoxplot} ariaLabel="Boxplot comparing individual human and bot accounts' arithmetic average recorded UTC posting hours." />
            </div>
          </ChartSection>

          <ChartSection
            id="bot-hourly-activity"
            index={5}
            title="How Does Posting Activity Vary Across the Day?"
            description="Share of each group's recorded tweets posted at every hour (00:00–23:00 UTC)."
            controls={
              <>
                <FilterButtons label="Focus on a group" value={hourlyFocus} options={botFocusOptions} onChange={setHourlyFocus} />
                <div className="bots-key-stats" aria-live="polite">
                  {hourlySummaries.map((group) => (
                    <div key={group.group}>
                      <strong>{group.group === 'bot' ? 'Bots' : 'Humans'}</strong>
                      <span>Peak: {String(group.peakHour).padStart(2, '0')}:00 UTC</span>
                      <span>{group.peakShare.toFixed(2)}% of sampled tweets</span>
                    </div>
                  ))}
                </div>
              </>
            }
            note="Each group is normalized separately to 100% across 24 hours. Lines describe the within-day distribution—not growth across calendar dates. Collection periods and account selection differ between human and bot samples."
            sourceUrl="https://zenodo.org/records/8035290"
            sourceLabel="Source: Fox8-23 · Yang & Menczer ↗"
          >
            <div className="evolution-chart-area">
              <Plot figure={hourlyActivity} ariaLabel="Hourly line chart of the percentage of recorded tweets at each UTC hour for human and bot account groups." />
            </div>
          </ChartSection>

          <ChartSection
            id="bot-imperva-traffic"
            index={6}
            title="How Much Observed Web Traffic Comes From Bots?"
            description="Bad-bot, good-bot, and human shares in Imperva's annual web-traffic observations, by measured data year."
            controls={
              <>
                <FilterButtons label="Focus on traffic category" value={trafficFocus} options={webTrafficOptions} onChange={setTrafficFocus} />
                <div className="bots-key-stats" aria-live="polite">
                  <div><strong>2024</strong><span>Bad bots: 37% · Good bots: 14% · Humans: 49%</span></div>
                  <div><strong>2025</strong><span>Bad bots: 40% · Good bots: 13% · Humans: 47%</span></div>
                </div>
                <div className="bots-report-links">
                  <strong>Official annual report references</strong>
                  {impervaJson.report_sources.map((report) => (
                    <a key={report.url} href={report.url} target="_blank" rel="noopener noreferrer">
                      {report.label} ↗
                    </a>
                  ))}
                </div>
              </>
            }
            note="Unlike Fox8-23, these annual reports analyze observed web requests, not tweets or social-media accounts. Bad bots are a subset of automated traffic. Report years lag the measured traffic years. Percentages are rounded (some annual totals are 101%) and sample methodologies may change between reports."
            sourceUrl="https://www.imperva.com/blog/bad-bot-report-2026-bots-agentic-age/"
            sourceLabel="Source: Imperva / Thales annual Bad Bot Reports ↗"
          >
            <div className="evolution-chart-area">
              <Plot figure={impervaTraffic} ariaLabel="Line chart showing Imperva bad bot, good bot and human shares of observed web traffic from 2019 through 2025." />
            </div>
          </ChartSection>
        </div>
      </section>

      <footer className="viz-page-footer">
        <p>
          The transparency charts use the historical AI-post sample; the two
          daily posting charts use Fox8-23 accounts; web-traffic statistics
          come from independent Imperva reports. These samples are not
          interchangeable or representative of all online activity.
        </p>
        <a href="#main-content">Back to top ↑</a>
      </footer>
    </main>
  );
}

export default Visualization02;