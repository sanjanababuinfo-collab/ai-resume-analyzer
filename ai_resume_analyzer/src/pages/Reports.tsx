import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./dashboard.css";

const Reports = () => {
  const auth = useAuth();
  const navigate = useNavigate();

  const reports = [
    {
      id: "2026-01",
      title: "Resume Analysis Report",
      date: "2026-06-27",
      score: 88,
    },
    {
      id: "2026-02",
      title: "Hiring Keywords Checklist",
      date: "2026-06-24",
      score: 80,
    },
  ];

  const handleLogout = () => {
    auth.logout();
    navigate("/");
  };

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <h2>AI Resume Analyzer</h2>
          <p>Reports</p>
        </div>

        <div className="sidebar-section">
          <h3>Quick Links</h3>
          <ul className="dashboard-nav">
            <li onClick={() => navigate("/dashboard")}>Home</li>
            <li onClick={() => navigate("/upload")}>Upload Resume</li>
            <li>Reports</li>
            <li>Settings</li>
          </ul>
        </div>

        <div className="sidebar-footer">
          <button onClick={handleLogout}>Logout</button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Saved Reports</h1>
            <p>Download your latest analysis and share with recruiters.</p>
          </div>
          <button className="primary-button" onClick={handleLogout}>
            Logout
          </button>
        </header>

        <section className="analysis-results">
          <div className="analysis-summary">
            {reports.map((report) => (
              <article className="stat-card" key={report.id}>
                <h4>{report.title}</h4>
                <strong>{report.score}%</strong>
                <p>{report.date}</p>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => alert(`Downloading ${report.title}`)}
                >
                  Download PDF
                </button>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Reports;
