// Presentation-only transformation of the team's Fox8-23 chart export.
// Preserve the original average percentages and the two stacked series.
const POST_TYPES = {
  replies_pct: {
    label: 'Replies',
    color: '#2563EB',
  },
  original_pct: {
    label: 'Original posts',
    color: '#0D9488',
  },
};

function displayAccount(account) {
  return account === 'bot' ? 'Bot accounts' : 'Human accounts';
}

export function getEngagementComparison(figure, focus = 'all') {
  const series = figure.data.map((trace) => ({
    name: trace.name,
    values: Object.fromEntries(trace.x.map((account, index) => [
      account,
      trace.y[index],
    ])),
  }));

  if (focus === 'all') {
    return {
      title: 'Each account-type bar totals 100%',
      description: 'The stacked bars show the average percentage split between replies and original posts for the sampled accounts.',
      bot: null,
      human: null,
      difference: null,
    };
  }

  const item = series.find((trace) => trace.name === focus);
  if (!item) return null;

  const bot = item.values.bot;
  const human = item.values.human;
  const difference = Math.abs(bot - human);
  const higher = bot > human ? 'Bot accounts' : 'Human accounts';

  return {
    title: `${difference.toFixed(1)} percentage points`,
    description: `${higher} have the higher average share of ${POST_TYPES[focus].label.toLowerCase()} in this sample.`,
    bot,
    human,
    difference,
  };
}

export function createInteractiveEngagementFigure(figure, focus = 'all') {
  const traces = figure.data.map((trace) => {
    const config = POST_TYPES[trace.name];
    const highlighted = focus === 'all' || focus === trace.name;

    return {
      ...trace,
      name: config.label,
      // The original x/y values remain unchanged for accurate stacking.
      x: trace.x.map(displayAccount),
      y: trace.y,
      marker: {
        color: config.color,
      },
      opacity: highlighted ? 1 : 0.17,
      texttemplate: highlighted ? '%{y:.1f}%' : '',
      textposition: 'inside',
      insidetextanchor: 'middle',
      textfont: { color: '#FFFFFF', size: 14 },
      hovertemplate:
        '<b>%{x}</b><br>' +
        `${config.label}: ` +
        '%{y:.1f}% average share of posts' +
        '<extra></extra>',
    };
  });

  return {
    data: traces,
    layout: {
      barmode: 'stack',
      height: 430,
      margin: { l: 78, r: 30, t: 80, b: 72 },
      bargap: 0.48,
      font: { family: 'Arial, sans-serif', color: '#334155' },
      xaxis: {
        title: { text: 'Account type' },
        type: 'category',
        categoryorder: 'array',
        categoryarray: ['Bot accounts', 'Human accounts'],
        fixedrange: true,
        showgrid: false,
      },
      yaxis: {
        title: { text: 'Average share of posts (%)' },
        range: [0, 100],
        dtick: 20,
        ticksuffix: '%',
        gridcolor: '#E2E8F0',
        zeroline: false,
        fixedrange: true,
      },
      legend: {
        orientation: 'h',
        x: 0,
        y: 1.2,
        font: { size: 12 },
        title: { text: '' },
      },
      hovermode: 'closest',
      uniformtext: { mode: 'hide', minsize: 11 },
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
    },
  };
}
