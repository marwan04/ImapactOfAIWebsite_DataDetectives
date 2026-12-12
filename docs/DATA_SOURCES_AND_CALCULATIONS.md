# DataDetectives — Sources and Calculation Methods

**Project:** Mapping the Impact of AI  
**Website:** https://marwan04.github.io/ImapactOfAIWebsite_DataDetectives/  
**Repository:** https://github.com/marwan04/ImapactOfAIWebsite_DataDetectives  
**Updated:** 12 December 2026  
**Scope:** 17 displayed charts across Visualizations 01–03.

## How to interpret this reference

- **Verified from the site's numeric data:** the formulas, source values, and totals shown below can be reproduced from committed chart JSON and helper files.
- **Not independently reproducible:** some Fox8-23 and Kaggle team exports store finished aggregates but *not* the original preprocessing scripts. Suggested formulas explain possible computations, but do not assert undocumented steps.
- Values from different sources are **not comparable as if they were from one dataset**. Interactive highlighting changes the display; it does not change source data.

## Visualization 01 — Comparing categories (10 charts)

**Historical posts source:** [AI-generated historical posts (307 Instagram/TikTok posts)](https://zenodo.org/records/16871886), separately collected and not representative of all social posts.  
**Survey source:** [Perceived Trustworthiness of AI-Generated Social Media Content](https://databank.illinois.edu/datasets/IDB-6350115), 515 survey responses in the plotted charts.  
**Bot source:** [Fox8-23](https://zenodo.org/records/8035290), described as 1,140 bot + 1,140 human accounts; chart exports may have fewer valid records.  
**Correlation source:** [Bots on Social Media / Kaggle](https://www.kaggle.com/datasets/thedevastator/bot-activity-and-credibility-scores-on-social-me/data), a separate sample.

| # | Visualization | Inputs and calculation | Code/data |
|---|---|---|---|
| 1 | AI disclosure by platform | For each platform and disclosure indicator: count with indicator ÷ all posts on that platform × 100. Instagram n=134; TikTok n=173. Indicators overlap and their rates **do not** sum to 100%. | `src/data/chart_ai_disclosure_platform.json` |
| 2 | Disclosure details waffle | 98 with zero details, 189 with one, 20 with two (n=307). Category rate = count/307×100. Waffle's 100 squares are rounded to 32/62/6, **not** 100 observed posts. | `src/charts/aiDisclosureWaffle.js` |
| 3 | AI label vs perceived credibility | Each Q13/Q21/Q30 answer-category count ÷ 515 × 100. Plotly makes each five-category stacked response bar total 100%. Survey beliefs are not causal evidence. | `src/charts/aiLabelCredibility.js` |
| 4 | Trust by age heatmap | Q39 age-group × Q7 trust answer cross-tab. Cell rate = cell count ÷ valid respondents in that age group × 100 (n=514 with age). Each age row has its own denominator. | `src/charts/aiTrustByAge.js` |
| 5 | Skepticism of labeled AI | Q8 response-category count ÷ 515 × 100. 407/515 = ~79.0% sometimes/often/always skeptical. | `src/charts/aiLabelSkepticism.js` |
| 6 | Bot profile waffle | Exported 10×10 category grid: 71 complete profiles, 16 default avatar/no bio, 7 default avatar only, 6 custom avatar/no bio **cells**. Underlying account denominators not exported. | `src/data/chart_bot_completeness_waffle.json` |
| 7 | Replies vs originals | Exported average percentages: bot replies 49.7988%, human replies 24.4027%; original posts fill each bar to 100%. Comparison = 25.4 percentage **points**; source averaging method unavailable. | `src/data/chart_engagement_profile.json` |
| 8 | Dominant languages | Reported counts by account language: 1,118 reported human classifications, 1,139 English bots. Missing bot language categories are **unknown**, not zeros; underlying language-selection algorithm unavailable. | `src/data/chart_language_distribution.json` |
| 9 | Human/bot shares by posting source | For each source, provided human and bot shares sum to 100%. Twitter Web App: 96.8484% bot and 3.1516% human. Counts, record unit, and preprocessing unavailable; share ≠ popularity. | `src/data/chart_source_share.json` |
| 10 | Correlation heatmap | Exported 4×4 matrix of age, count, activity, English bot score. Strongest off-diagonal r = +0.996538 (count/activity). The site does **not** recompute correlations; underlying coefficient method and preprocessing not available. | `src/data/plot.json` |

## Visualization 02 — Time and distributions (6 charts)

### Historical AI posts (charts 11–13)

**Original source:** [Historical AI content posts dataset, Zenodo](https://zenodo.org/records/16871886). Original Excel file `hypervisual_historical_knowledge_dataset.xlsx` (307 records, dates from 2020–August 2025).  
**Committed data:** `src/data/historical_transparency_annual.json`, with 10 platform/year records, each storing `posts`, `labeled`, `image`, `video`, and `scores` counts.

**11. Annual AI-labeling rate — time series (line)**  
For each publication year y and platform p:
`100 × labeled_posts(y,p) / total_posts(y,p)`.  
The chart focuses on **2023–2025**; earlier years have only 2 (2020), 9 (2021), and 15 (2022) sampled posts. Sample denominators:

| Year | Instagram (labeled / total) | TikTok (labeled / total) |
|---|---:|---:|
| 2023 | 1/52 = 1.9% | 4/25 = 16.0% |
| 2024 | 4/28 = 14.3% | 10/18 = 55.6% |
| 2025 | 12/34 = 35.3% | 99/124 = 79.8% |

These are **within-sample rates**, not general estimates of social media AI adoption or changes in platform policy. 2025 ends in August.

**12. Disclosure information per post — distribution (jitter)**  
Each post receives a score = `[AI label = yes] + [named tool = yes] + [prompt supplied = yes]` (0–3). Across all 307 posts: 98 score 0, 189 score 1, 20 score 2, none score 3. The displayed **281** points cover years 2023–2025 only and are reconstructed from per-year/platform/score frequencies: the code loops once per category count, then adds a small deterministic **display-only jitter** around publication *year* and score. **The horizontal jitter is not an exact publication date.**

**13. Format mix over time — 100% stacked bar**  
Each period's image percentage = `100 × image_count / (image_count + video_count)` and video percentage analogously. Counts for 2023: 57 images, 20 videos (n=77); 2024: 22 images, 24 videos (n=46); 2025: 7 images, 151 videos (n=158). Platform filtering changes the denominator to the chosen platform's sample for that year. The sample was purposively collected, so the apparent shift does not establish a platform-wide trend.

### Fox8-23 account behavior (charts 14–15)

**Source:** [Fox8-23](https://zenodo.org/records/8035290). **Exported numeric files** were created by a teammate; no raw transformation scripts were committed.

**14. Individual-account mean posting time — boxplot**  
`src/data/chart_hourly_boxplot.json` stores an average UTC hour per account: **1,139 humans** and **1,140 bots**. Plotly computes boxplot quantiles from those exported per-account numbers. Across accounts, the displayed group medians are approximately **12.47 UTC hours for humans** and **11.56 UTC hours for bots**. If the original account means were computed as arithmetic averages of recorded tweet hours, this is **not a circular mean**; wrapping at midnight makes it an imperfect measure of posting rhythm. Raw inclusion criteria and mean-calculation method remain unverified.

**15. Hourly posting activity — 24-hour line chart**  
`src/data/chart_hourly_posting_activity.json` provides 24 percentages per group (hours 0–23 UTC). Each group's reported percentages total 100%, consistent with `100 × tweets_at_hour / all_recorded_tweets_in_that_group`. The peak in the export is **07:00 UTC for bots** (~4.65%) and **16:00 UTC for humans** (~5.62%). These percentages describe **hour-of-day composition**, not chronological growth. The original aggregation and dates are not reproducible from this export alone.

### Annual web traffic — different dataset (chart 16)

**16. Bad bots, good bots and human web traffic — line chart**  
**Source:** [Imperva/Thales 2025 Bad Bot Report](https://www.imperva.com/resources/wp-content/uploads/sites/6/reports/2025-Bad-Bot-Report.pdf) and [2026 Bad Bot Report](https://www.imperva.com/blog/bad-bot-report-2026-bots-agentic-age/).  
**Data:** `src/data/imperva_data_export.json`; years **2019–2025** are the **traffic measurement years**, with the corresponding report issued the following year.

The displayed values are published rounded traffic-share percentages, not percentages recomputed from web-request logs. For **2024**: bad 37%, good 14%, human 49%; for **2025**: bad 40%, good 13%, human 47%. The **2021 and 2023** rounded series total 101%, a reporting-rounding artifact. This is measured **web traffic**, not Twitter accounts, posts, or a global population survey; comparisons with Fox8 must be contextual rather than numerical.

## Visualization 03 — Displaying maps (chart 17)

**17. Where Is Generative AI Being Used? — world choropleth**

**Source:** [Microsoft AI Diffusion Report](https://github.com/microsoft/ai-diffusion-report) / [Q2 2026 country CSV](https://github.com/microsoft/ai-diffusion-report/blob/507c31611c2af77abf44de43036f3ea1d599c248/data/AI_Diffusion_Q22026_Update.csv). Related [technical paper](https://doi.org/10.48550/arXiv.2511.02781). Source license: MIT (see [license](licenses/MICROSOFT_AI_DIFFUSION_MIT.md)). Source verified 12 December 2026; frozen at commit `507c31611c2af77abf44de43036f3ea1d599c248`.

**Committed export:** `src/data/ai_diffusion_q2_2026.json`; **147 economies**, with estimates in **H1 2025, H2 2025, Q1 2026, Q2 2026**.

**Definition:** Microsoft's modeled **AI diffusion** is the estimated share of working-age people who used a generative AI tool during the observation period. Its underlying inputs include aggregated, anonymized telemetry with adjustments for device/OS penetration, internet penetration and population. It is not a measure of AI skill, productivity, satisfaction, or societal impact.

**Preparation (no country-level inference):**
1. Read the source CSV's `Economy` and four percentage columns.
2. Remove each `%` suffix and parse as numeric *percentage* (e.g., `73.3%` becomes `73.3`, not `0.733`).
3. Match country/economy display names to ISO 3166-1 alpha-3 identifiers, using [country-code reference](https://github.com/datasets/country-codes) and explicit aliases for naming variants.
4. Render each row's **unmodified** percentage on a Plotly `choropleth` using `locationmode: 'ISO-3'` and **Natural Earth** projection.
5. Apply a **fixed 0–80% scale** to all four periods; economies with no data are gray. Changing period does not interpolate or aggregate countries. The basemap is a locally bundled [Plotly v4.3.1 UN-derived 1:110m TopoJSON](https://github.com/plotly/plotly.js/blob/v4.3.1/dist/topojson/world_110m.json) at `public/maps/world_110m.json` (see [Plotly license](licenses/PLOTLY_MIT.txt) and [boundary methodology](https://plotly.com/blog/improved-map-accuracy-plotlyjs-un-geodata/)). 146 source economies match country polygons. Singapore (no polygon at this resolution) is shown by a point at 103.82° E, 1.35° N using the same color scale. Boundaries do not imply a position on territorial status.
6. Hover shows the selected economy, period and percentage; the side panel shows that economy's four source percentages.

**Displayed computations:** The selected economy's change since H1 2025 is **percentage-point change** = `selected_period_value − h1_2025_value`. Rank = 1 + the number of the **147 source economies** with a strictly higher percentage in the selected period. Equal values share rank; the top-five list sorts descending with alphabetical tie-breaking. Example from the Q2 2026 CSV: **United Arab Emirates: 73.3%**, **Singapore: 64.3%**; these are source estimates and not independently measured by our team.

**Limitations:** Estimates are model-based and may be updated by Microsoft. Missing or omitted economies should **not** be assigned 0%; the map's country polygons may not cover some territories as independent shapes. Geographic comparisons can reflect differing access and measurement adjustments. The geometry does not depict exact local borders.

**Verification:** All 588 source percentages (147 × 4) and economy names were checked against the pinned CSV; no mismatches were found. The 147 ISO-3 codes are unique. Run `python3 scripts/verify_map_data.py /path/to/AI_Diffusion_Q22026_Update.csv` to repeat the comparison and geometry coverage checks. Bundled geometry removes dependence on the map CDN.

## Reproducibility and cautions

- **Presentation is reproducible** from the committed JSON and chart helpers for all 17 charts. **Original raw estimation/aggregation** is *not* independently reproducible for some team-exported Fox8 and Kaggle summaries; do not claim otherwise.
- **Data-source boundaries:** historical posts, survey perceptions, Fox8 social-media accounts, Imperva observed web traffic, and Microsoft AI diffusion estimates are unrelated measurement samples.
- **Intentionally excluded:** the extra `src/data/plot (1).json` contains seven user-location counts but lacks location names, so it cannot legitimately be plotted geographically without restoring identifiers.
- **Access:** The repository reference is the maintained technical index; the separate methodology document provides additional per-chart explanations and values.
