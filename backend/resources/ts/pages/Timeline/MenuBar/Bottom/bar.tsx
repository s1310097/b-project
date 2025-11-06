import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

// メニュー項目の型
interface MenuItem {
  label: string;
  icon: string;
  to: string;
}

const BottomMenuBar: React.FC = () => {
  const location = useLocation();
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);

  // ログインユーザー情報を API から取得
  useEffect(() => {
    fetch("/api/user", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        if (data.id) setCurrentUserId(data.id);
      })
      .catch((err) => console.error("ユーザー取得エラー:", err));
  }, []);

  if (currentUserId === null) return null; // ユーザー情報がまだない場合は何も表示しない

  const menuItems: MenuItem[] = [
    { label: "検索", icon: "🔍", to: "/search" },
    { label: "プロフィール", icon: "👤", to: `/profile/${currentUserId}` },
    { label: "ガチャ", icon: "🎁", to: "/gacha" },
    { label: "設定", icon: "⚙️", to: "/setting" },
    { label: "新規投稿", icon: "➕🖊️", to: "/post" },
  ];

  return (
    <nav style={styles.bottomMenu}>
      {menuItems.map((item) => {
        const isActive = location.pathname === item.to;
        return (
          <Link
            key={item.label}
            to={item.to}
            style={{
              ...styles.menuItem,
              color: isActive ? "#007bff" : "#555",
              fontWeight: isActive ? "bold" : "normal",
            }}
          >
            <span style={styles.icon}>{item.icon}</span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  bottomMenu: {
    position: "fixed",
    bottom: 0,
    left: 0,
    width: "100%",
    height: "60px",
    backgroundColor: "#fff",
    borderTop: "1px solid #ddd",
    boxShadow: "0 -2px 6px rgba(0,0,0,0.1)",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    zIndex: 100,
  },
  menuItem: {
    flex: 1,
    textAlign: "center",
    textDecoration: "none",
    fontSize: "14px",
    transition: "color 0.2s",
  },
  icon: {
    display: "block",
    fontSize: "22px",
    marginBottom: "2px",
  },
};

export default BottomMenuBar;
