
const totalPosts = 307;

const groups = [
  {
    name: 'No details recorded',
    count: 98,
    cells: 32,
    color: '#94A3B8',
  },
  {
    name: 'One detail recorded',
    count: 189,
    cells: 62,
    color: '#6366F1',
  },
  {
    name: 'Two details recorded',
    count: 20,
    cells: 6,
    color: '#14B8A6',
  },
];

let cellIndex = 0;

const data = groups.map((group) => {
  const x = [];
  const y = [];

  for (let i = 0; i < group.cells; i++) {
    x.push(cellIndex % 10);
    y.push(9 - Math.floor(cellIndex / 10));
    cellIndex++;
  }

  const percentage = (
    (group.count / totalPosts) * 100
  ).toFixed(1);

  return {
    type: 'scatter',
    mode: 'markers',
    name: `${group.name} (${percentage}%)`,
    x,
    y,
    marker: {
      symbol: 'square',
      size: 24,
      color: group.color,
      line: {
        color: '#FFFFFF',
        width: 1,
      },
    },
    hovertemplate:
      `<b>${group.name}</b><br>` +
      `${group.count} of ${totalPosts} posts<br>` +
      `${percentage}% of the sample` +
      '<extra></extra>',
  };
});

const aiDisclosureWaffle = {
  data,
  layout: {
    title: {
      text: 'How Much AI Information Is Disclosed?',
      x: 0.5,
      xanchor: 'center',
      font: { size: 20 },
    },
    height: 490,
    margin: {
      l: 40,
      r: 40,
      t: 95,
      b: 110,
    },
    xaxis: {
      visible: false,
      range: [-0.5, 9.5],
      fixedrange: true,
    },
    yaxis: {
      visible: false,
      range: [-0.5, 9.5],
      scaleanchor: 'x',
      scaleratio: 1,
      fixedrange: true,
    },
    legend: {
      orientation: 'h',
      x: 0.5,
      xanchor: 'center',
      y: -0.12,
      font: { size: 12 },
    },
    annotations: [
      {
        text: 'Each square represents approximately 1% of 307 posts',
        x: 0.5,
        y: 1.08,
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

export default aiDisclosureWaffle;
