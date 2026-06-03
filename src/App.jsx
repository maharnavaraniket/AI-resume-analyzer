import { useState } from "react";

const SAMPLE_RESUME = `John Doe | john@email.com | LinkedIn: linkedin.com/in/johndoe

SUMMARY
Software engineer with 3 years of experience in web development using React and Node.js.

SKILLS
JavaScript, React, Node.js, HTML/CSS, Git, REST APIs, SQL, MongoDB

EXPERIENCE
Frontend Developer — TechCorp (2022–2025)
- Built React dashboards used by 10,000+ users
- Integrated REST APIs for real-time data display
- Managed SQL databases and wrote stored procedures

EDUCATION
B.Tech in Computer Science — Mumbai University (2022)`;

const SAMPLE_JD = `We are hiring a Full Stack Engineer with:

Required Skills:
- 3+ years of React and Node.js experience
- Experience with TypeScript and Python
- Cloud platforms: AWS or GCP
- Docker and Kubernetes knowledge
- CI/CD pipelines (GitHub Actions, Jenkins)
- Strong knowledge of system design

Nice to have:
- GraphQL experience
- Redis or caching strategies
- Microservices architecture`;

export default function ResumeAnalyzer() {
  const [resume, setResume] = useState("");
  const [jd, setJd] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("skills");

  const analyze = async () => {
    if (!resume.trim() || !jd.trim()) {
      setError("Please fill in both fields.");
      return;
    }
    setError("");
    setResult(null);
    setLoading(true);

    const prompt = `You are an expert technical recruiter and resume analyst.

Analyze the resume below against the job description and return ONLY a JSON object (no markdown, no explanation) with this exact structure:
{
  "match_percentage": <number 0-100>,
  "matched_skills": [<list of skills found in both>],
  "missing_skills": [<list of required skills not in resume>],
  "strengths": [<2-3 short strengths from the resume>],
  "interview_questions": [
    { "question": "<question>", "category": "<Technical|Behavioral|Experience>" },
    ... (5 questions total)
  ],
  "recommendation": "<1-2 sentence hiring recommendation>"
}

RESUME:
${resume}

JOB DESCRIPTION:
${jd}`;

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Server error");
      const raw = data.result || "";
      const clean = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
      setActiveTab("skills");
    } catch (e) {
      setError("Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const matchColor = (pct) => {
    if (pct >= 75) return "#00e5a0";
    if (pct >= 50) return "#f5c542";
    return "#ff5f6d";
  };

  const catColor = (cat) => {
    if (cat === "Technical") return "#7b61ff";
    if (cat === "Behavioral") return "#00c9a7";
    return "#ff7e5f";
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      color: "#e8e8f0",
      fontFamily: "'DM Mono', 'Courier New', monospace",
      padding: "0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; }
        textarea {
          background: #12121a;
          border: 1px solid #2a2a3a;
          color: #c8c8d8;
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          resize: vertical;
          border-radius: 6px;
          padding: 14px;
          width: 100%;
          transition: border-color 0.2s;
          outline: none;
          line-height: 1.6;
        }
        textarea:focus { border-color: #7b61ff; }
        textarea::placeholder { color: #3a3a4a; }
        .chip {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.04em;
          margin: 3px;
        }
        .tab-btn {
          background: none;
          border: none;
          color: #555568;
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 10px 18px;
          cursor: pointer;
          border-bottom: 2px solid transparent;
          transition: all 0.2s;
        }
        .tab-btn.active {
          color: #e8e8f0;
          border-bottom-color: #7b61ff;
        }
        .tab-btn:hover { color: #a0a0c0; }
        .analyze-btn {
          background: linear-gradient(135deg, #7b61ff, #a855f7);
          color: white;
          border: none;
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 14px 36px;
          border-radius: 6px;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.1s;
        }
        .analyze-btn:hover:not(:disabled) { opacity: 0.85; transform: translateY(-1px); }
        .analyze-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .sample-btn {
          background: none;
          border: 1px solid #2a2a3a;
          color: #5a5a7a;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          padding: 6px 14px;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .sample-btn:hover { border-color: #7b61ff; color: #a090ff; }
        .q-card {
          background: #12121a;
          border: 1px solid #1e1e2e;
          border-radius: 8px;
          padding: 14px 16px;
          margin-bottom: 10px;
        }
        .q-card:hover { border-color: #2a2a3a; }
        .progress-bar {
          height: 6px;
          background: #1e1e2e;
          border-radius: 3px;
          overflow: hidden;
          margin-top: 8px;
        }
        .progress-fill {
          height: 100%;
          border-radius: 3px;
          transition: width 1s ease;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .pulse { animation: pulse 1.5s infinite; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.4s ease forwards; }
      `}</style>

      {/* Header */}
      <div style={{ borderBottom: "1px solid #1a1a26", padding: "24px 32px", display: "flex", alignItems: "center", gap: "14px" }}>
        <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#7b61ff,#a855f7)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⚡</div>
        <div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em", color: "#f0f0fa" }}>ResumeAI</div>
          <div style={{ fontSize: 11, color: "#444458", letterSpacing: "0.1em", textTransform: "uppercase" }}>Intelligent Resume Analyzer</div>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "32px 24px" }}>

        {/* Inputs */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
          {[
            { label: "RESUME", value: resume, setter: setResume, placeholder: "Paste resume text here...", sample: SAMPLE_RESUME, sampleLabel: "Load sample resume" },
            { label: "JOB DESCRIPTION", value: jd, setter: setJd, placeholder: "Paste job description here...", sample: SAMPLE_JD, sampleLabel: "Load sample JD" }
          ].map(({ label, value, setter, placeholder, sample, sampleLabel }) => (
            <div key={label}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontSize: 11, letterSpacing: "0.12em", color: "#555568", textTransform: "uppercase" }}>{label}</span>
                <button className="sample-btn" onClick={() => setter(sample)}>{sampleLabel}</button>
              </div>
              <textarea rows={12} value={value} onChange={e => setter(e.target.value)} placeholder={placeholder} />
            </div>
          ))}
        </div>

        {error && <div style={{ color: "#ff5f6d", fontSize: 12, marginBottom: 12, padding: "10px 14px", background: "#1a0810", border: "1px solid #3a1020", borderRadius: 6 }}>{error}</div>}

        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <button className="analyze-btn" onClick={analyze} disabled={loading}>
            {loading ? <span className="pulse">◈ ANALYZING...</span> : "◈ ANALYZE RESUME"}
          </button>
        </div>

        {/* Results */}
        {result && (
          <div className="fade-up">

            {/* Score card */}
            <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: 20, marginBottom: 24 }}>
              <div style={{ background: "#12121a", border: "1px solid #1e1e2e", borderRadius: 10, padding: "24px 20px", textAlign: "center" }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 52, fontWeight: 800, color: matchColor(result.match_percentage), lineHeight: 1 }}>
                  {result.match_percentage}
                </div>
                <div style={{ fontSize: 11, color: "#444458", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 6 }}>Match Score</div>
                <div className="progress-bar" style={{ marginTop: 14 }}>
                  <div className="progress-fill" style={{ width: `${result.match_percentage}%`, background: `linear-gradient(90deg, ${matchColor(result.match_percentage)}88, ${matchColor(result.match_percentage)})` }} />
                </div>
              </div>
              <div style={{ background: "#12121a", border: "1px solid #1e1e2e", borderRadius: 10, padding: "20px 24px" }}>
                <div style={{ fontSize: 11, color: "#444458", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Recommendation</div>
                <div style={{ fontSize: 14, color: "#c8c8d8", lineHeight: 1.7, fontStyle: "italic" }}>"{result.recommendation}"</div>
                <div style={{ marginTop: 16 }}>
                  <span style={{ fontSize: 11, color: "#444458", letterSpacing: "0.1em", textTransform: "uppercase" }}>Strengths — </span>
                  {result.strengths?.map((s, i) => (
                    <span key={i} className="chip" style={{ background: "#1a1a2a", color: "#8080a0", border: "1px solid #2a2a3a" }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div style={{ borderBottom: "1px solid #1a1a26", marginBottom: 20, display: "flex" }}>
              {[["skills", "Skills Gap"], ["questions", "Interview Questions"]].map(([id, label]) => (
                <button key={id} className={`tab-btn ${activeTab === id ? "active" : ""}`} onClick={() => setActiveTab(id)}>{label}</button>
              ))}
            </div>

            {activeTab === "skills" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="fade-up">
                <div>
                  <div style={{ fontSize: 11, color: "#00e5a0", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>✓ Matched Skills</div>
                  <div>{result.matched_skills?.map((s, i) => (
                    <span key={i} className="chip" style={{ background: "#001a12", color: "#00e5a0", border: "1px solid #00e5a033" }}>{s}</span>
                  ))}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: "#ff5f6d", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 12 }}>✗ Missing Skills</div>
                  <div>{result.missing_skills?.map((s, i) => (
                    <span key={i} className="chip" style={{ background: "#1a0810", color: "#ff5f6d", border: "1px solid #ff5f6d33" }}>{s}</span>
                  ))}</div>
                </div>
              </div>
            )}

            {activeTab === "questions" && (
              <div className="fade-up">
                {result.interview_questions?.map((q, i) => (
                  <div key={i} className="q-card">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                        <span style={{ color: "#444458", fontSize: 12, minWidth: 20 }}>Q{i + 1}</span>
                        <span style={{ fontSize: 13, color: "#d0d0e0", lineHeight: 1.6 }}>{q.question}</span>
                      </div>
                      <span className="chip" style={{ background: `${catColor(q.category)}18`, color: catColor(q.category), border: `1px solid ${catColor(q.category)}44`, whiteSpace: "nowrap", flexShrink: 0 }}>{q.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
