import { useState } from "react";

export default function App() {
  const [msg, setMsg] = useState("🏠 This is Home Page");

  return (
    <div style={{ fontFamily: "Segoe UI", textAlign: "center", background: "#f0f4ff", minHeight: "100vh", margin: 0 }}>
      <header style={{ background: "#1a1a2e", color: "white", padding: "20px", fontSize: "2rem" }}>
        My Website
      </header>

      <nav style={{ background: "#16213e", padding: "12px", display: "flex", justifyContent: "center", gap: "20px" }}>
        {[["🏠", "Home"], ["📄", "Page"], ["📧", "Contact"]].map(([icon, name]) => (
          <button key={name} onClick={() => setMsg(`${icon} This is ${name} Page`)}
            style={{ background: "none", border: "none", color: "#aab4d4", cursor: "pointer", fontSize: "1rem", padding: "8px 16px", borderRadius: "8px" }}
            onMouseOver={e => e.target.style.background = "#e94560"}
            onMouseOut={e => e.target.style.background = "none"}>
            {icon} {name}
          </button>
        ))}
      </nav>

      <div style={{ margin: "60px auto", background: "white", maxWidth: "400px", padding: "40px", borderRadius: "16px", boxShadow: "0 8px 20px rgba(0,0,0,0.1)", fontSize: "1.4rem", color: "#1a1a2e" }}>
        {msg}
      </div>
    </div>
  );
}
