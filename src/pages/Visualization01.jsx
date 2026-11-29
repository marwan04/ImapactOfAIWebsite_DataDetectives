
import { useEffect, useMemo, useRef, useState } from 'react';
import Plotly from 'plotly.js-dist-min';
import './Visualization01.css';

import botCompletenessWaffle from '../data/chart_bot_completeness_waffle.json';
import {
  createInteractiveBotProfileWaffle,
  getBotProfileCategories,
} from '../charts/botProfileWaffleInteractive';
import engagementProfile from '../data/chart_engagement_profile.json';
import {
  createInteractiveEngagementFigure,
  getEngagementComparison,
} from '../charts/engagementProfileInteractive';
import languageDistribution from '../data/chart_language_distribution.json';
import {
  createInteractiveLanguageFigure,
  getLanguageCodes,
  languageLabel,
} from '../charts/languageDistributionInteractive';
import sourceShare from '../data/chart_source_share.json';
import {
  createInteractiveSourceShareFigure,
  getSourceShareSummary,
  getTweetSources,
} from '../charts/sourceShareInteractive';
import correlationHeatmap from '../data/plot.json';
import {
  correlationLabel,
  correlationSummary,
  correlationVariables,
  createInteractiveCorrelationFigure,
} from '../charts/correlationHeatmapInteractive';

import disclosurePlatform from '../data/chart_ai_disclosure_platform.json';
import aiDisclosureWaffle from '../charts/aiDisclosureWaffle';
import aiLabelCredibility from '../charts/aiLabelCredibility';
import aiTrustByAge from '../charts/aiTrustByAge';
import aiLabelSkepticism from '../charts/aiLabelSkepticism';

const SECTIONS = [
  {
    id: 'transparency',
    number: '01',
    label: 'Transparency & Trust',
    title: 'What happens when AI content is disclosed?',
    description:
      'Explore how AI-generated content is labeled, how much information creators share, and how people perceive its credibility.',
    charts: [
      {
        id: 'disclosure-platform',
        title: 'AI disclosure across platforms',
        description:
          'How often do sampled Instagram and TikTok posts disclose AI usage, tools, or prompts? Percentages are calculated separately for each platform.',
        source: 'Historical AI Posts · 307 posts',
        figure: disclosurePlatform,
      },
      {
        id: 'ai-disclosure-waffle',
        title: 'How much AI information is shared?',
        description:
          'Each square represents approximately 1% of sampled posts, grouped by whether zero, one, or two AI-related details were recorded.',
        source: 'Historical AI Posts · 307 posts',
        figure: aiDisclosureWaffle,
      },
      {
        id: 'ai-label-credibility',
        title: 'AI labels and perceived credibility',
        description:
          'Compare how survey respondents rated the credibility of the same image under three different AI-label presentations.',
        source: 'AI Trust Survey · 515 respondents',
        figure: aiLabelCredibility,
      },
      {
        id: 'ai-trust-by-age',
        title: 'Does trust differ by age?',
        description:
          'Explore the distribution of five trust levels within each age group. Each heatmap row is calculated independently.',
        source: 'AI Trust Survey · 514 valid age responses',
        figure: aiTrustByAge,
      },
      {
        id: 'ai-label-skepticism',
        title: 'Do people question labeled AI content?',
        description:
          'Even with an AI label, respondents report different levels of skepticism about the credibility of the content they encounter.',
        source: 'AI Trust Survey · 515 respondents',
        figure: aiLabelSkepticism,
      },
    ],
  },
  {
    id: 'automation',
    number: '02',
    label: 'Bots & Automated Activity',
    title: 'How do automated accounts behave?',
    description:
      'Compare characteristics of the specific Fox8-23 bot and human samples, and explore account activity correlations from a separate Kaggle dataset. These samples should not be treated as representative of all social media accounts.',
    charts: [
      {
        id: 'bot-waffle',
        title: 'Bot account profile characteristics',
        description:
          'A waffle chart comparing profile characteristics based on avatar type and the presence of a biography.',
        source: 'Fox8-23 AI-powered social bot dataset · Yang & Menczer',
        sourceUrl: 'https://zenodo.org/records/8035290',
        figure: botCompletenessWaffle,
      },
      {
        id: 'engagement-profile',
        title: 'Replies versus original posts',
        description:
          'Compare the relative share of replies and original posts reported for bot and human accounts.',
        source: 'Fox8-23 AI-powered social bot dataset · Yang & Menczer',
        sourceUrl: 'https://zenodo.org/records/8035290',
        figure: engagementProfile,
      },
      {
        id: 'language-distribution',
        title: 'Dominant languages of sampled bot and human accounts',
        description:
          'Compare counts by dominant language in the Fox8-23 dataset. Fox8 bots are a specific botnet, whereas the human accounts come from four separate collections; differences may reflect how the samples were assembled.',
        source: 'Fox8-23 AI-powered social bot dataset · Yang & Menczer',
        sourceUrl: 'https://zenodo.org/records/8035290',
        figure: languageDistribution,
      },
      {
        id: 'source-share',
        title: 'Human and bot shares by tweet source',
        description:
          'Explore the reported distribution of bot and human accounts across posting clients. Interpret extreme values cautiously until sample counts are verified.',
        source: 'Fox8-23 AI-powered social bot dataset · Yang & Menczer',
        sourceUrl: 'https://zenodo.org/records/8035290',
        figure: sourceShare,
      },
      {
        id: 'correlation-heatmap',
        title: 'Account activity and bot-score correlations',
        description:
          'Explore correlations between account age, activity measurements, and bot scores. Correlation does not establish causation.',
        source: 'Kaggle · Bots on Social Media · thedevastator',
        sourceUrl: 'https://www.kaggle.com/datasets/thedevastator/bot-activity-and-credibility-scores-on-social-me/data',
        figure: correlationHeatmap,
      },
    ],
  },
];

function PlotlyChart({ figure }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const normalizedData =
      figure.layout?.barmode === 'stack'
        ? figure.data.map((trace) => {
            if (trace.type !== 'bar') return trace;

            const cleanedTrace = { ...trace };
            delete cleanedTrace.offsetgroup;
            return cleanedTrace;
          })
        : figure.data;

    const layout = {
      ...figure.layout,
      title: { text: '' },
      autosize: true,
      width: undefined,
      height: Math.min(Math.max(figure.layout?.height ?? 500, 500), 640),
      margin: {
        ...figure.layout?.margin,
        t: 70,
      },
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
    };

    Plotly.newPlot(el, normalizedData, layout, {
      responsive: true,
      displaylogo: false,
      scrollZoom: false,
    });

    return () => Plotly.purge(el);
  }, [figure]);

  return <div ref={containerRef} className="viz-plot" />;
}


const CREDIBILITY_RESPONSE_GROUPS = {
  'Much less credible': 'less',
  'Somewhat less credible': 'less',
  'No difference': 'neutral',
  'Somewhat more credible': 'more',
  'Much more credible': 'more',
};

const CREDIBILITY_SELECTION_DESCRIPTIONS = {
  all: 'Showing all five credibility responses. Each bar totals 100%.',
  more: 'Highlighting somewhat and much more credible responses.',
  neutral: 'Highlighting responses reporting no difference.',
  less: 'Highlighting somewhat and much less credible responses.',
};

const SKEPTICISM_GROUPS = {
  Never: 'low',
  Rarely: 'low',
  Sometimes: 'moderate',
  Often: 'high',
  Always: 'high',
};

const SKEPTICISM_OPTIONS = [
  { value: 'all', label: 'Show all' },
  { value: 'low', label: 'Never / Rarely' },
  { value: 'moderate', label: 'Sometimes' },
  { value: 'high', label: 'Often / Always' },
];

// Preserve each response category's hue while dimming non-selected bars.
function mutedBarColor(hexColor) {
  const hex = hexColor.replace('#', '');
  const rgb = [0, 2, 4].map((offset) =>
    parseInt(hex.slice(offset, offset + 2), 16)
  );
  return `rgba(${rgb.join(', ')}, 0.17)`;
}

function ChartCard({ chart, index }) {
  const [view, setView] = useState('percentage');
  const [selectedWaffle, setSelectedWaffle] = useState(null);
  const [selectedCredibility, setSelectedCredibility] = useState('all');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState('all');
  const [selectedSkepticism, setSelectedSkepticism] = useState('all');
  const [languageView, setLanguageView] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedBotProfile, setSelectedBotProfile] = useState(null);
  const [selectedEngagement, setSelectedEngagement] = useState('all');
  const [selectedTweetSource, setSelectedTweetSource] = useState('all');
  const [highlightedAccountType, setHighlightedAccountType] = useState('all');
  const [selectedCorrelationVariable, setSelectedCorrelationVariable] = useState('all');
  const [hideSelfCorrelations, setHideSelfCorrelations] = useState(false);

  const isPlatformChart = chart.id === 'disclosure-platform';
  const isWaffle = chart.id === 'ai-disclosure-waffle';
  const isCredibilityChart = chart.id === 'ai-label-credibility';
  const isAgeChart = chart.id === 'ai-trust-by-age';
  const isSkepticismChart = chart.id === 'ai-label-skepticism';
  const isLanguageChart = chart.id === 'language-distribution';
  const isBotProfileChart = chart.id === 'bot-waffle';
  const isEngagementChart = chart.id === 'engagement-profile';
  const isSourceShareChart = chart.id === 'source-share';
  const isCorrelationChart = chart.id === 'correlation-heatmap';

  const ageSummary = useMemo(() => {
    if (!isAgeChart || selectedAgeGroup === 'all') return null;

    const trace = chart.figure.data[0];
    const rowIndex = trace.y.indexOf(selectedAgeGroup);
    if (rowIndex === -1) return null;

    // The original heatmap customdata supplies counts and denominators.
    const cells = trace.customdata[rowIndex];
    const counts = cells.map((cell) => cell[0]);
    const total = cells[0][1];

    return {
      age: selectedAgeGroup.replace(/ \(n=\d+\)$/, ''),
      total,
      trust: counts[3] + counts[4],
      neutral: counts[2],
      distrust: counts[0] + counts[1],
    };
  }, [chart.figure, isAgeChart, selectedAgeGroup]);

  const skepticismSummary = useMemo(() => {
    if (!isSkepticismChart) return null;

    const trace = chart.figure.data[0];
    const total = trace.customdata.reduce((sum, count) => sum + count, 0);
    const count = trace.customdata.reduce((sum, value, index) => {
      const group = SKEPTICISM_GROUPS[trace.y[index]];
      const included = selectedSkepticism === 'all'
        ? group !== 'low'
        : group === selectedSkepticism;
      return sum + (included ? value : 0);
    }, 0);

    const descriptions = {
      all: 'Question credibility at least sometimes',
      low: 'Question credibility never or rarely',
      moderate: 'Question credibility sometimes',
      high: 'Question credibility often or always',
    };

    return {
      total,
      count,
      percentage: count / total * 100,
      description: descriptions[selectedSkepticism],
    };
  }, [chart.figure, isSkepticismChart, selectedSkepticism]);

  const languageCodes = useMemo(
    () => isLanguageChart ? getLanguageCodes(chart.figure) : [],
    [chart.figure, isLanguageChart]
  );

  const botProfileCategories = useMemo(
    () => isBotProfileChart ? getBotProfileCategories(chart.figure) : [],
    [chart.figure, isBotProfileChart]
  );

  const engagementSummary = useMemo(
    () => isEngagementChart
      ? getEngagementComparison(chart.figure, selectedEngagement)
      : null,
    [chart.figure, isEngagementChart, selectedEngagement]
  );

  const tweetSources = useMemo(
    () => isSourceShareChart ? getTweetSources(chart.figure) : [],
    [chart.figure, isSourceShareChart]
  );

  const sourceShareSummary = useMemo(
    () => isSourceShareChart
      ? getSourceShareSummary(chart.figure, selectedTweetSource)
      : null,
    [chart.figure, isSourceShareChart, selectedTweetSource]
  );

  const correlationOptions = useMemo(
    () => isCorrelationChart ? correlationVariables(chart.figure) : [],
    [chart.figure, isCorrelationChart]
  );

  const selectedCorrelationSummary = useMemo(
    () => isCorrelationChart
      ? correlationSummary(chart.figure, selectedCorrelationVariable)
      : null,
    [chart.figure, isCorrelationChart, selectedCorrelationVariable]
  );

  const displayedFigure = useMemo(() => {
    if (isCorrelationChart) {
      return createInteractiveCorrelationFigure(chart.figure, {
        selectedVariable: selectedCorrelationVariable,
        excludeSelf: hideSelfCorrelations,
      });
    }
    if (isSourceShareChart) {
      return createInteractiveSourceShareFigure(chart.figure, {
        selectedSource: selectedTweetSource,
        highlightedAccountType,
      });
    }
    if (isEngagementChart) {
      return createInteractiveEngagementFigure(chart.figure, selectedEngagement);
    }
    if (isBotProfileChart) {
      return createInteractiveBotProfileWaffle(chart.figure, selectedBotProfile);
    }
    if (isLanguageChart) {
      return createInteractiveLanguageFigure(chart.figure, {
        nonEnglishOnly: languageView === 'non-english',
        selectedLanguage,
      });
    }
    if (isWaffle && selectedWaffle !== null) {
      return {
        ...chart.figure,
        data: chart.figure.data.map((trace, index) => ({
          ...trace,
          opacity: index === selectedWaffle ? 1 : 0.15,
        })),
      };
    }

    if (isCredibilityChart && selectedCredibility !== 'all') {
      return {
        ...chart.figure,
        // Keep all five series and 100% normalization unchanged.
        // Only de-emphasize responses outside the selected group.
        data: chart.figure.data.map((trace) => {
          const highlighted =
            CREDIBILITY_RESPONSE_GROUPS[trace.name] === selectedCredibility;

          return {
            ...trace,
            opacity: highlighted ? 1 : 0.15,
            text: highlighted ? trace.text : [],
          };
        }),
      };
    }

    if (isAgeChart) {
      const sourceTrace = chart.figure.data[0];
      const showCounts = view === 'count';
      const selectedRow = sourceTrace.y.indexOf(selectedAgeGroup);
      const counts = sourceTrace.customdata.map((row) =>
        row.map((cell) => cell[0])
      );

      const trace = showCounts
        ? {
            ...sourceTrace,
            z: counts,
            zmin: 0,
            zmax: Math.ceil(Math.max(...counts.flat()) / 10) * 10,
            texttemplate: '%{z:.0f}',
            colorbar: {
              ...sourceTrace.colorbar,
              title: { text: 'Respondents', side: 'right' },
              ticksuffix: '',
            },
            customdata: sourceTrace.customdata.map((row, i) =>
              row.map((cell, j) => [
                cell[0],
                cell[1],
                sourceTrace.z[i][j],
              ])
            ),
            hovertemplate:
              '<b>Age: %{y}</b><br>' +
              'Trust: %{x}<br>' +
              '%{z:.0f} of %{customdata[1]} respondents<br>' +
              '%{customdata[2]:.1f}% of age group' +
              '<extra></extra>',
          }
        : sourceTrace;

      return {
        ...chart.figure,
        data: [trace],
        layout: {
          ...chart.figure.layout,
          // A shape placed on the categorical y-axis outlines the row.
          shapes: [
            ...(chart.figure.layout.shapes ?? []),
            ...(selectedRow < 0
              ? []
              : [{
                  type: 'rect',
                  xref: 'paper',
                  x0: 0,
                  x1: 1,
                  yref: 'y',
                  y0: selectedRow - 0.5,
                  y1: selectedRow + 0.5,
                  line: { color: '#1D4ED8', width: 3 },
                  fillcolor: 'rgba(0,0,0,0)',
                  layer: 'above',
                }]),
          ],
          annotations: showCounts
            ? chart.figure.layout.annotations.map((annotation) => ({
                ...annotation,
                text:
                  'Cell labels show counts; age groups differ in size (n=514)',
              }))
            : chart.figure.layout.annotations,
        },
      };
    }

    if (isSkepticismChart) {
      const source = chart.figure.data[0];
      const counts = source.customdata;
      const percentages = source.x;
      const showCounts = view === 'count';
      const total = counts.reduce((sum, count) => sum + count, 0);
      const visible = source.y.map((label) =>
        selectedSkepticism === 'all' ||
        SKEPTICISM_GROUPS[label] === selectedSkepticism
      );

      return {
        ...chart.figure,
        data: [{
          ...source,
          x: showCounts ? counts : percentages,
          customdata: showCounts ? percentages : counts,
          marker: {
            ...source.marker,
            color: source.marker.color.map((color, index) =>
              visible[index] ? color : mutedBarColor(color)
            ),
          },
          text: source.y.map((label, index) =>
            !visible[index]
              ? ''
              : showCounts
                ? String(counts[index])
                : `${percentages[index].toFixed(1)}%`
          ),
          texttemplate: '%{text}',
          hovertemplate: showCounts
            ? '<b>%{y}</b><br>' +
              `%{x:.0f} of ${total} respondents<br>` +
              '%{customdata:.1f}% of respondents' +
              '<extra></extra>'
            : source.hovertemplate,
        }],
        layout: {
          ...chart.figure.layout,
          // A dynamic takeaway is shown in the card instead.
          annotations: [],
          xaxis: {
            ...chart.figure.layout.xaxis,
            title: showCounts ? 'Number of respondents' : 'Percentage of respondents',
            range: showCounts ? [0, 235] : [0, 47],
            ticksuffix: showCounts ? '' : '%',
          },
        },
      };
    }

    if (!isPlatformChart || view === 'percentage') {
      return chart.figure;
    }

    return {
      ...chart.figure,
      data: chart.figure.data.map((trace) => {
        const total = trace.name === 'Instagram' ? 134 : 173;

        return {
          ...trace,

          // Switch bar heights from percentages to counts.
          y: trace.customdata,

          // Keep the original percentages for tooltips.
          customdata: trace.y,

          texttemplate: '%{y}',
          hovertemplate:
            `<b>${trace.name}</b><br>` +
            '%{x}<br>' +
            `%{y} of ${total} posts<br>` +
            '%{customdata:.1f}% of platform posts' +
            '<extra></extra>',
        };
      }),

      layout: {
        ...chart.figure.layout,
        yaxis: {
          ...chart.figure.layout.yaxis,
          title: 'Number of posts',
          range: [0, 130],
          ticksuffix: '',
        },
      },
    };
  }, [
    chart.figure,
    isPlatformChart,
    isWaffle,
    isCredibilityChart,
    isAgeChart,
    isSkepticismChart,
    isLanguageChart,
    isBotProfileChart,
    isEngagementChart,
    isSourceShareChart,
    isCorrelationChart,
    selectedCorrelationVariable,
    hideSelfCorrelations,
    selectedTweetSource,
    highlightedAccountType,
    selectedEngagement,
    selectedBotProfile,
    languageView,
    selectedLanguage,
    selectedWaffle,
    selectedCredibility,
    selectedAgeGroup,
    selectedSkepticism,
    view,
  ]);

  return (
    <article className="viz-card" id={chart.id}>
      <div className="viz-card-info">
        <div className="viz-card-heading">
          <span className="viz-card-index">
            CHART {String(index + 1).padStart(2, '0')}
          </span>

          <h3>{chart.title}</h3>
          <p>{chart.description}</p>
        </div>

        <div className="viz-card-visual">
          <PlotlyChart figure={displayedFigure} />
        </div>

        <div className="viz-card-interactions">

        {isPlatformChart && (
          <div
            className="viz-chart-controls"
            role="group"
            aria-label="Chart measurement"
          >
            <button
              type="button"
              aria-pressed={view === 'percentage'}
              onClick={() => setView('percentage')}
            >
              Percentage
            </button>

            <button
              type="button"
              aria-pressed={view === 'count'}
              onClick={() => setView('count')}
            >
              Post count
            </button>
          </div>
        )}

        {isWaffle && (
          <div className="viz-waffle-controls">
            <p>Highlight a disclosure category:</p>
            <div
              className="viz-chart-controls"
              role="group"
              aria-label="Highlight disclosure category"
            >
              <button
                type="button"
                aria-pressed={selectedWaffle === null}
                onClick={() => setSelectedWaffle(null)}
              >
                Show all
              </button>
              {['No details', 'One detail', 'Two details'].map(
                (label, index) => (
                  <button
                    type="button"
                    key={label}
                    aria-pressed={selectedWaffle === index}
                    onClick={() => setSelectedWaffle(index)}
                  >
                    {label}
                  </button>
                )
              )}
            </div>
            <p className="viz-waffle-selection" aria-live="polite">
              {selectedWaffle === null
                ? 'Showing all disclosure categories.'
                : `Highlighting ${['no details', 'one detail', 'two details'][selectedWaffle]}.`}
            </p>
          </div>
        )}

        {isCredibilityChart && (
          <div className="viz-credibility-controls">
            <p>Highlight credibility responses:</p>
            <div
              className="viz-chart-controls"
              role="group"
              aria-label="Highlight credibility responses"
            >
              {[
                { value: 'all', label: 'Show all' },
                { value: 'more', label: 'More credible' },
                { value: 'neutral', label: 'No difference' },
                { value: 'less', label: 'Less credible' },
              ].map(({ value, label }) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={selectedCredibility === value}
                  onClick={() => setSelectedCredibility(value)}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="viz-credibility-selection" aria-live="polite">
              {CREDIBILITY_SELECTION_DESCRIPTIONS[selectedCredibility]}
            </p>
          </div>
        )}

        {isAgeChart && (
          <div className="viz-age-controls">
            <label htmlFor={`age-group-${chart.id}`}>
              Focus on an age group
            </label>
            <select
              id={`age-group-${chart.id}`}
              value={selectedAgeGroup}
              onChange={(event) => setSelectedAgeGroup(event.target.value)}
            >
              <option value="all">All age groups</option>
              {chart.figure.data[0].y.map((ageLabel) => (
                <option key={ageLabel} value={ageLabel}>
                  {ageLabel}
                </option>
              ))}
            </select>

            <p className="viz-age-controls-label">Display values as:</p>
            <div
              className="viz-chart-controls"
              role="group"
              aria-label="Age heatmap measurement"
            >
              <button
                type="button"
                aria-pressed={view === 'percentage'}
                onClick={() => setView('percentage')}
              >
                Percentage
              </button>
              <button
                type="button"
                aria-pressed={view === 'count'}
                onClick={() => setView('count')}
              >
                Respondent count
              </button>
            </div>

            <div className="viz-age-summary" aria-live="polite">
              {ageSummary ? (
                <>
                  <strong>{ageSummary.age} · {ageSummary.total} respondents</strong>
                  <span>
                    Mostly/fully trust: {ageSummary.trust} (
                    {(100 * ageSummary.trust / ageSummary.total).toFixed(1)}%)
                  </span>
                  <span>
                    Neutral: {ageSummary.neutral} (
                    {(100 * ageSummary.neutral / ageSummary.total).toFixed(1)}%)
                  </span>
                  <span>
                    Mostly/fully distrust: {ageSummary.distrust} (
                    {(100 * ageSummary.distrust / ageSummary.total).toFixed(1)}%)
                  </span>
                </>
              ) : (
                <span>
                  Select an age group to compare trust, neutral, and distrust responses.
                </span>
              )}
            </div>
            <p className="viz-age-footnote">
              Percentages are within each age group; counts are sample sizes,
              not directly comparable across groups.
            </p>
          </div>
        )}

        {isSkepticismChart && (
          <div className="viz-skepticism-controls">
            <p>Display values as:</p>
            <div
              className="viz-chart-controls"
              role="group"
              aria-label="Skepticism chart measurement"
            >
              <button
                type="button"
                aria-pressed={view === 'percentage'}
                onClick={() => setView('percentage')}
              >
                Percentage
              </button>
              <button
                type="button"
                aria-pressed={view === 'count'}
                onClick={() => setView('count')}
              >
                Respondent count
              </button>
            </div>

            <p>Highlight responses:</p>
            <div
              className="viz-chart-controls"
              role="group"
              aria-label="Highlight skepticism responses"
            >
              {SKEPTICISM_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selectedSkepticism === value}
                  onClick={() => setSelectedSkepticism(value)}
                >
                  {label}
                </button>
              ))}
            </div>

            {skepticismSummary && (
              <div className="viz-skepticism-summary" aria-live="polite">
                <span className="viz-skepticism-stat">
                  {skepticismSummary.percentage.toFixed(1)}%
                </span>
                <strong>{skepticismSummary.description}</strong>
                <span>
                  {skepticismSummary.count} of {skepticismSummary.total} respondents
                </span>
              </div>
            )}
          </div>
        )}

        {isLanguageChart && (
          <div className="viz-language-controls">
            <p>Explore languages:</p>
            <div
              className="viz-chart-controls"
              role="group"
              aria-label="Language chart filter"
            >
              <button
                type="button"
                aria-pressed={languageView === 'all'}
                onClick={() => setLanguageView('all')}
              >
                All languages
              </button>
              <button
                type="button"
                aria-pressed={languageView === 'non-english'}
                onClick={() => {
                  setLanguageView('non-english');
                  if (selectedLanguage === 'en') setSelectedLanguage('all');
                }}
              >
                Non-English only
              </button>
            </div>
            <label htmlFor={`language-focus-${chart.id}`}>
              Highlight a language
            </label>
            <select
              id={`language-focus-${chart.id}`}
              value={selectedLanguage}
              onChange={(event) => setSelectedLanguage(event.target.value)}
            >
              <option value="all">All displayed languages</option>
              {languageCodes
                .filter((code) =>
                  languageView === 'all' || code !== 'en'
                )
                .map((code) => (
                  <option value={code} key={code}>
                    {languageLabel(code)}
                  </option>
                ))}
            </select>
            <p className="viz-language-note">
              {languageView === 'all'
                ? 'English dominates the recorded sample. Select Non-English only to examine smaller groups.'
                : 'English is hidden from this view; original counts are unchanged.'}
              {' '}The export contains bot-language data for English only.
              Other bot-language values are not recorded in this chart.
              These samples do not represent all human or bot accounts.
            </p>
          </div>
        )}

        {isBotProfileChart && (
          <div className="viz-bot-profile-controls">
            <p>Highlight a profile category:</p>
            <div
              className="viz-chart-controls"
              role="group"
              aria-label="Bot profile category highlighting"
            >
              <button
                type="button"
                aria-pressed={selectedBotProfile === null}
                onClick={() => setSelectedBotProfile(null)}
              >
                Show all
              </button>
              {botProfileCategories.map((category) => (
                <button
                  type="button"
                  key={category.index}
                  aria-pressed={selectedBotProfile === category.index}
                  onClick={() => setSelectedBotProfile(category.index)}
                >
                  {category.label}
                </button>
              ))}
            </div>

            <div className="viz-bot-profile-legend">
              {botProfileCategories.map((category) => (
                <div
                  className={
                    selectedBotProfile !== null &&
                    selectedBotProfile !== category.index
                      ? 'viz-bot-profile-legend-item is-muted'
                      : 'viz-bot-profile-legend-item'
                  }
                  key={category.index}
                >
                  <span
                    className="viz-bot-profile-swatch"
                    style={{ backgroundColor: category.color }}
                    aria-hidden="true"
                  />
                  <span>{category.label}</span>
                  <strong>{category.percentage}%</strong>
                </div>
              ))}
            </div>

            <div className="viz-bot-profile-summary" aria-live="polite">
              {selectedBotProfile === null ? (
                <span>
                  All four categories shown. Each square represents 1% of the team chart.
                </span>
              ) : (
                <>
                  <strong className="viz-bot-profile-stat">
                    {botProfileCategories[selectedBotProfile].percentage}%
                  </strong>
                  <span>
                    {botProfileCategories[selectedBotProfile].label}
                  </span>
                  <span>
                    {botProfileCategories[selectedBotProfile].cells} of 100 squares
                  </span>
                </>
              )}
            </div>
            <p className="viz-bot-profile-note">
              Shares use the teammate’s original rounded values.
              Raw-data reproduction is still pending.
            </p>
          </div>
        )}

        {isEngagementChart && (
          <div className="viz-engagement-controls">
            <p>Highlight post type:</p>
            <div
              className="viz-chart-controls"
              role="group"
              aria-label="Highlight engagement type"
            >
              {[
                { value: 'all', label: 'Show all' },
                { value: 'replies_pct', label: 'Replies' },
                { value: 'original_pct', label: 'Original posts' },
              ].map(({ value, label }) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={selectedEngagement === value}
                  onClick={() => setSelectedEngagement(value)}
                >
                  {label}
                </button>
              ))}
            </div>

            {engagementSummary && (
              <div className="viz-engagement-summary" aria-live="polite">
                <strong className="viz-engagement-stat">
                  {engagementSummary.title}
                </strong>
                <span>{engagementSummary.description}</span>
                {engagementSummary.difference !== null && (
                  <div className="viz-engagement-values">
                    <span>
                      Bot accounts: {engagementSummary.bot.toFixed(1)}%
                    </span>
                    <span>
                      Human accounts: {engagementSummary.human.toFixed(1)}%
                    </span>
                  </div>
                )}
              </div>
            )}

            <p className="viz-engagement-note">
              Values are averages of per-account percentages in the
              exported team chart, not counts of posts.
              Each account-type bar remains stacked to 100%.
            </p>
          </div>
        )}

        {isSourceShareChart && (
          <div className="viz-source-share-controls">
            <p>Highlight account type:</p>
            <div
              className="viz-chart-controls"
              role="group"
              aria-label="Highlight account type by tweet source"
            >
              {[
                { value: 'all', label: 'Show all' },
                { value: 'bot', label: 'Highlight bots' },
                { value: 'human', label: 'Highlight humans' },
              ].map(({ value, label }) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={highlightedAccountType === value}
                  onClick={() => setHighlightedAccountType(value)}
                >
                  {label}
                </button>
              ))}
            </div>

            <label htmlFor={`source-focus-${chart.id}`}>
              Select a tweet source
            </label>
            <select
              id={`source-focus-${chart.id}`}
              value={selectedTweetSource}
              onChange={(event) => setSelectedTweetSource(event.target.value)}
            >
              <option value="all">All tweet sources</option>
              {tweetSources.map((source) => (
                <option value={source} key={source}>
                  {source}
                </option>
              ))}
            </select>

            <div className="viz-source-share-summary" aria-live="polite">
              {sourceShareSummary ? (
                <>
                  <strong className="viz-source-share-stat">
                    {sourceShareSummary.source}
                  </strong>
                  <span>
                    Bot share: {sourceShareSummary.bot.toFixed(1)}%
                  </span>
                  <span>
                    Human share: {sourceShareSummary.human.toFixed(1)}%
                  </span>
                </>
              ) : (
                <span>
                  Each bar shows the exported human/bot percentage split
                  for a tweet source. Select a source to inspect its values.
                </span>
              )}
            </div>
            <p className="viz-source-share-note">
              Shares are within each tweet-source category.
              Underlying counts are not included in the chart export;
              a 100% bar does not indicate how common that source is.
            </p>
          </div>
        )}

        {isCorrelationChart && (
          <div className="viz-correlation-controls">
            <label htmlFor={`correlation-focus-${chart.id}`}>
              Focus on a variable
            </label>
            <select
              id={`correlation-focus-${chart.id}`}
              value={selectedCorrelationVariable}
              onChange={(event) => setSelectedCorrelationVariable(event.target.value)}
            >
              <option value="all">All variables</option>
              {correlationOptions.map((variable) => (
                <option key={variable} value={variable}>
                  {correlationLabel(variable)}
                </option>
              ))}
            </select>

            <p>Self-correlations:</p>
            <div
              className="viz-chart-controls"
              role="group"
              aria-label="Show or hide self-correlations"
            >
              <button
                type="button"
                aria-pressed={!hideSelfCorrelations}
                onClick={() => setHideSelfCorrelations(false)}
              >
                Show diagonal
              </button>
              <button
                type="button"
                aria-pressed={hideSelfCorrelations}
                onClick={() => setHideSelfCorrelations(true)}
              >
                Hide diagonal
              </button>
            </div>

            {selectedCorrelationSummary && (
              <div className="viz-correlation-summary" aria-live="polite">
                <span className="viz-correlation-stat">
                  r = {selectedCorrelationSummary.value.toFixed(3)}
                </span>
                <strong>
                  {selectedCorrelationSummary.first} &amp; {selectedCorrelationSummary.second}
                </strong>
                <span>{selectedCorrelationSummary.context}</span>
                <span>
                  {selectedCorrelationSummary.direction === 'zero'
                    ? 'No linear correlation in the exported matrix.'
                    : `${selectedCorrelationSummary.direction[0].toUpperCase()}${selectedCorrelationSummary.direction.slice(1)} linear correlation.`}
                </span>
              </div>
            )}
            <p className="viz-correlation-note">
              Colors use the fixed −1 to +1 correlation scale.
              The diagonal represents self-correlations (r = 1).
              Focusing or hiding the diagonal changes only the display,
              not the team’s original coefficients.
              Correlation does not establish causation.
            </p>
          </div>
        )}

        </div>

        <div className="viz-card-source">
          <strong>Source</strong>
          {chart.sourceUrl ? (
            <a
              href={chart.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {chart.source} ↗
            </a>
          ) : (
            <span>{chart.source}</span>
          )}
        </div>
      </div>
    </article>
  );
}

function Visualization01() {
  return (
    <main id="main-content" className="viz-page">
      <a
        className="viz-back"
        href={import.meta.env.BASE_URL}
      >
        ← Back to home
      </a>

      <header className="viz-hero">
        <span className="viz-eyebrow">
          DATADETECTIVES / VISUALIZATION 01
        </span>

        <h1>AI, Social Media & Trust</h1>

        <p className="viz-intro">
          How transparent is AI-generated content?
          Do people trust it? And what can automated
          account behavior tell us about social media?
        </p>

        <nav className="viz-navigation" aria-label="Chart sections">
          {SECTIONS.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              <span>{section.number}</span>
              {section.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>
      </header>

      {SECTIONS.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="viz-section"
          aria-labelledby={`${section.id}-title`}
        >
          <div className="viz-section-header">
            <span className="viz-section-number">
              {section.number}
            </span>

            <div>
              <span className="viz-section-label">
                {section.label}
              </span>

              <h2 id={`${section.id}-title`}>
                {section.title}
              </h2>

              <p>{section.description}</p>
            </div>
          </div>

          <div className="viz-card-list">
            {section.charts.map((chart, index) => (
              <ChartCard
                key={chart.id}
                chart={chart}
                index={index}
              />
            ))}
          </div>
        </section>
      ))}

      <footer className="viz-page-footer">
        <p>
          These visualizations describe specific research
          samples. Findings should not be generalized to
          all social media accounts or users.
        </p>

        <a href="#main-content">
          Back to top ↑
        </a>
      </footer>
    </main>
  );
}

export default Visualization01;
