# Data Visualization — Project Proposal

**Project:** Mapping the Impact of AI  
**Team:** DataDetectives (Marwan Alrifai, Zarifa Karimova, Vladislav Solodov)
**Topic:** AI-Generated Content on Social Media: Transparency and Trust.

## 1. Topic and Research Questions

Generative AI is changing how social media content is created and presented. However, AI-generated content is not always clearly identified, raising questions about transparency, credibility, and user trust.

Our project aims to investigate these issues using publicly available datasets and interactive visualizations.

**Main research question:**

How is AI-generated content presented and disclosed on social media, and how do users perceive and respond to it?

**Supporting questions:**

1.  How does AI-generated text differ from human-written content?
    
2.  How frequently do creators disclose AI-generated content, and does this differ across platforms?
    
3.  How do AI disclosure labels influence perceived credibility and trust?
    
4.  How does the information provided about AI usage relate to users' willingness to share, like, or comment?
    
5.  How does generative AI adoption vary across European countries?
    

## 2. Datasets and Data Assessment

We identified five publicly accessible datasets. Three are our proposed core sources, while two offer opportunities for additional analysis.

### Core Datasets

**Dataset 1: AI-Generated Historical Social Media Posts**

Source: Ruhr University Bochum / Zenodo  
[https://zenodo.org/records/16871886](https://zenodo.org/records/16871886)

-   **Data:** 307 AI-generated historical-content posts from Instagram and TikTok.
    
-   **Measurements:** AI labeling, tool and prompt disclosure, content type, and publication date.
    
-   **Coverage:** Instagram and TikTok; posts dated 2020–2025. No systematic geographic coverage.
    
-   **Purpose:** Compare transparency and disclosure practices across platforms.
    
-   **Limitations:** Small, specialized sample focused on historical imagery, not representative of social media overall.
    

**Dataset 2: Perceived Trustworthiness of AI-Generated Social Media Content**

Source: University of Illinois Urbana-Champaign  
[https://databank.illinois.edu/datasets/IDB-6350115](https://databank.illinois.edu/datasets/IDB-6350115)

-   **Data:** 515 completed survey responses.
    
-   **Measurements:** Five-point credibility and trust ratings, perceived usefulness of AI labels, and willingness to share, like, or comment.
    
-   **Coverage:** United States; November 2024.
    
-   **Purpose:** Compare perceptions of different AI disclosure labels.
    
-   **Limitations:** Self-reported perceptions and hypothetical engagement, rather than observed social media behavior. The sequential presentation of labels may influence responses.
    

**Dataset 3: Generative AI Adoption in Europe**

Source: Eurostat / Our World in Data  
[https://ourworldindata.org/grapher/share-europe-using-generative-ai](https://ourworldindata.org/grapher/share-europe-using-generative-ai)

-   **Data:** Statistics covering 33 European countries.
    
-   **Measurement:** Percentage of individuals aged 16–74 who used generative AI tools during the preceding three months.
    
-   **Coverage:** Europe; 2025.
    
-   **Purpose:** Provide geographic context through an interactive map.
    
-   **Limitations:** Measures general generative AI adoption, not specifically AI-generated social media content or user trust.
    

### Additional Candidate Datasets

**Dataset 4: AIGTBench**

[https://huggingface.co/datasets/tarryzhang/AIGTBench](https://huggingface.co/datasets/tarryzhang/AIGTBench)

Contains approximately 845,000 publicly available text samples from Reddit, Quora, and Medium, labeled as AI-generated or human-written.

We may use it to compare text length, vocabulary, and other writing characteristics.

Its main limitation is that it is a constructed detection benchmark without publication dates or observed engagement metrics.

## 3. Proposed Visualizations

We plan to explore the following visualization techniques:

- Type

- Visualization

- Purpose

- Comparison

- Bar charts of AI disclosure rates on Instagram and TikTok

- Compare transparency practices

- Distribution

- Trust and credibility rating distributions

- Understand public perceptions

- Change over time

- Timeline of disclosure patterns within the historical-content sample

- Explore variation across publication years

- Spatial

- European choropleth map of generative AI adoption

- Show geographic differences in broader AI adoption

- Infographic

- Key statistics combining numbers and icons

- Summarize the main findings

We may also include comparisons of human-written and AI-generated text using AIGTBench.

Each visualization will include a clear title, measurement units, data source, interpretation, and relevant limitations.

The timeline will describe the collected sample rather than claim to measure overall growth in AI-generated social media content.

## 4. Data Preparation and Technologies

We have downloaded and performed initial inspections of the selected datasets, checking their structures, variables, and suitability for visualization.

Our planned workflow is:

1.  Clean and validate the data using Python and pandas.
    
2.  Handle missing values, duplicates, and inconsistent categories.
    
3.  Calculate relevant percentages, distributions, and summary statistics.
    
4.  Export processed data as CSV or JSON.
    
5.  Develop interactive visualizations using React, supported by Recharts, D3.js, or an appropriate mapping library.
    

The website will include an introduction, connected visualizations, short interpretations, methodology notes, and references.

Because the datasets cover different populations and methodologies, we will analyze them separately and avoid unsupported causal conclusions.

## 5. Current Website and Progress

**Website:** https://marwan04.github.io/ImapactOfAIWebsite_DataDetectives/
**Repository:** https://github.com/marwan04/ImapactOfAIWebsite_DataDetectives

Our team has already created the initial website using React and Vite and configured deployment through GitHub Pages.

The initial structure includes the homepage and project information pages, with responsive layouts.

**Progress so far:**

-   Agreed on the research direction.
    
-   Identified and evaluated five candidate datasets.
    
-   Downloaded and inspected the main data sources.
    
-   Defined the research questions and initial visualization plan.
    
-   Identified methodological limitations and data-processing requirements.
    

The data visualizations are planned for the upcoming development stages.

## 6. Group Contributions and Next Steps

**Group contributions:** The topic was discussed and agreed upon collectively. Initial work has focused on dataset discovery, evaluation, and establishing the website. Detailed implementation responsibilities will be assigned among team members.

**Next steps:**

-   Finalize the primary datasets and visualization questions.
    
-   Prepare cleaned datasets and reusable processing scripts.
    
-   Implement the first comparison and distribution visualizations.
    
-   Develop the geographic map and timeline.
    
-   Integrate the visualizations into the website.
    
-   Document findings, limitations, and individual contributions for the next progress submissions.
    

Our goal is to create a coherent, evidence-based visual story about how AI-generated content is presented, disclosed, and perceived on social media, while providing broader context about the adoption of generative AI.
