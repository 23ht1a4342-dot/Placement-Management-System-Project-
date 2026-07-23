import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import api from "../../../api/api";

function Login({ onSwitchToRegister }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsLoading(true);
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setMessage("Please enter both email and password.");
      setMessageType("error");
      setIsLoading(false);
      return;
    }

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      setMessage(response.data.message);
      setMessageType("success");

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Invalid credentials");
      setMessageType("error");
    } finally {
      setIsLoading(false);

      setTimeout(() => {
        setMessage("");
      }, 2000);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Placement Management System</h2>
        <h1>Login Page</h1>

        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          <button
            type="submit"
            className="login-btn"
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Login"}
          </button>

          <button
            type="button"
            className="toggle-password-btn"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "Hide Password" : "Show Password"}
          </button>
        </form>

        <p className="auth-switch">
          <span
            style={{
              color: "#2563eb",
              cursor: "pointer",
              textDecoration: "underline",
            }}
            onClick={onSwitchToRegister}
          >
            Don't have an account?
          </span>
        </p>

        {message && (
          <p className={`login-message ${messageType}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;