// src/App.js (atualizado)
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AnimatedPage from './components/layout/AnimatedPage';

// Páginas
import Home from './components/pages/Home';
import Personagens from './components/pages/Personagens';
import Mundos from './components/pages/Mundos';
import Keyblades from './components/pages/Keyblades';
import Inscrever from './components/pages/Inscrever';

// Componente wrapper para capturar a rota
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <AnimatedPage><Home /></AnimatedPage>
        } />
        <Route path="/personagens" element={
          <AnimatedPage><Personagens /></AnimatedPage>
        } />
        <Route path="/mundos" element={
          <AnimatedPage><Mundos /></AnimatedPage>
        } />
        <Route path="/keyblades" element={
          <AnimatedPage><Keyblades /></AnimatedPage>
        } />
        <Route path="/inscrever" element={
          <AnimatedPage><Inscrever /></AnimatedPage>
        } />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;