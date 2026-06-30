import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./dashboard.css";

const Settings = () => {
  const auth = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    auth.logout();
    navigate("/");
  };

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <h2>AI Resume Analyzer</h2>
          <p>Settings</p>
        </div>

        <div className="sidebar-section">
          <h3>Quick Links</h3>
          <ul className="dashboard-nav">
            <li onClick={() => navigate("/dashboard")}>Home</li>
            <li onClick={() => navigate("/upload")}>Upload Resume</li>
            <li onClick={() => navigate("/reports")}>Reports</li>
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
            <h1>Account Settings</h1>
            <p>Manage theme, security, and notification preferences.</p>
          </div>
          <button className="primary-button" onClick={handleLogout}>
            Logout
          </button>
        </header>

        <section className="upload-panel">
          <div className="upload-header">
            <div>
              <h2>Profile Settings</h2>
              <p>Update your account details and email preferences.</p>
            </div>
          </div>

          <div className="analysis-results">
            <div className="detail-card">
              <h4>Signed in as</h4>
              <p>{auth.userEmail}</p>
            </div>

            <div className="detail-card">
              <h4>Notifications</h4>
              <p>Resume analysis updates will be emailed to you.</p>
            </div>

            <div className="detail-card">
              <h4>Theme</h4>
              <p>Light mode is active. Dark mode support coming soon.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Settings;
