
const trustLevels = [
  'Fully distrust',
  'Mostly distrust',
  'Neutral',
  'Mostly trust',
  'Fully trust',
];

// Source: AI Survey, November 2024
// Q39 = Age group
// Q7 = General trust in AI-generated content
//
// Counts are ordered by the five trust levels above.

const ageGroups = [
  {
    age: '18–24',
    counts: [5, 7, 19, 5, 9],
  },
  {
    age: '25–34',
    counts: [14, 16, 45, 27, 10],
  },
  {
    age: '35–44',
    counts: [8, 15, 41, 19, 7],
  },
  {
    age: '45–54',
    counts: [8, 11, 44, 7, 6],
  },
  {
    age: '55–64',
    counts: [19, 25, 42, 10, 4],
  },
  {
    age: '65+',
    counts: [17, 27, 31, 14, 2],
  },
];

// Calculate the total respondents for each age group.
const ageData = ageGroups.map((group) => {
  const total = group.counts.reduce(
    (sum, count) => sum + count,
    0
  );

  return {
    ...group,
    total,
    label: `${group.age} (n=${total})`,
  };
});

// Each row adds up to 100% before rounding.
const percentages = ageData.map((group) =>
  group.counts.map(
    (count) => (count / group.total) * 100
  )
);

// Store counts and denominators for the hover tooltip.
const hoverData = ageData.map((group) =>
  group.counts.map((count) => [
    count,
    group.total,
  ])
);

const aiTrustByAge = {
  data: [
    {
      type: 'heatmap',

      x: trustLevels,
      y: ageData.map((group) => group.label),
      z: percentages,

      customdata: hoverData,

      colorscale: [
        [0, '#EFF6FF'],
        [0.5, '#BFDBFE'],
        [1, '#60A5FA'],
      ],

      zmin: 0,
      zmax: 60,

      xgap: 4,
      ygap: 4,

      texttemplate: '%{z:.1f}%',
      textfont: {
        size: 12,
        color: '#1E293B',
      },

      colorbar: {
        title: {
          text: 'Share (%)',
          side: 'right',
        },
        ticksuffix: '%',
        thickness: 16,
      },

      hovertemplate:
        '<b>Age: %{y}</b><br>' +
        'Trust: %{x}<br>' +
        '%{z:.1f}% of age group<br>' +
        '%{customdata[0]} of %{customdata[1]} respondents' +
        '<extra></extra>',
    },
  ],

  layout: {
    title: {
      text: 'Trust in AI-Generated Content by Age',
      font: { size: 20 },
    },

    height: 520,

    margin: {
      l: 150,
      r: 110,
      t: 90,
      b: 110,
    },

    xaxis: {
      title: 'Trust level',
      tickangle: -20,
      automargin: true,
      fixedrange: true,
    },

    yaxis: {
      title: 'Age group',
      autorange: 'reversed',
      automargin: true,
      fixedrange: true,
    },

    annotations: [
      {
        text:
          'Percentages are calculated within each age group (n=514)',
        x: 0.5,
        y: -0.33,
        xref: 'paper',
        yref: 'paper',
        showarrow: false,
        font: {
          size: 11,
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

export default aiTrustByAge;
