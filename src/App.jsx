import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import Home from './pages/Home.jsx';
import Visualization01 from './pages/Visualization01.jsx';
import Visualization02 from './pages/Visualization02.jsx';
import Visualization03 from './pages/Visualization03.jsx';

function App() {
  // A query route loads correctly on GitHub Pages and retains section anchors.
  const page = new URLSearchParams(window.location.search).get('page');
  const isVis01 = page === 'visualization01' ||
    window.location.pathname.toLowerCase().endsWith('/visualization01');
  const isVis02 = page === 'visualization02' ||
    window.location.pathname.toLowerCase().endsWith('/visualization02');
  const isVis03 = page === 'visualization03' ||
    window.location.pathname.toLowerCase().endsWith('/visualization03');

  return (
    <div className="app-layout">
      <Header />
      {isVis03 ? <Visualization03 /> : isVis02 ? <Visualization02 /> : isVis01 ? <Visualization01 /> : <Home />}
      <Footer />
    </div>
  );
}

export default App;