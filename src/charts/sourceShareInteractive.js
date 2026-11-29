// Presentation-only transformations of the team's tweet-source export.
// Percentages are preserved exactly; no underlying counts are inferred.
const ACCOUNT_TYPES = {
  bot: { label: 'Bot accounts', color: '#D97706' },
  human: { label: 'Human accounts', color: '#2563EB' },
};

const MUTED_OPACITY = 0.18;

function fadedColor(hex, opacity = MUTED_OPACITY) {
  const rgb = [1, 3, 5].map((offset) =>
    parseInt(hex.slice(offset, offset + 2), 16)
  );
  return `rgba(${rgb.join(', ')}, ${opacity})`;
}

export function getTweetSources(figure) {
  return [...new Set(figure.data.flatMap((trace) => trace.y ?? []))];
}

export function getSourceShareSummary(figure, selectedSource) {
  if (selectedSource === 'all') return null;

  const shares = Object.fromEntries(figure.data.map((trace) => {
    const index = trace.y.indexOf(selectedSource);
    return [trace.name, index < 0 ? null : trace.x[index]];
  }));

  return {
    source: selectedSource,
    bot: shares.bot,
    human: shares.human,
  };
}

export function createInteractiveSourceShareFigure(
  figure,
  { selectedSource = 'all', highlightedAccountType = 'all' } = {}
) {
  const sources = getTweetSources(figure);

  const data = figure.data.map((trace) => {
    const config = ACCOUNT_TYPES[trace.name];
    const otherTrace = figure.data.find((item) => item.name !== trace.name);
    const otherValueBySource = new Map(
      otherTrace.y.map((source, index) => [source, otherTrace.x[index]])
    );

    const highlightedType =
      highlightedAccountType === 'all' ||
      highlightedAccountType === trace.name;

    return {
      type: 'bar',
      orientation: 'h',
      name: config.label,
      x: trace.x,
      y: trace.y,
      customdata: trace.y.map((source) => otherValueBySource.get(source)),
      marker: {
        color: trace.y.map((source) => {
          const highlightedRow =
            selectedSource === 'all' || selectedSource === source;
          return highlightedType && highlightedRow
            ? config.color
            : fadedColor(config.color);
        }),
      },
      text: trace.x.map((share, index) => {
        const highlightedRow =
          selectedSource === 'all' || selectedSource === trace.y[index];

        return highlightedType && highlightedRow && share >= 8
          ? `${share.toFixed(1)}%`
          : '';
      }),
      texttemplate: '%{text}',
      textposition: 'inside',
      insidetextanchor: 'middle',
      textfont: { color: '#FFFFFF', size: 11 },
      hovertemplate:
        '<b>%{y}</b><br>' +
        `${config.label}: ` +
        '%{x:.1f}% (exported share)<br>' +
        'Other account type: %{customdata:.1f}%' +
        '<extra></extra>',
    };
  });

  return {
    data,
    layout: {
      barmode: 'stack',
      height: 525,
      margin: { l: 160, r: 24, t: 78, b: 60 },
      font: { family: 'Arial, sans-serif', color: '#334155' },
      xaxis: {
        title: { text: 'Share within tweet source (%)' },
        range: [0, 100],
        dtick: 20,
        ticksuffix: '%',
        gridcolor: '#E2E8F0',
        zeroline: false,
        fixedrange: true,
      },
      yaxis: {
        title: { text: '' },
        categoryorder: 'array',
        categoryarray: sources,
        autorange: 'reversed',
        automargin: true,
        fixedrange: true,
      },
      bargap: 0.27,
      legend: {
        orientation: 'h',
        x: 0,
        y: 1.16,
        font: { size: 12 },
        title: { text: '' },
      },
      hovermode: 'closest',
      uniformtext: { mode: 'hide', minsize: 10 },
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
    },
  };
}
