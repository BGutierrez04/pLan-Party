import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser, logoutUser } from "../api/api";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  async function handleRegister(event) {
    event.preventDefault();
    setError("");

    if (!username.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please complete all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const data = await registerUser(username.trim(), email.trim(), password);

      const token = typeof data === "string" ? data : data?.token;

      if (!token || typeof token !== "string") {
        logoutUser();

        navigate("/login", {
          replace: true,
          state: {
            message: "Account successfully created! Please log in.",
            username: username.trim(),
          },
        });

        return;
      }

      localStorage.setItem("token", token);

      navigate("/home", {
        replace: true,
      });
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>pLan-Party</h1>
        <h2>Create Your Account</h2>

        <p>Your next gaming session starts here!</p>

        {error && <p className="error-message">{error}</p>}

        <form onSubmit={handleRegister}>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            placeholder="Choose a username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            required
          />

          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Create a password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
            required
          />
          {confirmPassword.length > 0 && (
            <p
              className={
                passwordsMatch ? "password-match" : "password-mismatch"
              }
            >
              {passwordsMatch ? "Passwords match" : "Passwords do not match"}
            </p>
          )}

          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            autoComplete="new-password"
            required
          />

          <button
            type="submit"
            className="auth-button"
            disabled={loading || !passwordsMatch}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
}
