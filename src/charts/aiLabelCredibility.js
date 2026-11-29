
const totalRespondents = 515;

// Counts from the original survey dataset:
// Q13: Simple "Created with AI" label
// Q21: Label + explanation link
// Q30: Label + detailed creation history

const scenarios = [
  {
    label: 'Simple AI label',
    counts: [36, 60, 225, 92, 102],
  },
  {
    label: 'Label + explanation',
    counts: [38, 40, 232, 101, 104],
  },
  {
    label: 'Detailed creation history',
    counts: [45, 32, 209, 126, 103],
  },
];

const categories = [
  {
    name: 'Much less credible',
    color: '#C9505B',
  },
  {
    name: 'Somewhat less credible',
    color: '#E89C8F',
  },
  {
    name: 'No difference',
    color: '#CBD5E1',
  },
  {
    name: 'Somewhat more credible',
    color: '#60A5FA',
  },
  {
    name: 'Much more credible',
    color: '#2563EB',
  },
];

const data = categories.map((category, index) => {
  const counts = scenarios.map(
    (scenario) => scenario.counts[index]
  );

  const percentages = counts.map(
    (count) => (count / totalRespondents) * 100
  );

  return {
    type: 'bar',
    orientation: 'h',
    name: category.name,

    y: scenarios.map((scenario) => scenario.label),
    x: counts,
    customdata: percentages,

    marker: {
      color: category.color,
      line: {
        color: '#FFFFFF',
        width: 1,
      },
    },

    text: percentages.map(
      (percentage) => `${percentage.toFixed(1)}%`
    ),
    textposition: 'inside',
    insidetextanchor: 'middle',
    textfont: {
      color: index === 2 ? '#334155' : '#FFFFFF',
      size: 12,
    },

    hovertemplate:
      `<b>%{y}</b><br>` +
      `${category.name}<br>` +
      `%{x} of ${totalRespondents} respondents<br>` +
      `%{customdata:.1f}%` +
      '<extra></extra>',
  };
});

const aiLabelCredibility = {
  data,

  layout: {
    title: {
      text: 'AI Labels and Perceived Credibility',
      font: { size: 20 },
    },

    barmode: 'stack',
    barnorm: 'percent',

    height: 480,

    margin: {
      l: 185,
      r: 40,
      t: 90,
      b: 120,
    },

    xaxis: {
      title: 'Percentage of respondents',
      range: [0, 100],
      ticksuffix: '%',
      gridcolor: '#E2E8F0',
      zeroline: false,
      fixedrange: true,
    },

    yaxis: {
      autorange: 'reversed',
      automargin: true,
      fixedrange: true,
    },

    legend: {
      orientation: 'h',
      x: 0.5,
      xanchor: 'center',
      y: -0.3,
      font: { size: 11 },
    },

    bargap: 0.45,
    hovermode: 'closest',

    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',

    font: {
      family: 'Arial, sans-serif',
      color: '#334155',
    },
  },
};

export default aiLabelCredibility;
