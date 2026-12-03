import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Activity, ArrowLeft, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useAuth } from "../auth/useAuth.js";
import { getApiMessage } from "../api/client.js";

export default function LoginPage() {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { signIn, user } = useAuth();
  const navigate = useNavigate();

  if (user) return <main className="auth-page"><section className="auth-card"><div className="auth-logo"><Activity size={22} /></div><h1>You’re signed in</h1><p>Continue to the city workspace.</p><Link className="button-primary auth-submit" to="/dashboard">Open dashboard</Link></section></main>;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signIn(email.trim(), password);
      navigate(location.state?.from || "/dashboard", { replace: true });
    } catch (requestError) {
      setError(getApiMessage(requestError, "Sign-in failed. Check your connection and try again."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <Link className="auth-back" to="/"><ArrowLeft size={16} /> Back to city overview</Link>
      <section className="auth-card">
        <div className="auth-logo"><Activity size={23} /></div>
        <div className="auth-eyebrow">INJIBARA CITY ADMINISTRATION</div>
        <h1>Welcome back</h1>
        <p>Sign in with your municipal account to access city operations.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Work email</label>
          <div className="input-with-icon"><Mail size={17} /><input id="email" type="email" autoComplete="username" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@injibara.gov.et" /></div>
          <div className="label-row"><label htmlFor="password">Password</label></div>
          <div className="input-with-icon"><LockKeyhole size={17} /><input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" /><button className="password-toggle" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>
          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="button-primary auth-submit" type="submit" disabled={loading}>{loading ? <><span className="button-spinner" /> Signing in…</> : <>Sign in securely <LockKeyhole size={16} /></>}</button>
        </form>
        <div className="auth-secure-note"><LockKeyhole size={14} /> Your session is protected with role-based access.</div>
        <p className="auth-switch">New to citizen services? <Link to="/register">Create an account</Link></p>
      </section>
      <p className="auth-footer">Access is managed by your city system administrator.</p>
    </main>
  );
}
