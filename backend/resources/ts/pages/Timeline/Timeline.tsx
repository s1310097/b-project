import React from 'react';
import api from '../../api';
import { useNavigate } from 'react-router-dom';
import BottomMenuBar from './MenuBar/Bottom/bar';
import TopMenuBar from './MenuBar/Top/bar';

export default function TimelinePage() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await api.post('/logout');
    localStorage.removeItem('auth');
    navigate('/login');
  };

  return (
    <div
      style={{
        minHeight: "200vh",
        paddingTop: "60px",   // 上部メニュー高さ分
        paddingBottom: "60px", // 下部メニュー高さ分
        background: "#f9fafb",
      }}
    >
      <TopMenuBar/>
      <h1>タイムラインページ</h1>
      <button onClick={handleLogout}>ログアウト</button>
      <BottomMenuBar/>
    </div>
  );
}
