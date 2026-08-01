import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import Cursor from './components/Cursor';
import Noise from './components/Noise';
import SmoothScroll from './components/SmoothScroll';
import Footer from './components/Footer';
import WhatsAppModal from './components/WhatsAppModal';
import { ModalProvider } from './context/ModalContext';
import Navigation from './components/Navigation';

// Pages
import Landing from './pages/Landing';
import Portfolio from './pages/Portfolio';
import Process from './pages/Process';
import Measurement from './pages/Measurement';
import Occasions from './pages/Occasions';
import PageTransition from './components/PageTransition';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Landing /></PageTransition>} />
        <Route path="/portfolio" element={<PageTransition><Portfolio /></PageTransition>} />
        <Route path="/process" element={<PageTransition><Process /></PageTransition>} />
        <Route path="/measurement" element={<PageTransition><Measurement /></PageTransition>} />
        <Route path="/occasions" element={<PageTransition><Occasions /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ModalProvider>
      <Router>
        <SmoothScroll>
          <Noise />
          <Cursor />
          <Navigation />
          <AnimatedRoutes />
          <WhatsAppModal />
        </SmoothScroll>
      </Router>
    </ModalProvider>
  );
}
