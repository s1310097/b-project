import React, { useState } from 'react';
import api from '../../api';
import { useParams, useNavigate } from 'react-router-dom';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const { token } = useParams<{ token: string }>();
  const navigate = useNavigate();

  const handleReset = async () => {
    await api.post('/reset-password', { token, password, password_confirmation: password });
    alert('パスワードを更新しました');
    navigate('/login');
  };

  return (
    <div>
      <input placeholder="New Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleReset}>更新</button>
    </div>
  );
}
