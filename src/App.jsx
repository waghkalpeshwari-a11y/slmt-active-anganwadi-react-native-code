import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AuthProvider } from './context/AuthContext';
import UserLayout from './user/layouts/UserLayout';
import HomePage from './user/pages/Home/HomePage';
import LoginPage from './user/pages/Auth/LoginPage';
import RegisterPage from './user/pages/Auth/RegisterPage';
import AdminLoginPage from './admin/pages/Login/AdminLoginPage';
import AdminDashboardPage from './admin/pages/Dashboard/AdminDashboardPage';

function LanguageSyncWrapper() {
  const { lang } = useParams();
  const { i18n } = useTranslation();

  useEffect(() => {
    if (lang && ['mr', 'en', 'hi'].includes(lang)) {
      if (i18n.language !== lang) {
        i18n.changeLanguage(lang);
      }
      document.documentElement.lang = lang;
    }
  }, [lang, i18n]);

  return <UserLayout />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Admin CMS Portal Routes (No public UI buttons; accessible strictly via direct URL) */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />

          {/* Default language redirect for public users */}
          <Route path="/" element={<Navigate to="/mr" replace />} />

          {/* Trilingual user website routes */}
          <Route path="/:lang" element={<LanguageSyncWrapper />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="jobs" element={<HomePage />} />
            <Route path="videos" element={<HomePage />} />
          </Route>

          {/* Fallback to Marathi home */}
          <Route path="*" element={<Navigate to="/mr" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
