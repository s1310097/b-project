// src/components/TourComments.tsx
import React, { useEffect, useState } from "react";
import api from "../api";
import { Tour, Comment } from "../types";

interface TourCommentsProps {
  tourId: number;
}

const TourComments: React.FC<TourCommentsProps> = ({ tourId }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);

  // コメント取得
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const res = await api.get<Comment[]>(`/tours/${tourId}/comments`);
        setComments(res.data);
      } catch (err) {
        console.error("コメント取得失敗", err);
      } finally {
        setLoading(false);
      }
    };
    fetchComments();
  }, [tourId]);

  // コメント投稿
  const handlePostComment = async () => {
    if (!newComment.trim()) return;

    try {
      const res = await api.post<Comment>(`/tours/${tourId}/comments`, {
        content: newComment,
      });
      setComments((prev) => [...prev, res.data]);
      setNewComment("");
    } catch (err) {
      console.error("コメント投稿失敗", err);
      alert("コメント投稿失敗");
    }
  };

  if (loading) return <p>読み込み中...</p>;

  return (
    <div>
      <h3>コメント</h3>
      {comments.length === 0 && <p>まだコメントはありません</p>}
      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            <strong>{c.user.name}:</strong> {c.content}{" "}
            {c.image_url && <img src={c.image_url} alt="comment" width={100} />}
          </li>
        ))}
      </ul>
      <div>
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="コメントを入力"
        />
        <button onClick={handlePostComment}>投稿</button>
      </div>
    </div>
  );
};

export default TourComments;
