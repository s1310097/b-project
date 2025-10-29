import React from "react";
import { Link, useLocation } from "react-router-dom";

interface MenuItem {
  label: string;
  icon: string;
  to: string;
}

const menuItems: MenuItem[] = [
  { label: "検索", icon: "🔍", to: "/search" },
  { label: "プロフィール", icon: "👤", to: "/profile" },
  { label: "ガチャ", icon: "🎁", to: "/gacha" },
  { label: "設定", icon: "⚙️", to: "/setting" },
  { label: "新規投稿", icon: "➕🖊️", to: "/post" },
];

const BottomMenuBar: React.FC = () => {
  const location = useLocation();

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
    flex: 1, // 均等割り付け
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
