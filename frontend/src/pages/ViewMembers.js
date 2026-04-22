import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const MOCK_MEMBERS = [
  { _id: '1', name: 'Alex Rivera', role: 'Full Stack Engineer', status: 'Active', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
  { _id: '2', name: 'Sarah Chen', role: 'UX Designer', status: 'On Leave', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200' },
  { _id: '3', name: 'Marcus Knight', role: 'Product Manager', status: 'Active', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' },
  { _id: '4', name: 'Elena Rodriguez', role: 'DevOps Lead', status: 'Idle', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200' },
  { _id: '5', name: 'James Wilson', role: 'Security Ops', status: 'Active', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200' },
  { _id: '6', name: 'Mia Tanaka', role: 'AI Researcher', status: 'Active', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=200' },
];

export default function ViewMembers() {
  const [members, setMembers] = useState([]);
  const [isUsingMock, setIsUsingMock] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:5000/members")
      .then(res => {
        if (res.data.length > 0) setMembers(res.data);
        else throw new Error("No data");
      })
      .catch(() => {
        setMembers(MOCK_MEMBERS);
        setIsUsingMock(true);
      });
  }, []);

  return (
    <div className="reveal">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem" }}>
        <div>
          <h2 style={{ marginBottom: "0.5rem" }}>Global Directory</h2>
          <p style={{ color: "var(--text-dim)", fontSize: "1.1rem" }}>Connecting the world's most talented engineers and designers.</p>
        </div>
        {isUsingMock && (
          <div style={{ 
            fontSize: "0.75rem", 
            background: "rgba(99, 102, 241, 0.15)", 
            padding: "6px 14px", 
            borderRadius: "100px", 
            color: "var(--primary)",
            fontWeight: "600",
            border: "1px solid rgba(99, 102, 241, 0.2)"
          }}>
            ⚡ Sandbox Preview
          </div>
        )}
      </div>

      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", 
        gap: "2.5rem" 
      }}>
        {members.map(m => (
          <div key={m._id} className="elite-card">
            <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "2rem" }}>
              <div style={{ position: "relative" }}>
                <img 
                  src={m.image?.startsWith('http') ? m.image : `http://localhost:5000/uploads/${m.image}`} 
                  alt={m.name}
                  style={{ width: "80px", height: "80px", borderRadius: "20px", objectFit: "cover", border: "2px solid var(--border-subtle)" }}
                />
                <div style={{ 
                  position: "absolute", bottom: "-4px", right: "-4px",
                  width: "16px", height: "16px", borderRadius: "50%",
                  background: m.status === 'Active' ? 'var(--accent)' : m.status === 'On Leave' ? '#f59e0b' : '#6b7280',
                  border: "3px solid var(--bg-color)"
                }}></div>
              </div>
              <div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "0.25rem" }}>{m.name}</h3>
                <p style={{ color: "var(--text-dim)", fontSize: "0.9rem" }}>{m.role}</p>
              </div>
            </div>
            
            <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
              <Link to={`/member/${m._id}`} style={{ flexGrow: 1, textDecoration: "none" }}>
                <button className="secondary" style={{ width: "100%", borderRadius: "16px" }}>
                  View Profile
                </button>
              </Link>
              <button className="secondary" style={{ width: "50px", height: "50px", padding: "0", borderRadius: "16px" }}>
                ✉️
              </button>
            </div>
          </div>
        ))}
      </div>

      {members.length === 0 && (
        <div style={{ textAlign: "center", padding: "10rem 0" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>🔭</div>
          <h2 style={{ fontSize: "1.5rem", color: "var(--text-dim)" }}>No specialists found.</h2>
          <p style={{ color: "var(--text-dark)" }}>Try adjusting your search criteria or add new talent.</p>
        </div>
      )}
    </div>
  );
}
