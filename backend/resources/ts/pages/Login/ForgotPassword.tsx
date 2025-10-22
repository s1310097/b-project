import React, { useState } from 'react';
import api from '../../api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');

  const handleForgot = async () => {
    await api.post('/forgot-password', { email });
    alert('パスワードリセット用のメールを送信しました');
  };

  return (
    <div>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <button onClick={handleForgot}>送信</button>
    </div>
  );
}
