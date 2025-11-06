import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await api.get('/sanctum/csrf-cookie');
      await api.post('/api/login', { email, password });
      localStorage.setItem('auth', 'true');
      navigate('/timeline');
    } catch (e: any) {
      alert(e.response?.data?.message || 'ログイン失敗');
    }
  };

  return (
    <div>
      <h1>ログイン</h1>
      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>ログイン</button>

      <div style={{ marginTop: '10px' }}>
        <Link to="/register">新規登録はこちら</Link>
        <br />
        <Link to="/forgot-password">パスワードを忘れた場合</Link>
      </div>
    </div>
  );
}
