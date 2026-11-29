// Presentation-only transformation of the team's exported Plotly chart.
// Never infer counts for languages absent from a particular source trace.
export const LANGUAGE_LABELS = {
  ar: 'Arabic',
  de: 'German',
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  in: 'Indonesian',
  ja: 'Japanese',
  pt: 'Portuguese',
  tr: 'Turkish',
  und: 'Undetermined',
};

export function languageLabel(code) {
  return LANGUAGE_LABELS[code] ?? code.toUpperCase();
}

export function getLanguageCodes(figure) {
  const codes = [...new Set(figure.data.flatMap((trace) => trace.x ?? []))];

  // Sort by combined counts in the JSON export; ties use language names.
  const countByCode = new Map();
  for (const trace of figure.data) {
    trace.x.forEach((code, index) => {
      countByCode.set(code, (countByCode.get(code) ?? 0) + trace.y[index]);
    });
  }

  return codes.sort((a, b) =>
    (countByCode.get(b) ?? 0) - (countByCode.get(a) ?? 0) ||
    languageLabel(a).localeCompare(languageLabel(b))
  );
}

function fadedColor(hex) {
  const rgb = [1, 3, 5].map((start) =>
    parseInt(hex.slice(start, start + 2), 16)
  );
  return `rgba(${rgb.join(', ')}, 0.16)`;
}

export function createInteractiveLanguageFigure(
  source,
  { nonEnglishOnly = false, selectedLanguage = 'all' } = {}
) {
  const codes = getLanguageCodes(source).filter(
    (code) => !nonEnglishOnly || code !== 'en'
  );
  const names = codes.map(languageLabel);

  const data = source.data.map((original) => {
    const isBot = original.name.toLowerCase() === 'bot';
    const color = isBot ? '#F59E0B' : '#2563EB';
    const countByCode = new Map(
      original.x.map((code, index) => [code, original.y[index]])
    );

    // Missing codes are omitted, not assigned a fabricated zero.
    const includedCodes = codes.filter((code) => countByCode.has(code));

    return {
      type: 'bar',
      name: isBot ? 'Bot accounts' : 'Human accounts',
      x: includedCodes.map(languageLabel),
      y: includedCodes.map((code) => countByCode.get(code)),
      marker: {
        color: includedCodes.map((code) =>
          selectedLanguage === 'all' || code === selectedLanguage
            ? color
            : fadedColor(color)
        ),
      },
      hovertemplate:
        '<b>%{x}</b><br>' +
        (isBot ? 'Bot accounts: ' : 'Human accounts: ') +
        '%{y:,.0f}<extra></extra>',
    };
  });

  return {
    data,
    layout: {
      barmode: 'group',
      height: 490,
      margin: { l: 62, r: 25, t: 60, b: 130 },
      bargap: 0.23,
      bargroupgap: 0.06,
      font: { family: 'Arial, sans-serif', color: '#334155' },
      xaxis: {
        title: { text: 'Dominant language' },
        type: 'category',
        categoryorder: 'array',
        categoryarray: names,
        tickangle: -35,
        tickfont: { size: 11 },
        automargin: true,
        showgrid: false,
        fixedrange: true,
      },
      yaxis: {
        title: { text: 'Number of accounts' },
        rangemode: 'tozero',
        tickformat: ',d',
        gridcolor: '#E2E8F0',
        zeroline: false,
        automargin: true,
        fixedrange: true,
      },
      legend: {
        orientation: 'h',
        x: 0,
        y: 1.16,
        font: { size: 12 },
      },
      hovermode: 'closest',
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
    },
  };
}
