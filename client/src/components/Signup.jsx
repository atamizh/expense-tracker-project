import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../services/authService";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (password.length < 6) return setError("Password must contain at least 6 characters.");
    setSubmitting(true);
    try {
      await signupUser(name.trim(), email.trim(), password);
      navigate("/");
    } catch (err) {
      setError(err.code === "auth/email-already-in-use" ? "This email is already registered." : err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="auth-card" onSubmit={handleSubmit}>
      <div className="eyebrow">GET STARTED</div>
      <h1>Create your account</h1>
      <p className="muted">Start tracking your income and expenses today.</p>
      {error && <div className="alert">{error}</div>}
      <label>Full name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required />
      <label>Email address</label>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
      <label>Password</label>
      <input type="password" minLength="6" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" required />
      <button className="button button-primary full-width" disabled={submitting}>{submitting ? "Creating account..." : "Create account"}</button>
      <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
    </form>
  );
}
