import { useEffect } from "react";

export const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 8,
  border: "1.5px solid #ddd",
  fontSize: 14,
  color: "#222",
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
  transition: "border-color .2s",
};

export function Toast({ msg, type, onClose }) {
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose, msg]);

  if (!msg) return null;

  const colors = { success: "#2d6a4f", error: "#9b2226" };
  return (
    <div style={{
      position: "fixed", bottom: 24, right: 24, zIndex: 999,
      background: colors[type] || "#333", color: "#fff",
      padding: "12px 20px", borderRadius: 10, fontSize: 14,
      boxShadow: "0 4px 20px rgba(0,0,0,0.25)", maxWidth: 320,
      animation: "slideUp .25s ease",
    }}>
      {msg}
      <button onClick={onClose} style={{ marginLeft: 12, background: "none", border: "none", color: "#fff", cursor: "pointer", fontSize: 16 }}>×</button>
    </div>
  );
}

export function Modal({ title, children, onClose }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100,
    }}>
      <div style={{
        background: "#fff", borderRadius: 16, padding: "28px 32px",
        width: "90%", maxWidth: 480, boxShadow: "0 8px 40px rgba(0,0,0,0.18)",
        animation: "fadeIn .2s ease",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 18, color: "#1a1a2e", fontFamily: "'Sora', sans-serif" }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#666" }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{
        display: "block", fontSize: 12, fontWeight: 600, color: "#555",
        marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em",
      }}>
        {label}
      </label>
      {children}
    </div>
  );
}

export function Btn({ children, onClick, color = "#4361ee", small, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: color, color: "#fff", border: "none",
        cursor: disabled ? "not-allowed" : "pointer",
        padding: small ? "6px 14px" : "11px 20px",
        borderRadius: 8, fontSize: small ? 12 : 14, fontWeight: 600,
        opacity: disabled ? 0.5 : 1,
        transition: "opacity .2s, transform .1s",
        fontFamily: "inherit",
      }}
    >
      {children}
    </button>
  );
}

export function PageHeader({ title, subtitle, onAdd }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
      <div>
        <h1 style={{ margin: 0, fontSize: 22, color: "#1a1a2e", fontFamily: "'Sora', sans-serif" }}>{title}</h1>
        <p style={{ margin: "4px 0 0", fontSize: 13, color: "#888" }}>{subtitle}</p>
      </div>
      <Btn onClick={onAdd}><i className="bi bi-plus-circle"></i></Btn>
    </div>
  );
}

export function Card({ children }) {
  return (
    <div style={{
      background: "#fff", borderRadius: 12, padding: "16px 20px",
      border: "1px solid #eee", boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    }}>
      {children}
    </div>
  );
}

export function Tag({ children, color }) {
  return (
    <span style={{
      display: "inline-block", fontSize: 12, padding: "3px 10px", borderRadius: 20,
      background: color + "18", color, fontWeight: 600, border: `1px solid ${color}33`,
    }}>
      {children}
    </span>
  );
}

export function Loader() {
  return (
    <div style={{ textAlign: "center", padding: 40, color: "#aaa", fontSize: 14 }}>
      Carregando...
    </div>
  );
}

export function Empty({ msg }) {
  return (
    <div style={{ textAlign: "center", padding: 40, color: "#aaa", fontSize: 14 }}>
      {msg}
    </div>
  );
}