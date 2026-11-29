
const responses = [
  { label: 'Never', count: 45 },
  { label: 'Rarely', count: 63 },
  { label: 'Sometimes', count: 206 },
  { label: 'Often', count: 124 },
  { label: 'Always', count: 77 },
];

// Source: AI Trust Survey, November 2024
// Q8: How often do you question the credibility
// of AI-generated content even with a label?

const total = responses.reduce(
  (sum, response) => sum + response.count,
  0
);

const percentages = responses.map(
  (response) => (response.count / total) * 100
);

const aiLabelSkepticism = {
  data: [
    {
      type: 'bar',
      orientation: 'h',

      x: percentages,
      y: responses.map((response) => response.label),

      customdata: responses.map(
        (response) => response.count
      ),

      marker: {
        color: [
          '#CBD5E1',
          '#93C5FD',
          '#6366F1',
          '#2563EB',
          '#1E3A8A',
        ],
      },

      texttemplate: '%{x:.1f}%',
      textposition: 'outside',
      cliponaxis: false,

      hovertemplate:
        '<b>%{y}</b><br>' +
        '%{x:.1f}% of respondents<br>' +
        '%{customdata} of 515 people' +
        '<extra></extra>',
    },
  ],

  layout: {
    title: {
      text: 'How Often Do People Question Labeled AI Content?',
      font: { size: 20 },
    },

    height: 470,

    margin: {
      l: 110,
      r: 65,
      t: 90,
      b: 80,
    },

    xaxis: {
      title: 'Percentage of respondents',
      range: [0, 47],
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

    bargap: 0.3,

    annotations: [
      {
        text:
          '79.0% question credibility at least sometimes (n=515)',
        x: 0.5,
        y: -0.28,
        xref: 'paper',
        yref: 'paper',
        showarrow: false,
        font: {
          size: 12,
          color: '#64748B',
        },
      },
    ],

    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',

    font: {
      family: 'Arial, sans-serif',
      color: '#334155',
    },
  },
};

export default aiLabelSkepticism;
