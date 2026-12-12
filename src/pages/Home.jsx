import './Home.css';

function Home() {
  // Query-based navigation works on static GitHub Pages without a server-side route.
  const visualizationUrl = `${import.meta.env.BASE_URL}?page=visualization01`;
  const visualization02Url = `${import.meta.env.BASE_URL}?page=visualization02`;
  const visualization03Url = `${import.meta.env.BASE_URL}?page=visualization03`;
  const botActivityUrl = `${import.meta.env.BASE_URL}?page=visualization02#bots-on-social-media`;

  return (
    <main id="main-content" className="home-page">
      <section className="hero" aria-labelledby="page-title">
        <p className="hero-eyebrow">
          University of Genoa · Data Visualization
        </p>

        <h1 id="page-title">Mapping the Impact of AI</h1>

        <p className="hero-description">
          Exploring the impact of artificial intelligence
          through data and interactive visualizations.
        </p>

        <p className="hero-team">By DataDetectives</p>

        <div className="hero-actions">
          <a className="hero-cta" href={visualizationUrl}>
            Explore Visualization 01 <span aria-hidden="true">→</span>
          </a>
          <a className="hero-cta" href={visualization02Url}>
            Explore Visualization 02 <span aria-hidden="true">→</span>
          </a>
          <a className="hero-cta hero-cta-secondary" href={visualization03Url}>
            Explore World Map <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="home-section" aria-labelledby="about-title">
        <h2 id="about-title">About the project</h2>

        <p>
          Artificial intelligence is transforming how we work,
          learn, and interact with technology.
        </p>

        <p>
          This project explores the impact of AI through
          publicly available data. As the project develops,
          we create interactive visualizations that
          communicate meaningful insights and make complex
          information easier to understand.
        </p>
      </section>

      <section
        className="home-section"
        aria-labelledby="visualizations-title"
      >
        <h2 id="visualizations-title">Explore visualizations</h2>

        <p>
          Each visualization will investigate a specific
          aspect of artificial intelligence using data.
          New visualizations will be added throughout
          the course.
        </p>

        <div className="visualization-grid">
          <article className="visualization-card">
            <span className="visualization-number">01</span>
            <h3>AI, Social Media &amp; Trust</h3>
            <p>
              Explore interactive charts about AI transparency, trust,
              and automated social media activity.
            </p>
            <a className="visualization-link" href={visualizationUrl}>
              Explore Visualization 01
              <span aria-hidden="true">→</span>
            </a>
            <span className="visualization-status">
              Available
            </span>
          </article>

          <article className="visualization-card">
            <span className="visualization-number">02</span>
            <h3>The Evolution of AI Transparency</h3>
            <p>
              Follow AI disclosure and content formats over time, then explore
              how human and bot posting patterns differ and how automated web
              traffic has changed.
            </p>
            <div className="visualization-card-actions">
              <a className="visualization-link" href={visualization02Url}>
                Explore Visualization 02 <span aria-hidden="true">→</span>
              </a>
              <a className="visualization-link visualization-link-secondary" href={botActivityUrl}>
                Jump to bot charts <span aria-hidden="true">→</span>
              </a>
            </div>
            <span className="visualization-status">
              Available
            </span>
          </article>
          <article className="visualization-card">
            <span className="visualization-number">03</span>
            <h3>AI Around the World</h3>
            <p>
              Explore an interactive world choropleth showing estimated
              generative AI usage in 147 economies across four periods.
            </p>
            <a className="visualization-link" href={visualization03Url}>
              Explore Visualization 03 <span aria-hidden="true">→</span>
            </a>
            <span className="visualization-status">Available</span>
          </article>
        </div>
      </section>

      <section className="home-section" aria-labelledby="team-title">
        <h2 id="team-title">Meet the team</h2>

        <p>
          This project is developed by DataDetectives,
          a student team at the University of Genoa.
        </p>

        <ul className="team-list">
          <li>Marwan Alrifai</li>
          <li>Zarifa Karimova</li>
          <li>Vladislav Solodov</li>
        </ul>
      </section>
    </main>
  );
}

export default Home;
