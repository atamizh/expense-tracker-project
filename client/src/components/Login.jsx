import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await loginUser(email.trim(), password);
      navigate("/");
    } catch (err) {
      setError(err.code === "auth/invalid-credential" ? "Incorrect email or password." : err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="auth-card" onSubmit={handleSubmit}>
      <div className="eyebrow">WELCOME BACK</div>
      <h1>Sign in to your account</h1>
      <p className="muted">Keep your money organised, one transaction at a time.</p>
      {error && <div className="alert">{error}</div>}
      <label>Email address</label>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
      <label>Password</label>
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required />
      <button className="button button-primary full-width" disabled={submitting}>{submitting ? "Signing in..." : "Sign in"}</button>
      <p className="auth-switch">Don't have an account? <Link to="/signup">Create one</Link></p>
    </form>
  );
}
