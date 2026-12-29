import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Toast from './components/Toast';
import EnquiryDrawer from './components/EnquiryDrawer';
import ScrollProgress from './components/ScrollProgress';

import Home from './pages/Home';
import About from './pages/About';
import MedicineStock from './pages/MedicineStock';
import PharmacyInformation from './pages/PharmacyInformation';
import Contact from './pages/Contact';

import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/Dashboard';
import PharmacyProfile from './admin/PharmacyProfile';
import LicenceManagement from './admin/LicenceManagement';
import PharmacistManagement from './admin/PharmacistManagement';
import MedicineManagement from './admin/MedicineManagement';
import StockUpload from './admin/StockUpload';
import PriceList from './admin/PriceList';
import ChatbotSettings from './admin/ChatbotSettings';
import QRCode from './admin/QRCode';
import WeeklyHistory from './admin/WeeklyHistory';
import Compliance from './admin/Compliance';
import Settings from './admin/Settings';

function PublicLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollProgress />
      <Navbar />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <Footer />
      <Chatbot />
      <EnquiryDrawer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Toast />
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/medicine-stock" element={<MedicineStock />} />
            <Route path="/pharmacy-information" element={<PharmacyInformation />} />
            <Route path="/contact" element={<Contact />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<PharmacyProfile />} />
            <Route path="licence" element={<LicenceManagement />} />
            <Route path="pharmacist" element={<PharmacistManagement />} />
            <Route path="medicines" element={<MedicineManagement />} />
            <Route path="upload" element={<StockUpload />} />
            <Route path="price-list" element={<PriceList />} />
            <Route path="chatbot" element={<ChatbotSettings />} />
            <Route path="qr-code" element={<QRCode />} />
            <Route path="history" element={<WeeklyHistory />} />
            <Route path="compliance" element={<Compliance />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
