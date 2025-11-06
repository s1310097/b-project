// src/components/UserToursTimeline.tsx
import React, { useEffect, useState } from "react";
import TourCommentsToggle from "./TourCommentsToggle";

interface Tour {
  id: number;
  title: string;
  description: string;
  image_url?: string;
  points: number;
  spots_count: number;
  created_at: string;
}

const UserToursTimeline: React.FC<{ userId: number }> = ({ userId }) => {
  const [tours, setTours] = useState<Tour[]>([]);

  useEffect(() => {
    fetch(`/api/users/${userId}/tours`, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => setTours(data))
      .catch((err) => console.error("ツアー取得エラー:", err));
  }, [userId]);

  return (
    <div>
      <h2>作成したツアー</h2>
      <div className="timeline">
        {tours.length === 0 && <p>まだツアーがありません</p>}
        {tours.map((tour) => (
          <div key={tour.id} className="tour-card" style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "15px" }}>
            {tour.image_url && <img src={tour.image_url} alt={tour.title} style={{ width: "100%" }} />}
            <h3>{tour.title}</h3>
            <p>{tour.description}</p>
            <div>
              <span>ポイント: {tour.points}</span> | <span>スポット数: {tour.spots_count}</span>
            </div>
            <small>{new Date(tour.created_at).toLocaleString()}</small>

            {/* ここでコメント表示コンポーネントを埋め込む */}
            <TourCommentsToggle tourId={tour.id} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserToursTimeline;
