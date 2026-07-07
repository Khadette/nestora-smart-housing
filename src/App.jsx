import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import TenantDashboard from './pages/TenantDashboard';
import LandlordDashboard from './pages/LandlordDashboard';
import AdminDashboard from './pages/AdminDashboard';
import PropertyDetails from './pages/PropertyDetails';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          {/* Navbar (with the 🌐 language switcher) renders once here,
              so it is visible and identical on every route. */}
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tenant" element={<TenantDashboard />} />
            <Route path="/landlord" element={<LandlordDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/property/:id" element={<PropertyDetails />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}
