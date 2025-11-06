import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import TitlePage from './pages/TitlePage';
import LoginPage from './pages/Login/Login';
import RegisterPage from './pages/Login/Register';
import ForgotPassword from './pages/Login/ForgotPassword';
import ResetPasswordPage from './pages/Login/ResetPassword';
import TimelinePage from './pages/Timeline/Timeline';
import GachaponPage from './pages/Gachapon/GachaponPage';
import PostPage from './pages/Post/Post';
import ProfilePage from './pages/Profile/Profile';
import SearchPage from './pages/Search/SearchPage';
import SettingPage from './pages/Setting/Setting';
import NoticePage from './pages/Notice/Notice';
import DMPage from './pages/DM/dm';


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
        <Route path="/gacha" element={<ProtectedRoute><GachaponPage /></ProtectedRoute>} />
        <Route path="/post" element={<ProtectedRoute><PostPage /></ProtectedRoute>} />
        <Route path="/profile/:userId" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="/search" element={<ProtectedRoute><SearchPage /></ProtectedRoute>} />
        <Route path="/setting" element={<ProtectedRoute><SettingPage /></ProtectedRoute>} />
        <Route path="/notice" element={<ProtectedRoute><NoticePage /></ProtectedRoute>} />
        <Route path="/dm" element={<ProtectedRoute><DMPage /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById('app') as HTMLElement).render(
  <React.StrictMode><App /></React.StrictMode>
);
