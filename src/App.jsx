import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import Home from './pages/Home.jsx';
import Visualization01 from './pages/Visualization01.jsx';

function App() {
  const isVis01 = window.location.pathname
    .toLowerCase()
    .includes('visualization01');

  return (
    <div className="app-layout">
      <Header />
      {isVis01 ? <Visualization01 /> : <Home />}
      <Footer />
    </div>
  );
}

export default App;