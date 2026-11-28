import { useEffect, useRef } from 'react';
import Plotly from 'plotly.js-dist-min';

import botCompletenessWaffle from '../data/chart_bot_completeness_waffle.json';
import botCompletenessDonut from '../data/chart_bot_completeness.json';
import engagementProfile from '../data/chart_engagement_profile.json';
import languageDistribution from '../data/chart_language_distribution.json';
import sourceShare from '../data/chart_source_share.json';
import topLocations from '../data/plot (1).json';
import correlationHeatmap from '../data/plot.json';

const CHARTS = [
  { id: 'bot-waffle', figure: botCompletenessWaffle },
  { id: 'bot-donut', figure: botCompletenessDonut },
  { id: 'engagement-profile', figure: engagementProfile },
  { id: 'language-distribution', figure: languageDistribution },
  { id: 'source-share', figure: sourceShare },
  { id: 'top-locations', figure: topLocations },
  { id: 'correlation-heatmap', figure: correlationHeatmap },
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
      autosize: true,
    };

    Plotly.newPlot(el, normalizedData, layout, { responsive: true });

    return () => {
      Plotly.purge(el);
    };
  }, [figure]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        maxWidth: figure.layout?.width ? `${figure.layout.width}px` : '100%',
        minHeight: figure.layout?.height ? `${figure.layout.height}px` : '450px',
      }}
    />
  );
}

function Visualization01() {
  return (
    <main style={{ padding: '2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <a href="/ImapactOfAIWebsite_DataDetectives/">Back to Home</a>
      <h1>Visualization 01</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', marginTop: '1.5rem' }}>
        {CHARTS.map(({ id, figure }) => (
          <section key={id}>
            <PlotlyChart figure={figure} />
          </section>
        ))}
      </div>
    </main>
  );
}

export default Visualization01;