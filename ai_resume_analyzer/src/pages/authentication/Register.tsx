import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./register.css";

interface RegisterProps {
  goToLogin: () => void;
}

const Register = ({ goToLogin }: RegisterProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const auth = useAuth();
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please complete all fields.");
      return;
    }

    auth.register(name, email);
    alert("🎉 Registration Successful!");
    navigate("/dashboard");
  };

  return (
    <div className="register-container">

      {/* Left Side */}
      <div className="left-panel">
        <h1>🤖 AI Resume Analyzer</h1>

        <p>
          Build a powerful resume that stands out with the help of Artificial
          Intelligence.
        </p>

        <div className="features">
          <div className="feature">
            📄 ATS Resume Score
          </div>

          <div className="feature">
            💡 AI Skill Suggestions
          </div>

          <div className="feature">
            🚀 Resume Improvement Tips
          </div>

          <div className="feature">
            🎯 Job Match Analysis
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="register-card">

        <h2>Create Account</h2>

        <form onSubmit={handleRegister}>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Create Account
          </button>

        </form>

        <p>
          Already have an account?

          <button
            className="login-link"
            onClick={goToLogin}
          >
            Login
          </button>

        </p>

      </div>

    </div>
  );
};

export default Register;
