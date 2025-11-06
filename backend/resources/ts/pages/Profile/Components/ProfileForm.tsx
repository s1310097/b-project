import React, { useState, ChangeEvent, useEffect } from "react";
import ProfileSNSLinks from "./ProfileSNSLinks";
import "../CSS/ProfileForm.css";
import { SNSLink } from "../../../types";
import { updateProfile } from "../../../api";

interface ProfileFormProps {
  userId: number; // 現在ログイン中のユーザーID
  initialData?: {
    nickname: string;
    bio: string;
    iconUrl: string;
    bannerUrl: string;
    snsLinks: SNSLink[];
  };
}

const ProfileForm: React.FC<ProfileFormProps> = ({ userId, initialData }) => {
  const [nickname, setNickname] = useState(initialData?.nickname || "");
  const [bio, setBio] = useState(initialData?.bio || "");
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [iconPreview, setIconPreview] = useState(initialData?.iconUrl || "");
  const [bannerPreview, setBannerPreview] = useState(initialData?.bannerUrl || "");
  const [snsLinks, setSnsLinks] = useState<SNSLink[]>(initialData?.snsLinks || []);

  const handleIconChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setIconFile(file);
      setIconPreview(URL.createObjectURL(file));
    }
  };

  const handleBannerChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setBannerFile(file);
      setBannerPreview(URL.createObjectURL(file));
    }
  };

  const handleSaveClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nickname", nickname);
    formData.append("bio", bio);
    if (iconFile) formData.append("icon", iconFile);
    if (bannerFile) formData.append("banner", bannerFile);
    formData.append("snsLinks", JSON.stringify(snsLinks));

    try {
      const res = await updateProfile(userId, formData);
      console.log("プロフィール更新成功:", res.data);
      alert("プロフィールを更新しました！");
    } catch (err: any) {
      console.error(err.response?.data || err);
      alert("プロフィール更新に失敗しました");
    }
  };

  return (
    <div className="profile-form">
      <div className="image-upload">
        <label>
          アイコン
          <input type="file" accept="image/*" onChange={handleIconChange} />
        </label>
        {iconPreview && <img src={iconPreview} alt="Icon Preview" className="icon-preview" />}
      </div>

      <div className="image-upload">
        <label>
          バナー
          <input type="file" accept="image/*" onChange={handleBannerChange} />
        </label>
        {bannerPreview && <img src={bannerPreview} alt="Banner Preview" className="banner-preview" />}
      </div>

      <div className="form-fields">
        <input
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          maxLength={20}
          placeholder="ニックネーム"
        />
        <textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          maxLength={200}
          placeholder="自己紹介文"
        />
      </div>

      <ProfileSNSLinks initialLinks={snsLinks} onSave={setSnsLinks} />

      <button onClick={handleSaveClick}>{initialData ? "保存" : "作成"}</button>
    </div>
  );
};

export default ProfileForm;
