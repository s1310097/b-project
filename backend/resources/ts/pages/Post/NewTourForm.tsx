import React, { useState, ChangeEvent, FormEvent } from "react";
import api, { createTour } from "../../api";
import "./NewTourForm.css";

interface Tour {
  id: number;
  title: string;
  description: string;
  image_url?: string;
  points: number;
  spots_count: number;
  created_at: string;
}

interface NewTourFormProps {
  onCreated?: (newTour: Tour) => void; // 新規ツアーを親に渡す
}

const NewTourForm: React.FC<NewTourFormProps> = ({ onCreated }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [points, setPoints] = useState<number>(0);
  const [spotsCount, setSpotsCount] = useState<number>(0);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
      setImagePreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    if (image) formData.append("image", image);
    formData.append("points", points.toString());
    formData.append("spots_count", spotsCount.toString());

    try {
      const res = await createTour(formData);
      const newTour: Tour = res.data;

      if (onCreated) onCreated(newTour);

      // フォームリセット
      setTitle("");
      setDescription("");
      setImage(null);
      setImagePreview(null);
      setPoints(0);
      setSpotsCount(0);
      alert("ツアーを投稿しました！");
    } catch (err: any) {
      console.error(err.response?.data || err);
      alert("投稿エラー");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="new-tour-form">
      <h2>新規ツアー投稿</h2>
      <label>
        タイトル（必須）
        <input
          type="text"
          maxLength={100}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </label>

      <label>
        説明文
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>

      <label>
        画像
        <input type="file" accept="image/*" onChange={handleImageChange} />
      </label>
      {imagePreview && (
        <img src={imagePreview} alt="プレビュー" className="preview-image" />
      )}

      <label>
        ポイント
        <input
          type="number"
          value={points}
          onChange={(e) => setPoints(Number(e.target.value))}
          min={0}
        />
      </label>

      <label>
        スポット数
        <input
          type="number"
          value={spotsCount}
          onChange={(e) => setSpotsCount(Number(e.target.value))}
          min={0}
        />
      </label>

      <button type="submit">投稿する</button>
    </form>
  );
};

export default NewTourForm;
