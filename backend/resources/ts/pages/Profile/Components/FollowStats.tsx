// FollowStats.tsx
import React, { useEffect, useState } from "react";
import "../CSS/FollowStats.css";

interface FollowStatsProps {
  userId: number;
  onClickFollowers: () => void;
  onClickFollowing: () => void;
}

const FollowStats: React.FC<FollowStatsProps> = ({
  userId,
  onClickFollowers,
  onClickFollowing,
}) => {
  const [followerCount, setFollowerCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);

  useEffect(() => {
    fetch(`/api/users/${userId}/follow-stats`)
      .then((res) => res.json())
      .then((data) => {
        setFollowerCount(data.follower_count);
        setFollowingCount(data.following_count);
      });
  }, [userId]);

  return (
    <div className="follow-stats">
      <span className="followers" onClick={onClickFollowers}>
        フォロワー: {followerCount}
      </span>
      <span className="following" onClick={onClickFollowing}>
        フォロー: {followingCount}
      </span>
    </div>
  );
};

export default FollowStats;
