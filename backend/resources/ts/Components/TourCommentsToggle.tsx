// src/components/TourCommentsToggle.tsx
import React, { useEffect, useState } from "react";
import api from "../api";
import { Comment } from "../types";

interface TourCommentsToggleProps {
  tourId: number;
}

const TourCommentsToggle: React.FC<TourCommentsToggleProps> = ({ tourId }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchComments = async () => {
    setLoading(true);
    try {
      const res = await api.get<Comment[]>(`/tours/${tourId}/comments`);
      setComments(res.data);
    } catch (err) {
      console.error("コメント取得失敗", err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = () => {
    if (!visible) {
      fetchComments();
    }
    setVisible(!visible);
  };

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

  return (
    <div>
      <button onClick={handleToggle}>
        {visible ? "コメントを隠す" : "コメントを表示"}
      </button>

      {visible && (
        <div style={{ marginTop: "10px" }}>
          {loading ? (
            <p>読み込み中...</p>
          ) : comments.length === 0 ? (
            <p>まだコメントはありません</p>
          ) : (
            <ul>
              {comments.map((c) => (
                <li key={c.id}>
                  <strong>{c.user.name}:</strong> {c.content}{" "}
                  {c.image_url && <img src={c.image_url} alt="comment" width={100} />}
                </li>
              ))}
            </ul>
          )}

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
      )}
    </div>
  );
};

export default TourCommentsToggle;
