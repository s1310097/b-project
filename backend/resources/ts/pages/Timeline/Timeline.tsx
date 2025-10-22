import React from 'react';
import api from '../../api';
import { useNavigate } from 'react-router-dom';

export default function TimelinePage() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await api.post('/logout');
    localStorage.removeItem('auth');
    navigate('/login');
  };

  return (
    <div>
      <h1>タイムラインページ</h1>
      <button onClick={handleLogout}>ログアウト</button>
    </div>
  );
}
