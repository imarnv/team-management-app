import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "6rem 0" }}>
      <div style={{ 
        display: "inline-block", 
        padding: "6px 16px", 
        borderRadius: "100px", 
        background: "rgba(99, 102, 241, 0.1)", 
        color: "var(--primary)",
        fontSize: "0.85rem",
        fontWeight: "600",
        marginBottom: "2rem",
        border: "1px solid rgba(99, 102, 241, 0.2)"
      }}>
        ✨ Version 2.0 Now Live
      </div>

      <h1 style={{ marginBottom: "1.5rem" }}>
        Orchestrate Your <br />
        <span style={{ 
          background: "linear-gradient(to right, #818cf8, #10b981)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent"
        }}>Global Talent</span> Force
      </h1>
      
      <p style={{ color: "var(--text-dim)", fontSize: "1.25rem", maxWidth: "700px", margin: "0 auto 4rem", fontWeight: "400" }}>
        The elite platform for managing high-performance teams. 
        Insightful, secure, and designed for the modern decentralized workforce.
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem" }}>
        <Link to="/add">
          <button style={{ padding: "1rem 2.5rem", fontSize: "1.05rem" }}>
            Get Started Free
          </button>
        </Link>
        <Link to="/members">
          <button className="secondary" style={{ padding: "1rem 2.5rem", fontSize: "1.05rem" }}>
            Explore Network
          </button>
        </Link>
      </div>

      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
        gap: "2.5rem", 
        marginTop: "8rem",
        textAlign: "left"
      }}>
        <div className="elite-card">
          <div style={{ 
            width: "48px", height: "48px", borderRadius: "12px", 
            background: "rgba(99, 102, 241, 0.1)", display: "flex", 
            alignItems: "center", justifyContent: "center", marginBottom: "1.5rem",
            fontSize: "1.5rem"
          }}>⚡</div>
          <h3 style={{ marginBottom: "1rem" }}>Instant Onboarding</h3>
          <p style={{ color: "var(--text-dim)" }}>Effortlessly integrate new talent into your ecosystem with zero friction and automated workflows.</p>
        </div>

        <div className="elite-card">
          <div style={{ 
            width: "48px", height: "48px", borderRadius: "12px", 
            background: "rgba(16, 185, 129, 0.1)", display: "flex", 
            alignItems: "center", justifyContent: "center", marginBottom: "1.5rem",
            fontSize: "1.5rem"
          }}>🛡️</div>
          <h3 style={{ marginBottom: "1rem" }}>Elite Security</h3>
          <p style={{ color: "var(--text-dim)" }}>Bank-grade encryption and privacy controls ensure your team data remains strictly confidential and secure.</p>
        </div>

        <div className="elite-card">
          <div style={{ 
            width: "48px", height: "48px", borderRadius: "12px", 
            background: "rgba(245, 158, 11, 0.1)", display: "flex", 
            alignItems: "center", justifyContent: "center", marginBottom: "1.5rem",
            fontSize: "1.5rem"
          }}>📊</div>
          <h3 style={{ marginBottom: "1rem" }}>Real-time Intelligence</h3>
          <p style={{ color: "var(--text-dim)" }}>Gain deep insights into role distribution and team seniority with our advanced analytics suite.</p>
        </div>
      </div>
    </div>
  );
}
