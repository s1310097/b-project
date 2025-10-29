import React from "react";
import { Link, useLocation } from "react-router-dom";

interface LinkItem {
  label: string;
  to: string;
}

const links: LinkItem[] = [
  { label: "タイムライン", to: "/timeline" },
  { label: "DM", to: "/dm" },
  { label: "通知", to: "/notice" },
];

const TopMenuBar: React.FC = () => {
  const location = useLocation();

  return (
    <header style={styles.topMenu}>
      <h1 style={styles.title}>Our App</h1>
      <div style={styles.linkContainer}>
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              style={{
                ...styles.link,
                color: isActive ? "#007bff" : "#555",
                fontWeight: isActive ? "bold" : 500,
              }}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  topMenu: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "60px",
    backgroundColor: "#fff",
    borderBottom: "1px solid #ddd",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    display: "flex",
    alignItems: "center",
    padding: "0 16px",
    zIndex: 100,
    boxSizing: "border-box",
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
    margin: 0,
  },
  linkContainer: {
    display: "flex",
    gap: "16px",
    marginLeft: "auto", // タイトルとの間隔を自動で確保
  },
  link: {
    textDecoration: "none",
    transition: "color 0.2s",
  },
};

export default TopMenuBar;
