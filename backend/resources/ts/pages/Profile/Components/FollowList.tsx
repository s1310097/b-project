// FollowList.tsx
import React, { useEffect, useState } from "react";
import "../CSS/FollowList.css";


interface User {
  id: number;
  nickname: string;
  user_id: string;
  icon_url: string;
}

interface FollowListProps {
  userId: number;
  type: "followers" | "followings";
}

const FollowList: React.FC<FollowListProps> = ({ userId, type }) => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch(`/api/users/${userId}/${type}`)
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, [userId, type]);

  return (
    <div className="follow-list">
      {users.map((user) => (
        <div key={user.id} className="follow-item">
          <img src={user.icon_url} alt="icon" className="follow-icon" />
          <div className="follow-info">
            <span className="nickname">{user.nickname}</span>
            <span className="user-id">@{user.user_id}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FollowList;
