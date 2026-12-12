# Mapping the Impact of AI — chart data sources and calculations

**DataDetectives · University of Genoa · Updated 12 December 2026**

This is the repository's method index for **all 17 displayed charts**. The fuller printable companion is the *DataDetectives Chart Data Sources and Calculations* PDF/Markdown document. A formula is documented as **confirmed** only when source counts or calculations are present in the repository. Some charts were supplied as preaggregated Plotly exports, so their original raw-processing steps are not independently reproducible here. Results from separate datasets must not be pooled.

## Visualization 01 — AI, Social Media & Trust

| # | Chart | Source | Data, calculation, limitations |
|---|---|---|---|
| 1 | AI disclosure across platforms | [Historical AI posts, Zenodo](https://zenodo.org/records/16871886) | `chart_ai_disclosure_platform.json`. Instagram 134 posts, TikTok 173. For each platform and field, `100 × field-positive posts / platform posts`. Example: AI labeled: 18/134 = 13.43% Instagram, 113/173 = 65.32% TikTok. Fields overlap, so their shares do not sum to 100%. |
| 2 | AI-related disclosure details (waffle) | Same historical-post sample | `aiDisclosureWaffle.js`. 98/307 posts with zero, 189/307 with one, 20/307 with two disclosed items. The 100-grid waffle allocates 32/62/6 illustrative squares, not individual posts. |
| 3 | AI labels and credibility (stacked bars) | [Illinois trust survey](https://databank.illinois.edu/datasets/IDB-6350115) | `aiLabelCredibility.js`; 515 respondents per scenario Q13, Q21, Q30. Response category share = respondent count / 515 × 100. Bar normalization uses original category counts. This represents opinions, not observed online behavior. |
| 4 | Trust by respondent age (heatmap) | Same survey | `aiTrustByAge.js`; age Q39 versus trust Q7; 514 valid ages. Per-age-row share = trust-category count / valid respondents in that age group × 100. Rows, not the entire matrix, sum to ~100%. |
| 5 | Skepticism of labeled AI (bar chart) | Same survey | `aiLabelSkepticism.js`; Q8 frequencies 45/63/206/124/77, total 515. Category percentages divide by 515. “At least sometimes” = (206+124+77)/515 = 79.0%. |
| 6 | Bot account profiles (waffle) | [Fox8-23](https://zenodo.org/records/8035290) | `chart_bot_completeness_waffle.json` + `botProfileWaffleInteractive.js`. Export has 71/16/7/6 squares in four categories, 100 visual cells. The raw number of accounts in each category is not recoverable from the export. |
| 7 | Replies vs original posts (stacked) | Fox8-23 | `chart_engagement_profile.json` + `engagementProfileInteractive.js`. Exported average percentages: bots 49.7988% replies, humans 24.4027% replies, difference 25.4 percentage points. Raw account-averaging procedure cannot be verified from the JSON export alone. |
| 8 | Dominant languages (grouped bars) | Fox8-23 | `chart_language_distribution.json` + `languageDistributionInteractive.js`. Counts of accounts in reported dominant-language groups. Bot export lists English (1,139) only: missing other categories are **not verified zeros**. |
| 9 | Human/bot share by tweet source | Fox8-23 | `chart_source_share.json` + `sourceShareInteractive.js`. Each source bar contains already-exported human and bot shares totaling 100%. Example: Twitter Web App 96.8484% bot and 3.1516% human. Per-source raw counts and tweet/account weighting are not available in the export. |
| 10 | Account activity and bot-score correlation (heatmap) | [Kaggle bot activity dataset](https://www.kaggle.com/datasets/thedevastator/bot-activity-and-credibility-scores-on-social-me/data) | `plot.json` + `correlationHeatmapInteractive.js`. Displays exported 4×4 correlation coefficients unchanged. Strongest off-diagonal correlation is Count–Activity r=0.996538. Original correlation method and filtering are not included. |

## Visualization 02 — The Evolution of AI Transparency / Automated Activity

| # | Chart | Source | Data, calculation, limitations |
|---|---|---|---|
| 11 | AI disclosure labeling over time (line) | Historical AI posts (Zenodo above) | `historical_transparency_annual.json` + `annualLineFigure`. For each year/platform: labeled posts / total sampled posts × 100; 2023–2025 selected (281 posts). Instagram 1/52, 4/28, 12/34; TikTok 4/25, 10/18, 99/124. 2025 is partial and sampling is selective. |
| 12 | Disclosure indicator score distribution (jitter) | Same historical-post sample | `historical_transparency_annual.json` + `disclosureJitterFigure`. Score = yes[AI label] + yes[tool named] + yes[prompt supplied] (0–3). Across full 307: 98/189/20/0 posts at scores 0/1/2/3. Visual marks for 2023–2025 are reconstructed from grouped frequencies; jitter offsets are **not actual dates**. |
| 13 | Image/video composition over time (100% bars) | Same historical-post sample | `historical_transparency_annual.json` + `formatFigure`. Images/(images+videos) × 100; videos analogously. Annual image/video counts: 2023 57/20; 2024 22/24; 2025 7/151. Platform filters change denominators, not source counts. |
| 14 | Average account posting hour (boxplot) | Fox8-23 | `chart_hourly_boxplot.json` + `botActivityInteractive.js`. Raw plot values are the arithmetic average observed UTC hour for each of 1,139 human and 1,140 bot accounts. Displayed medians ~12.475 UTC hours (human), ~11.563 (bot). The original aggregation script is absent; clock times are circular and this is not inter-post time. |
| 15 | Hourly posting activity (line) | Fox8-23 | `chart_hourly_posting_activity.json` + `botActivityInteractive.js`. Exported 24 hourly shares per group, individually summing to 100%. Bot peak 07:00 UTC 4.65%; human peak 16:00 UTC 5.62%. Raw pooling/account weighting cannot be independently confirmed. |
| 16 | Internet traffic attributed to bots/humans (line) | [Imperva 2025 report](https://www.imperva.com/resources/wp-content/uploads/sites/6/reports/2025-Bad-Bot-Report.pdf), [2026 report](https://www.imperva.com/blog/bad-bot-report-2026-bots-agentic-age/) | `imperva_data_export.json` + `botActivityInteractive.js`. Reproduces **published rounded** shares by data year 2019–2025; 2024 bad/good/human=37/14/49%, 2025=40/13/47%. In 2021 and 2023 rounded shares sum to 101%. These are **observed web requests, not tweets**. |

## Visualization 03 — AI Around the World (map)

**17. World choropleth: estimated generative AI usage by economy**

- **Primary dataset:** [Microsoft AI Economy Institute — AI Diffusion, Q2 2026 CSV](https://github.com/microsoft/ai-diffusion-report/blob/main/data/AI_Diffusion_Q22026_Update.csv). [Methodology repository](https://github.com/microsoft/ai-diffusion-report), [technical paper](https://doi.org/10.48550/arXiv.2511.02781). Microsoft publishes the data under MIT licensing.
- **Website files:** `src/data/ai_diffusion_q2_2026.json`, `src/pages/Visualization03.jsx`, `src/pages/Visualization03.css`.
- **Measure:** Microsoft's modeled **share of working-age people aged 15–64 who used a generative AI product during the reporting period**, estimated using aggregated, anonymized telemetry with adjustments for OS/device coverage, internet penetration and population. It is not a census and not AI's overall social impact.
- **Coverage:** 147 economy rows × 4 periods: H1 2025, H2 2025, Q1 2026 and Q2 2026.
- **Transformation:** Remove `%` and parse each published rate as a numeric percentage (e.g. `73.3%` → `73.3`). Convert original economy names to ISO 3166-1 alpha-3 codes via the [country codes reference](https://github.com/datasets/country-codes), with explicit aliases for naming variants. No countries/values are fabricated; missing geography is gray, **not zero**.
- **Encoding:** Plotly `choropleth`, `locationmode:'ISO-3'`, Natural Earth projection, same fixed **0–80% color range** for all four periods. Hover shows economy, published rate, period and H1 2025 baseline.
- **Interactions and calculation:** Period toggle swaps the source column. Country selection displays all four source rates, ranks economies within the 147 provided rows (descending), and calculates **change in percentage points = selected period rate − H1 2025 rate**. UAE: 59.4% → 73.3%, **+13.9 percentage points**; Singapore Q2 2026: 64.3%.
- **Caveats:** Cross-country comparisons depend on Microsoft's model and geographic coverage; some territories are not distinct map polygons. Color represents percentage of working-age people, not population totals. An unlabeled/gray polygon does not imply absence of AI use.

## Source separation and reproducibility

The historical AI-post sample, Illinois survey, Fox8-23 social bot tweets, Kaggle account records, Imperva observed web traffic, and Microsoft AI diffusion estimates **are different populations and measurement units**. Do not mix their denominators. Charts based on preaggregated team exports can be faithfully redrawn, but their raw preprocessing cannot be fully audited without the original notebooks or scripts. Chart filter and focus buttons alter the **view**, not the stored source numbers. The old `src/data/plot (1).json` location chart is intentionally excluded: it has seven counts but **no location names**, so no geographic assignments can responsibly be made.
