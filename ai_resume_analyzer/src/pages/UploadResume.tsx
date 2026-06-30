import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { analyzeResume } from "../services/api";
import "./dashboard.css";

const UploadResume = () => {
  const auth = useAuth();
  const navigate = useNavigate();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<null | Awaited<ReturnType<typeof analyzeResume>>>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setResumeFile(file);
    setAnalysis(null);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!resumeFile) {
      alert("Please select a resume file first.");
      return;
    }

    setIsLoading(true);
    try {
      const result = await analyzeResume(resumeFile);
      setAnalysis(result);
      alert("Resume analyzed successfully.");
    } catch (error) {
      alert("Failed to analyze resume. Please try again.");
    } finally {
      setIsLoading(false);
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
          <p>Resume Upload</p>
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
            <h1>Resume Upload</h1>
            <p>Upload your document and get instant AI-driven feedback.</p>
          </div>
          <button className="primary-button" onClick={handleLogout}>
            Logout
          </button>
        </header>

        <section className="upload-panel">
          <div className="upload-header">
            <div>
              <h2>Upload Resume</h2>
              <p>Select a PDF or DOCX and get a sample resume review.</p>
            </div>
            <button className="secondary-button" onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
          </div>

          <form className="upload-form" onSubmit={handleUpload}>
            <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
            <button type="submit" className="primary-button">Analyze Resume</button>
          </form>

          {resumeFile && <p className="file-info">Selected file: {resumeFile.name}</p>}
        </section>

        {analysis && (
          <section className="analysis-results">
            <div className="analysis-summary">
              <article className="stat-card">
                <h4>Resume Score</h4>
                <strong>{analysis.score}%</strong>
                <p>Strengthen ATS compatibility by refining keywords and structure.</p>
              </article>

              <article className="stat-card">
                <h4>Suggested Skills</h4>
                <strong>{analysis.skills.length}</strong>
                <p>Include these skills in your resume.</p>
              </article>

              <article className="stat-card">
                <h4>Keyword Matches</h4>
                <strong>{analysis.keywords.length}</strong>
                <p>Recommended terms to improve job matching.</p>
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

export default UploadResume;
