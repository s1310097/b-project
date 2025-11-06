import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProfileHeader from "./Components/ProfileHeader";
import UserToursTimeline from "./Components/UserTourTimeline";
import ProfileForm from "./Components/ProfileForm";
import { Profile } from "../../types";
import { updateProfile } from "../../api"; // 先ほど作った api.ts
import TopMenuBar from "../Timeline/MenuBar/Top/bar";
import BottomMenuBar from "../Timeline/MenuBar/Bottom/bar";

const ProfilePage: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [editing, setEditing] = useState(false);
  const [showFollowers, setShowFollowers] = useState(false);
  const [showFollowings, setShowFollowings] = useState(false);

  // 🔹 プロフィール情報を取得
  useEffect(() => {
    if (!userId) return;

    fetch(`http://localhost:8000/users/${userId}/profile`, {
      credentials: "include", // Cookie認証
    })
      .then((res) => {
        if (!res.ok) throw new Error(`取得失敗: ${res.status}`);
        return res.json();
      })
      .then((data: Profile) => setProfile(data))
      .catch((err) => console.error("プロフィール取得エラー:", err));
  }, [userId]);

  if (!profile) return <p>読み込み中...</p>;

  // 🔹 プロフィール保存時の処理（axios + withCredentials を使用）
  const handleSaveProfile = async (formData: FormData) => {
    if (!userId) return;
    try {
      const res = await updateProfile(Number(userId), formData);
      setProfile(res.data); // 更新後のプロフィールで state 更新
      setEditing(false);
      alert("プロフィールを保存しました！");
    } catch (err: any) {
      console.error("プロフィール保存エラー:", err.response?.data || err);
      alert("プロフィール保存に失敗しました");
    }
  };

  return (
    <div className="profile-page"
      style={{
                minHeight: "200vh",
                paddingTop: "60px",   // 上部メニュー高さ分
                paddingBottom: "60px", // 下部メニュー高さ分
                background: "#f9fafb",
            }}
    >
      <TopMenuBar/>
      {editing ? (
        <ProfileForm
          userId={Number(userId)}
          initialData={{
            nickname: profile.nickname || "",
            bio: profile.bio || "",
            iconUrl: profile.icon_url || "",
            bannerUrl: profile.banner_url || "",
            snsLinks: profile.sns_links || [],
          }}
        />
      ) : (
        <>
          <ProfileHeader
            nickname={profile.nickname}
            icon_url={profile.icon_url}
            banner_url={profile.banner_url}
            bio={profile.bio}
            sns_links={profile.sns_links}
            followers_count={profile.followers_count}
            followings_count={profile.followings_count}
            onShowFollowers={() => setShowFollowers(true)}
            onShowFollowings={() => setShowFollowings(true)}
          />
          <button onClick={() => setEditing(true)}>プロフィール編集</button>
        </>
      )}

      {showFollowers && (
        <div className="modal">
          <button onClick={() => setShowFollowers(false)}>閉じる</button>
          <h3>フォロワー一覧</h3>
        </div>
      )}

      {showFollowings && (
        <div className="modal">
          <button onClick={() => setShowFollowings(false)}>閉じる</button>
          <h3>フォロー一覧</h3>
        </div>
      )}

      <UserToursTimeline userId={Number(userId)} />
      <BottomMenuBar/>
    </div>
  );
};

export default ProfilePage;
