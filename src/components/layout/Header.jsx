import './Header.css';

function Header() {
  const visualizationUrl = `${import.meta.env.BASE_URL}?page=visualization01`;
  const visualization02Url = `${import.meta.env.BASE_URL}?page=visualization02`;
  const visualization03Url = `${import.meta.env.BASE_URL}?page=visualization03`;
  const visualization03Url = `${import.meta.env.BASE_URL}?page=visualization03`;
  const currentPage = new URLSearchParams(window.location.search).get('page');
  const isVisualization = currentPage === 'visualization01' || currentPage === 'visualization02' || currentPage === 'visualization03';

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
                aria-current={currentPage === 'visualization01' ? 'page' : undefined}
              >
                Visualizations
              </a>
            </li>
            <li>
              <a href={visualization02Url} aria-current={currentPage === 'visualization02' ? 'page' : undefined}>
                Evolution
              </a>
            </li>
            <li><a href={visualization03Url} aria-current={currentPage === 'visualization03' ? 'page' : undefined}>World Map</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
