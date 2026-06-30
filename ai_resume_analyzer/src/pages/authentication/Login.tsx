import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./login.css";

interface Props {
  goToRegister: () => void;
}

const Login = ({ goToRegister }: Props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const auth = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }

    auth.login(email);
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <h1>🤖 AI Resume Analyzer</h1>
        <p>Login to continue</p>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button>Login</button>

        </form>

        <span>
          Don't have an account?
          <button
            className="link-btn"
            onClick={goToRegister}
          >
            Register
          </button>
        </span>

      </div>
    </div>
  );
};

export default Login;
