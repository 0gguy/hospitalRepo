import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { useLanguageStore } from './store/languageStore';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import Onboarding from './pages/Onboarding';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AppointmentSystem from './pages/AppointmentSystem';
import RareCases from './pages/RareCases';
import ICUTracker from './pages/ICUTracker';
import BloodSystem from './pages/BloodSystem';
import PatientHistory from './pages/PatientHistory';
import Layout from './layouts/Layout';

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
}

function AppRoutes() {
  const hasSeenOnboarding = localStorage.getItem('hasSeenOnboarding') === 'true';
  
  return (
    <Routes>
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="appointments" element={<AppointmentSystem />} />
        <Route path="rare-cases" element={<RareCases />} />
        <Route path="icu-tracker" element={<ICUTracker />} />
        <Route path="blood-system" element={<BloodSystem />} />
        <Route path="patient-history" element={<PatientHistory />} />
      </Route>
      <Route
        path="*"
        element={
          hasSeenOnboarding ? <Navigate to="/" /> : <Navigate to="/onboarding" />
        }
      />
    </Routes>
  );
}

function App() {
  const { language } = useLanguageStore();
  const { i18n } = useTranslation();

  useEffect(() => {
    i18n.changeLanguage(language);
  }, [language, i18n]);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;

