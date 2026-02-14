import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import Solutions from './components/Solutions';
import Pricing from './components/Pricing';
import Sustainability from './components/Sustainability';
import Footer from './components/Footer';
import PlatformLayout from './layouts/PlatformLayout';
import Dashboard from './pages/platform/Dashboard';
import DriverOnboarding from './pages/platform/DriverOnboarding';
import BookShipment from './pages/platform/BookShipment';
import Shipments from './pages/platform/Shipments';

// Landing Page Layout
const LandingPage = () => {
  // Client-side redirect for demo subdomain
  useEffect(() => {
    if (window.location.hostname === 'demo.boosterchile.com') {
      window.location.href = '/app';
    }
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-accent-pink selection:text-white">
      <Navbar />
      <Hero />
      <Solutions />
      <Pricing />
      <BentoGrid />
      <Sustainability />
      <Footer />
    </div>
  );
};

// Placeholder Components for Platform Routes

// Placeholder for missing pages
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-center">
    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-3xl">🚧</div>
    <h2 className="text-2xl font-bold text-rich-black mb-2">{title}</h2>
    <p className="text-gray-500 max-w-md">Esta funcionalidad estará disponible pronto en la versión completa.</p>
  </div>
);

function App() {
  return (
    <Routes>
      {/* Public Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Authenticated Platform */}
      <Route path="/app" element={<PlatformLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="quote" element={<BookShipment />} />
        <Route path="onboarding" element={<DriverOnboarding />} />
        <Route path="shipments" element={<Shipments />} />
        <Route path="fleet" element={<PlaceholderPage title="Gestión de Flota" />} />
        <Route path="documents" element={<PlaceholderPage title="Documentación" />} />
        <Route path="settings" element={<PlaceholderPage title="Configuración" />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
