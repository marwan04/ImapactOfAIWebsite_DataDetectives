// Presentation-only transformation of the original team correlation matrix.
// Correlation coefficients are never recalculated or rounded in the plot data.
const LABELS = {
  age: 'Age',
  count: 'Count',
  activity: 'Activity',
  bot_score_english: 'English bot score',
};

export function correlationLabel(code) {
  return LABELS[code] ?? code.replaceAll('_', ' ');
}

export function correlationVariables(figure) {
  return figure.data[0].x;
}

export function correlationSummary(figure, selectedVariable = 'all') {
  const { x, y, z } = figure.data[0];
  const pairs = [];

  for (let row = 0; row < y.length; row += 1) {
    for (let col = 0; col < x.length; col += 1) {
      if (y[row] === x[col]) continue;
      // Ignore one copy of symmetric pairs.
      if (x.indexOf(y[row]) > col) continue;
      if (selectedVariable !== 'all' &&
          selectedVariable !== y[row] &&
          selectedVariable !== x[col]) continue;

      pairs.push({
        first: y[row],
        second: x[col],
        value: z[row][col],
      });
    }
  }

  if (!pairs.length) return null;

  pairs.sort((a, b) => Math.abs(b.value) - Math.abs(a.value));
  const strongest = pairs[0];

  return {
    first: correlationLabel(strongest.first),
    second: correlationLabel(strongest.second),
    value: strongest.value,
    direction: strongest.value > 0
      ? 'positive'
      : strongest.value < 0
        ? 'negative'
        : 'zero',
    context: selectedVariable === 'all'
      ? 'Strongest off-diagonal relationship in this export'
      : `Strongest reported relationship involving ${correlationLabel(selectedVariable)}`,
  };
}

export function createInteractiveCorrelationFigure(
  figure,
  { selectedVariable = 'all', excludeSelf = false } = {}
) {
  const source = figure.data[0];
  const labelsX = source.x.map(correlationLabel);
  const labelsY = source.y.map(correlationLabel);
  const position = source.x.indexOf(selectedVariable);
  const focus = position !== -1;

  // Only hide self-correlations in the alternative view. All original
  // coefficients remain untouched in source.z, including the diagonal.
  const z = source.z.map((row, rowIndex) =>
    row.map((value, colIndex) =>
      excludeSelf && source.y[rowIndex] === source.x[colIndex]
        ? null
        : value
    )
  );

  // Keep data available for hover throughout; focus only controls
  // annotations and the visible outlines.
  const text = z.map((row, rowIndex) =>
    row.map((value, colIndex) =>
      value === null ||
      (focus && rowIndex !== position && colIndex !== position)
        ? ''
        : value.toFixed(3)
    )
  );

  const highlightShape = (x0, x1, y0, y1) => ({
    type: 'rect',
    xref: 'x',
    yref: 'y',
    x0,
    x1,
    y0,
    y1,
    line: { color: '#1D4ED8', width: 3 },
    fillcolor: 'rgba(0,0,0,0)',
    layer: 'above',
  });

  const shapes = focus ? [
    // Numeric axis positions address categorical entries by index.
    highlightShape(-0.5, source.x.length - 0.5, position - 0.5, position + 0.5),
    highlightShape(position - 0.5, position + 0.5, -0.5, source.y.length - 0.5),
  ] : [];

  return {
    data: [{
      type: 'heatmap',
      x: labelsX,
      y: labelsY,
      z,
      text,
      texttemplate: '%{text}',
      textfont: { color: '#17233B', size: 12 },
      customdata: source.z, // still show actual coefficient if a cell is muted
      coloraxis: 'coloraxis',
      xgap: 3,
      ygap: 3,
      hoverongaps: false,
      hovertemplate:
        '<b>%{y} × %{x}</b><br>' +
        'Correlation (r): %{customdata:.4f}' +
        '<extra></extra>',
    }],
    layout: {
      height: 500,
      margin: { l: 116, r: 20, t: 66, b: 115 },
      font: { family: 'Arial, sans-serif', color: '#334155' },
      xaxis: {
        type: 'category',
        categoryorder: 'array',
        categoryarray: labelsX,
        tickangle: -30,
        tickfont: { size: 11 },
        showgrid: false,
        zeroline: false,
        fixedrange: true,
        automargin: true,
        side: 'bottom',
      },
      yaxis: {
        type: 'category',
        categoryorder: 'array',
        categoryarray: labelsY,
        autorange: 'reversed',
        tickfont: { size: 11 },
        showgrid: false,
        zeroline: false,
        fixedrange: true,
        automargin: true,
        scaleanchor: 'x',
        scaleratio: 1,
      },
      coloraxis: {
        cmin: -1,
        cmax: 1,
        cmid: 0,
        colorscale: [
          [0, '#93C5FD'],
          [0.5, '#F8FAFC'],
          [1, '#FCA5A5'],
        ],
        colorbar: {
          title: { text: 'r', side: 'right' },
          thickness: 13,
          len: 0.85,
          tickvals: [-1, -0.5, 0, 0.5, 1],
          tickfont: { size: 10 },
        },
      },
      shapes,
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
    },
  };
}
