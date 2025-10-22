import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import TitlePage from './pages/TitlePage';
import LoginPage from './pages/Login/Login';
import RegisterPage from './pages/Login/Register';
import ForgotPassword from './pages/Login/ForgotPassword';
import ResetPasswordPage from './pages/Login/ResetPassword';
import TimelinePage from './pages/Timeline/Timeline';

function ProtectedRoute({ children }: { children: any }) {
  const isLoggedIn = !!localStorage.getItem('auth'); // 仮の認証判定
  return isLoggedIn ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TitlePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
        <Route path="/timeline" element={<ProtectedRoute><TimelinePage /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById('app') as HTMLElement).render(
  <React.StrictMode><App /></React.StrictMode>
);
