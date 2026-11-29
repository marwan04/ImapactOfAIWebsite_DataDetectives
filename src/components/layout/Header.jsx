import './Header.css';

function Header() {
  const visualizationUrl = `${import.meta.env.BASE_URL}?page=visualization01`;
  const isVisualization = new URLSearchParams(window.location.search)
    .get('page') === 'visualization01';

  return (
    <header className="site-header">
      <div className="header-container">
        <a className="site-brand" href={import.meta.env.BASE_URL}>
          DataDetectives
        </a>

        <nav aria-label="Main navigation">
          <ul className="nav-links">
            <li>
              <a
                href={import.meta.env.BASE_URL}
                aria-current={!isVisualization ? 'page' : undefined}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href={visualizationUrl}
                aria-current={isVisualization ? 'page' : undefined}
              >
                Visualizations
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
