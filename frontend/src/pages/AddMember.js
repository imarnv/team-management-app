import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddMember() {
  const [form, setForm] = useState({ name: '', role: '', email: '' });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append("name", form.name);
    data.append("role", form.role);
    data.append("email", form.email);
    data.append("image", file);

    try {
      await axios.post("http://localhost:5000/members", data);
      alert("Talent Successfully Integrated!");
      navigate("/members");
    } catch (err) {
      console.error(err);
      alert("Live Connection Error: Backend node is currently offline. Form states and UI validation are ready for integration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reveal" style={{ maxWidth: "600px", margin: "2rem auto" }}>
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h2 style={{ marginBottom: "0.5rem" }}>Onboard New Specialist</h2>
        <p style={{ color: "var(--text-dim)" }}>Expand your team's collective intelligence</p>
      </div>

      <div className="elite-card">
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "2rem" }}>
            <label style={{ display: "block", marginBottom: "0.75rem", fontSize: "0.9rem", color: "var(--text-dim)", fontWeight: "500" }}>Identity</label>
            <input 
              placeholder="Full legal name" 
              required
              onChange={e => setForm({...form, name:e.target.value})}
            />
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <label style={{ display: "block", marginBottom: "0.75rem", fontSize: "0.9rem", color: "var(--text-dim)", fontWeight: "500" }}>Expertise Domain</label>
            <input 
              placeholder="e.g. Lead Software Engineer" 
              required
              onChange={e => setForm({...form, role:e.target.value})}
            />
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <label style={{ display: "block", marginBottom: "0.75rem", fontSize: "0.9rem", color: "var(--text-dim)", fontWeight: "500" }}>Secure Email</label>
            <input 
              type="email"
              placeholder="work@teampulse.ai" 
              required
              onChange={e => setForm({...form, email:e.target.value})}
            />
          </div>

          <div style={{ marginBottom: "3rem" }}>
            <label style={{ display: "block", marginBottom: "0.75rem", fontSize: "0.9rem", color: "var(--text-dim)", fontWeight: "500" }}>Professional Profile Picture</label>
            <div style={{ 
              border: "1px dashed var(--border-subtle)", 
              borderRadius: "20px", 
              padding: "2.5rem", 
              textAlign: "center",
              background: "rgba(0,0,0,0.2)",
              transition: "var(--transition)",
              cursor: "pointer"
            }} onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary)'}
               onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}>
              <input 
                type="file" 
                style={{ marginBottom: "0", opacity: "0.7" }}
                onChange={e => setFile(e.target.files[0])}
              />
              <p style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--text-dark)" }}>
                SVG, PNG, JPG (max. 800x400px)
              </p>
            </div>
          </div>

          <button type="submit" style={{ width: "100%", padding: "1.25rem", borderRadius: "20px", fontSize: "1.1rem" }} disabled={loading}>
            {loading ? "Syncing..." : "Finalize Onboarding"}
          </button>
        </form>
      </div>
      
      <p style={{ textAlign: "center", marginTop: "2rem", color: "var(--text-dark)", fontSize: "0.85rem" }}>
        By onboarding, you agree to our Terms of Professional Intelligence.
      </p>
    </div>
  );
}
