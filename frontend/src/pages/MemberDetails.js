import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const MOCK_MEMBER = {
  _id: '1',
  name: 'Alex Rivera',
  role: 'Full Stack Engineer',
  email: 'alex@teampulse.ai',
  status: 'Active',
  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400'
};

export default function MemberDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:5000/members/${id}`)
      .then(res => setMember(res.data))
      .catch(() => setMember(MOCK_MEMBER));
  }, [id]);

  return (
    <div className="reveal" style={{ maxWidth: "1000px", margin: "2rem auto" }}>
      <button 
        className="secondary" 
        onClick={() => navigate("/members")}
        style={{ marginBottom: "2.5rem", borderRadius: "12px" }}
      >
        ← Back to Directory
      </button>

      <div className="elite-card" style={{ display: "flex", gap: "4rem", alignItems: "center", padding: "5rem" }}>
        <div style={{ width: "320px", height: "320px", flexShrink: 0, position: "relative" }}>
          <img 
            src={member.image?.startsWith('http') ? member.image : `http://localhost:5000/uploads/${member.image}`} 
            alt={member.name}
            style={{ width: "100%", height: "100%", borderRadius: "32px", objectFit: "cover", boxShadow: "0 40px 80px rgba(0,0,0,0.6)" }}
          />
          <div style={{ 
            position: "absolute", top: "1rem", right: "1rem",
            background: "var(--accent)", color: "white", padding: "4px 12px",
            borderRadius: "100px", fontSize: "0.75rem", fontWeight: "700"
          }}>
            VERIFIED
          </div>
        </div>

        <div style={{ flexGrow: 1 }}>
          <div style={{ 
            display: "inline-block", 
            padding: "4px 12px", 
            borderRadius: "8px", 
            background: "rgba(99, 102, 241, 0.1)", 
            color: "var(--primary)",
            fontSize: "0.8rem",
            fontWeight: "700",
            textTransform: "uppercase",
            marginBottom: "1rem",
            letterSpacing: "0.1em"
          }}>
            Expert Talent Profile
          </div>
          
          <h1 style={{ fontSize: "4rem", lineHeight: "1", marginBottom: "0.5rem" }}>{member.name}</h1>
          <p style={{ fontSize: "1.5rem", color: "var(--text-main)", marginBottom: "2rem", opacity: "0.8" }}>{member.role}</p>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", borderTop: "1px solid var(--border-subtle)", paddingTop: "2rem" }}>
            <div>
              <label style={{ color: "var(--text-dark)", fontSize: "0.8rem", display: "block", marginBottom: "0.25rem" }}>Contact Intelligence</label>
              <span style={{ fontSize: "1.1rem", color: "var(--text-dim)" }}>{member.email}</span>
            </div>
            <div>
              <label style={{ color: "var(--text-dark)", fontSize: "0.8rem", display: "block", marginBottom: "0.25rem" }}>Availability</label>
              <span style={{ color: "var(--accent)", fontSize: "1.1rem", fontWeight: "500" }}>Available for Projects</span>
            </div>
          </div>

          <div style={{ marginTop: "3rem", display: "flex", gap: "1rem" }}>
            <button style={{ flexGrow: 1, padding: "1.25rem", borderRadius: "18px" }}>
              Request Collaboration
            </button>
            <button className="secondary" style={{ padding: "1.25rem", borderRadius: "18px" }}>
              Download Resume
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
