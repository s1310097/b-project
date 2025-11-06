// ProfileSNSLinks.tsx
import React, { useState } from "react";
import "../CSS/ProfileSNSLinks.css";


interface SNSLink {
  id: number;
  url: string;
}

interface ProfileSNSLinksProps {
  initialLinks?: SNSLink[];
  onSave: (links: SNSLink[]) => void;
}

const ProfileSNSLinks: React.FC<ProfileSNSLinksProps> = ({
  initialLinks = [],
  onSave,
}) => {
  const [links, setLinks] = useState<SNSLink[]>(initialLinks);
  const [newUrl, setNewUrl] = useState("");

  // URLからアイコンを判定
  const getIcon = (url: string) => {
    if (url.includes("twitter.com")) return "🐦"; // 仮で絵文字
    if (url.includes("instagram.com")) return "📸";
    if (url.includes("facebook.com")) return "📘";
    return "🔗"; // 汎用リンク
  };

  const addLink = () => {
    if (!newUrl) return;
    setLinks([...links, { id: Date.now(), url: newUrl }]);
    setNewUrl("");
  };

  const removeLink = (id: number) => {
    setLinks(links.filter((link) => link.id !== id));
  };

  return (
    <div className="sns-links">
      <div className="existing-links">
        {links.map((link) => (
          <span key={link.id} className="sns-link">
            {getIcon(link.url)}{" "}
            <button onClick={() => removeLink(link.id)}>×</button>
          </span>
        ))}
      </div>
      <div className="add-link">
        <input
          type="text"
          value={newUrl}
          onChange={(e) => setNewUrl(e.target.value)}
          placeholder="SNSのURLを入力"
        />
        <button onClick={addLink}>追加</button>
      </div>
      <button onClick={() => onSave(links)}>保存</button>
    </div>
  );
};

export default ProfileSNSLinks;
