import api from '../../api';
import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from "react";
import BottomMenuBar from './MenuBar/Bottom/bar';
import TopMenuBar from './MenuBar/Top/bar';
import ProfileUpdateButton from './ProfileUpdateButton';
import TourCreateButton from './TourCreateButton';
import CommentTestButton from './CommentTestButton';

interface User {
  id: number;
  name: string;
  email: string;
}

export default function TimelinePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<number | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get<User>("/api/user");
        console.log("レスポンス全体:", res);
        setStatus(res.status);
        setUser(res.data);
      } catch (err: any) {
        console.error("エラー:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) return (
    <div
      style={{
                minHeight: "200vh",
                paddingTop: "60px",   // 上部メニュー高さ分
                paddingBottom: "60px", // 下部メニュー高さ分
                background: "#f9fafb",
            }}
    >
    <TopMenuBar/>
    <p>Loading...</p>
    <BottomMenuBar/>
    </div>
  );
  if (!user) return <p>No user logged in</p>;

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
      <p>{user.name}さん　ようこそ！</p>
      <ProfileUpdateButton />
      <TourCreateButton />
      <CommentTestButton tourId={1}/>
      <button onClick={handleLogout}>ログアウト</button>
      <BottomMenuBar/>
    </div>
  );
}
