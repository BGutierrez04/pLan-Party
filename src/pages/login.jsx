<<<<<<< HEAD
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { loginUser } from "../api/api";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState(location.state?.username || "");

  const [success, setSuccess] = useState(location.state?.message || "");

  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!username.trim() || !password) {
      setError("Please complete all fields.");
      return;
    }

    try {
      setLoading(true);

      await loginUser(username.trim(), password);

      navigate("/profile", { replace: true });
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
=======
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    navigate("/home");
>>>>>>> 156f7720bb43e086f3acbbaa92c58d3efcec3631
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>pLan-Party</h1>
        <h2>Welcome Back!</h2>

        <p>Ready to get the party started?</p>

<<<<<<< HEAD
        {success && (
          <p className="success-message" role="status">
            {success}
          </p>
        )}

        {error && (
          <p className="error-message" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin}>
=======
        <form onSubmit={handleSubmit}>
>>>>>>> 156f7720bb43e086f3acbbaa92c58d3efcec3631
          <label htmlFor="username">Username</label>

          <input
            type="text"
            id="username"
            placeholder="Enter your username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            required
          />

          <label htmlFor="password">Password</label>

          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />

<<<<<<< HEAD
          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
=======
          <button type="submit" className="auth-button">
            Login
>>>>>>> 156f7720bb43e086f3acbbaa92c58d3efcec3631
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}
