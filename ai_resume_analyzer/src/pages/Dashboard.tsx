import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { analyzeResume, fetchReports } from "../services/api";
import "./dashboard.css";

const Dashboard = () => {
  const auth = useAuth();
  const navigate = useNavigate();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<{
    score: number;
    skills: string[];
    keywords: string[];
    summary: string;
  } | null>(null);
  const [reportCount, setReportCount] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    fetchReports().then((reports) => setReportCount(reports.length));
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setResumeFile(file);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!resumeFile) {
      alert("Please select a resume file first.");
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await analyzeResume(resumeFile);
      setAnalysis(result);
      setReportCount((prev) => prev + 1);
      alert("Resume analyzed successfully.");
    } catch {
      alert("Failed to analyze resume. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLogout = () => {
    auth.logout();
    navigate("/");
  };

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <h2>AI Resume Analyzer</h2>
          <p>Dashboard</p>
        </div>

        <div className="sidebar-section">
          <h3>Quick Links</h3>
          <ul className="dashboard-nav">
            <li onClick={() => navigate("/dashboard")}>Home</li>
            <li onClick={() => navigate("/upload")}>Upload Resume</li>
            <li onClick={() => navigate("/reports")}>Reports</li>
            <li onClick={() => navigate("/settings")}>Settings</li>
          </ul>
        </div>

        <div className="sidebar-footer">
          <button onClick={handleLogout}>Logout</button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Welcome back, {auth.userEmail || "User"}</h1>
            <p>Monitor resume score, ATS readiness, and AI insights in one place.</p>
          </div>
          <button className="primary-button" onClick={handleLogout}>
            Logout
          </button>
        </header>

        <section className="dashboard-overview">
          <article className="overview-card">
            <h3>Reports Generated</h3>
            <strong>{reportCount}</strong>
            <p>Saved resume reviews available in Reports.</p>
          </article>

          <article className="overview-card">
            <h3>ATS Readiness</h3>
            <strong>84%</strong>
            <p>Target score for strong job application matches.</p>
          </article>

          <article className="overview-card">
            <h3>Skill Coverage</h3>
            <strong>76%</strong>
            <p>Balance technical and soft skills for recruiters.</p>
          </article>
        </section>

        <section className="chart-section">
          <div className="chart-card">
            <div className="chart-card-header">
              <h3>Resume Health</h3>
              <span>Current overview</span>
            </div>
            <div className="chart-row">
              <span>ATS Optimization</span>
              <div className="chart-track">
                <div className="chart-fill chart-fill-blue" style={{ width: "84%" }} />
              </div>
              <strong>84%</strong>
            </div>
            <div className="chart-row">
              <span>Skills Match</span>
              <div className="chart-track">
                <div className="chart-fill chart-fill-green" style={{ width: "76%" }} />
              </div>
              <strong>76%</strong>
            </div>
            <div className="chart-row">
              <span>Keyword Coverage</span>
              <div className="chart-track">
                <div className="chart-fill chart-fill-purple" style={{ width: "72%" }} />
              </div>
              <strong>72%</strong>
            </div>
          </div>

          <div className="chart-card small-card">
            <h3>Quick Notes</h3>
            <ul>
              <li>Use precise action verbs in the professional summary.</li>
              <li>Include at least 5 role-specific keywords.</li>
              <li>Simplify section titles for ATS parsing.</li>
            </ul>
          </div>
        </section>

        <section className="upload-panel">
          <div className="upload-header">
            <div>
              <h2>Analyze a New Resume</h2>
              <p>Upload a PDF or DOCX to generate an AI review.</p>
            </div>
            <button className="secondary-button" onClick={() => navigate("/reports")}>View Reports</button>
          </div>

          <form className="upload-form" onSubmit={handleUpload}>
            <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
            <button type="submit" className="primary-button" disabled={isAnalyzing}>
              {isAnalyzing ? "Analyzing..." : "Analyze Resume"}
            </button>
          </form>

          {resumeFile && <p className="file-info">Selected file: {resumeFile.name}</p>}
        </section>

        {analysis && (
          <section className="analysis-results">
            <div className="analysis-summary">
              <article className="stat-card">
                <h4>Resume Score</h4>
                <strong>{analysis.score}%</strong>
                <p>Improved ATS performance is within reach.</p>
              </article>

              <article className="stat-card">
                <h4>Keyword Match</h4>
                <strong>{analysis.keywords.length}</strong>
                <p>Recommended terms to add for better job alignment.</p>
              </article>

              <article className="stat-card">
                <h4>Top Skills</h4>
                <strong>{analysis.skills.length}</strong>
                <p>AI has identified your strongest resume skills.</p>
              </article>
            </div>

            <div className="analysis-detail">
              <div className="detail-card">
                <h4>Suggested Skills</h4>
                <ul>
                  {analysis.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>

              <div className="detail-card">
                <h4>Missing Keywords</h4>
                <ul>
                  {analysis.keywords.map((keyword) => (
                    <li key={keyword}>{keyword}</li>
                  ))}
                </ul>
              </div>

              <div className="detail-card">
                <h4>Improvement Notes</h4>
                <p>{analysis.summary}</p>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
