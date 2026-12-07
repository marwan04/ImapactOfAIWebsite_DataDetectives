// Presentation-only helpers for Fox8-23 hourly activity exports and the
// independently sourced Imperva web-traffic statistics. Raw values are unchanged.
const GROUPS = {
  human: { label: 'Human accounts', color: '#2563EB' },
  bot: { label: 'Bot accounts', color: '#D97706' },
};

export function getHourlySummary(figure) {
  return figure.data.map((trace) => {
    const peak = Math.max(...trace.y);
    const low = Math.min(...trace.y);
    return {
      group: trace.name,
      peakHour: trace.x[trace.y.indexOf(peak)],
      peakShare: peak,
      lowHour: trace.x[trace.y.indexOf(low)],
      lowShare: low,
    };
  });
}

export function getPostingHourSummary(figure) {
  return figure.data.map((trace) => {
    const sorted = [...trace.y].sort((a, b) => a - b);
    const median = sorted.length % 2 === 0
      ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
      : sorted[Math.floor(sorted.length / 2)];
    return { group: trace.name, median, accounts: sorted.length };
  });
}

export function makeHourlyActivityFigure(figure, focus = 'all') {
  return {
    data: figure.data.map((original) => {
      const group = GROUPS[original.name];
      const selected = focus === 'all' || focus === original.name;
      return {
        type: 'scatter',
        mode: 'lines+markers',
        name: group.label,
        x: original.x,
        y: original.y,
        opacity: selected ? 1 : 0.18,
        line: { color: group.color, width: 3 },
        marker: { color: group.color, size: 7 },
        hovertemplate:
          '<b>%{fullData.name} · %{x}:00 UTC</b><br>' +
          '%{y:.2f}% of recorded group tweets<extra></extra>',
      };
    }),
    layout: {
      height: 465,
      margin: { l: 78, r: 28, t: 70, b: 76 },
      font: { family: 'Fira Sans, Arial, sans-serif', color: '#334155' },
      xaxis: {
        title: { text: 'Hour of day (UTC)' },
        range: [0, 23], dtick: 2, fixedrange: true,
        gridcolor: '#E2E8F0', zeroline: false,
      },
      yaxis: {
        title: { text: 'Share of recorded tweets (%)' },
        rangemode: 'tozero', ticksuffix: '%', fixedrange: true,
        gridcolor: '#E2E8F0', zeroline: false,
      },
      legend: { orientation: 'h', x: 0, y: 1.17 },
      hovermode: 'x unified',
      paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)',
    },
  };
}

export function makePostingHourBoxFigure(figure, focus = 'all', showPoints = false) {
  return {
    data: figure.data.map((original) => {
      const group = GROUPS[original.name];
      const selected = focus === 'all' || focus === original.name;
      return {
        type: 'box',
        name: group.label,
        x: original.y.map(() => group.label),
        y: original.y,
        marker: { color: group.color, size: 3, opacity: 0.34 },
        line: { color: group.color, width: 2 },
        fillcolor: original.name === 'bot' ? 'rgba(217,119,6,0.22)' : 'rgba(37,99,235,0.20)',
        opacity: selected ? 1 : 0.16,
        boxpoints: showPoints ? 'all' : 'outliers',
        jitter: showPoints ? 0.45 : 0,
        pointpos: 0,
        whiskerwidth: 0.55,
        hovertemplate:
          '<b>%{fullData.name}</b><br>Account average of UTC posting hours: %{y:.2f}<extra></extra>',
        showlegend: false,
      };
    }),
    layout: {
      height: 475,
      margin: { l: 84, r: 26, t: 45, b: 70 },
      font: { family: 'Fira Sans, Arial, sans-serif', color: '#334155' },
      boxmode: 'group',
      xaxis: {
        title: { text: 'Account group' },
        categoryorder: 'array',
        categoryarray: ['Human accounts', 'Bot accounts'],
        fixedrange: true, showgrid: false,
      },
      yaxis: {
        title: { text: 'Mean recorded posting hour (UTC)' },
        range: [0, 24], dtick: 4, fixedrange: true,
        gridcolor: '#E2E8F0', zeroline: false,
      },
      paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)',
    },
  };
}

const WEB_GROUPS = [
  { key: 'bad_bot', label: 'Bad bots', color: '#B91C1C' },
  { key: 'good_bot', label: 'Good bots', color: '#D97706' },
  { key: 'human', label: 'Human traffic', color: '#2563EB' },
];

export function makeWebTrafficFigure(records, focus = 'all') {
  return {
    data: WEB_GROUPS.map(({ key, label, color }) => ({
      type: 'scatter',
      mode: 'lines+markers',
      name: label,
      x: records.map((r) => r.data_year),
      y: records.map((r) => r[key]),
      customdata: records.map((r) => [r.report_year]),
      opacity: focus === 'all' || focus === key ? 1 : 0.17,
      line: { color, width: 3 },
      marker: { color, size: 9, line: { color: '#fff', width: 2 } },
      hovertemplate:
        '<b>%{fullData.name}</b><br>Data year: %{x}<br>' +
        '%{y:.1f}% of observed web traffic<br>' +
        'Report year: %{customdata[0]}<extra></extra>',
    })),
    layout: {
      height: 460,
      margin: { l: 78, r: 28, t: 70, b: 75 },
      font: { family: 'Fira Sans, Arial, sans-serif', color: '#334155' },
      xaxis: {
        title: { text: 'Traffic data year' }, dtick: 1,
        range: [2019, 2025], fixedrange: true,
        gridcolor: '#E2E8F0', zeroline: false,
      },
      yaxis: {
        title: { text: 'Share of observed web traffic (%)' },
        range: [0, 70], dtick: 10, ticksuffix: '%',
        fixedrange: true, gridcolor: '#E2E8F0', zeroline: false,
      },
      legend: { orientation: 'h', x: 0, y: 1.18 },
      hovermode: 'x unified',
      paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)',
    },
  };
}
