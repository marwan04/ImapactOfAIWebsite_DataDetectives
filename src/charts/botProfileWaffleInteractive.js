// Display-only transformation of the team's existing 100-cell waffle export.
// The z grid and rounded percentages remain unchanged.
const CATEGORY_COLORS = ['#2563EB', '#0D9488', '#F59E0B', '#8B5CF6'];
const MUTED_COLOR = '#E2E8F0';

export function getBotProfileCategories(figure) {
  const grid = figure.data[0].z;
  const counts = grid.flat().reduce((result, categoryIndex) => {
    result[categoryIndex] = (result[categoryIndex] ?? 0) + 1;
    return result;
  }, {});

  return figure.data.slice(1).map((trace, index) => {
    const match = trace.name.match(/^(.*?)\s*\((\d+)%\)$/);
    return {
      index,
      label: match ? match[1] : trace.name,
      percentage: match ? Number(match[2]) : counts[index],
      cells: counts[index] ?? 0,
      color: CATEGORY_COLORS[index],
    };
  });
}

function discreteColorscale(colors) {
  const denominator = colors.length - 1;
  const epsilon = 0.000001;

  return colors.flatMap((color, index) => [
    [
      index === 0 ? 0 : (index - 0.5) / denominator + epsilon,
      color,
    ],
    [
      index === denominator ? 1 : (index + 0.5) / denominator - epsilon,
      color,
    ],
  ]);
}

export function createInteractiveBotProfileWaffle(figure, selectedIndex = null) {
  const original = figure.data[0];
  const categories = getBotProfileCategories(figure);
  const colors = categories.map(({ color, index }) =>
    selectedIndex === null || selectedIndex === index ? color : MUTED_COLOR
  );

  return {
    data: [{
      ...original,
      // Retain every cell of the teammate's original 10 x 10 grid.
      z: original.z,
      text: original.text,
      customdata: original.z.map((row) =>
        row.map((index) => categories[index].percentage)
      ),
      colorscale: discreteColorscale(colors),
      zmin: 0,
      zmax: categories.length - 1,
      showscale: false,
      xgap: 4,
      ygap: 4,
      hoverinfo: undefined,
      hovertemplate:
        '<b>%{text}</b><br>' +
        'Displayed share: %{customdata}%<br>' +
        'One square of 100 in the team chart' +
        '<extra></extra>',
    }],
    layout: {
      height: 450,
      margin: { l: 24, r: 24, t: 28, b: 30 },
      xaxis: {
        visible: false,
        fixedrange: true,
        constrain: 'domain',
      },
      yaxis: {
        visible: false,
        scaleanchor: 'x',
        scaleratio: 1,
        fixedrange: true,
        constrain: 'domain',
      },
      showlegend: false,
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
    },
  };
}
