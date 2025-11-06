import React from "react";
import "../CSS/ProfileHeader.css";
import { SNSLink } from "../../../types";

interface ProfileHeaderProps {
  nickname: string;
  icon_url?: string;
  banner_url?: string;
  bio?: string;
  sns_links?: SNSLink[];
  followers_count: number;
  followings_count: number;
  onShowFollowers?: () => void;
  onShowFollowings?: () => void;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  nickname,
  icon_url,
  banner_url,
  bio,
  sns_links = [],
  followers_count,
  followings_count,
  onShowFollowers,
  onShowFollowings,
}) => {
  return (
    <div className="profile-header-container">
      {banner_url && <img src={banner_url} alt="バナー" className="profile-banner" />}

      <div className="profile-header">
        {icon_url && <img src={icon_url} alt="アイコン" className="profile-icon" />}
        <h2>{nickname}</h2>
        <p>{bio}</p>
      </div>

      <div className="profile-sns-links">
        {sns_links.map((link) => (
          <a key={link.id} href={link.url} target="_blank" rel="noreferrer">
            {link.platform ? link.platform.toUpperCase() : "SNS"}
          </a>
        ))}
      </div>

      <div className="profile-follow">
        <span onClick={onShowFollowers}>フォロワー: {followers_count}</span> |{" "}
        <span onClick={onShowFollowings}>フォロー: {followings_count}</span>
      </div>
    </div>
  );
};

export default ProfileHeader;
