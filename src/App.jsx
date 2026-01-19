import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Asesoria from './pages/Asesoria';
import Estadistica from './pages/Estadistica';
import Correccion from './pages/Correccion';
import Articulo from './pages/Articulo';
import EstimatorPage from './pages/EstimatorPage';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/asesoria-tesis" element={<Asesoria />} />
          <Route path="/analisis-estadistico" element={<Estadistica />} />
          <Route path="/correccion-estilo" element={<Correccion />} />
          <Route path="/articulo-cientifico" element={<Articulo />} />
          <Route path="/cotizar" element={<EstimatorPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
