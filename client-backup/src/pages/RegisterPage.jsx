import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Activity, ArrowLeft, CheckCircle2, LockKeyhole, Mail, UserRound } from "lucide-react";
import { api, getApiMessage } from "../api/client.js";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: "", email: "", password: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("The passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await api.post("/auth/register", { fullName: form.fullName, email: form.email, password: form.password });
      setCreated(true);
    } catch (requestError) {
      setError(getApiMessage(requestError, "Account registration failed."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <Link className="auth-back" to="/"><ArrowLeft size={16} /> Back to city overview</Link>
      <section className="auth-card">
        <div className="auth-logo"><Activity size={23} /></div>
        {created ? <div className="registration-success"><span><CheckCircle2 size={24} /></span><h1>Account request created</h1><p>Your citizen account was registered. Sign in to continue.</p><button className="button-primary auth-submit" onClick={() => navigate("/login", { state: { email: form.email } })}>Continue to sign in</button></div> : <>
          <div className="auth-eyebrow">CITIZEN SELF-SERVICE</div><h1>Create an account</h1><p>Register to access citizen services and follow your submissions.</p>
          <form className="auth-form" onSubmit={submit}>
            <label htmlFor="register-name">Full name</label><div className="input-with-icon"><UserRound size={17} /><input id="register-name" required maxLength={160} autoComplete="name" value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} placeholder="Your full name" /></div>
            <label htmlFor="register-email">Email address</label><div className="input-with-icon"><Mail size={17} /><input id="register-email" required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" /></div>
            <label htmlFor="register-password">Password</label><div className="input-with-icon"><LockKeyhole size={17} /><input id="register-password" required type="password" minLength={12} maxLength={72} autoComplete="new-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="At least 12 characters" /></div>
            <label htmlFor="register-confirm">Confirm password</label><div className="input-with-icon"><LockKeyhole size={17} /><input id="register-confirm" required type="password" minLength={12} maxLength={72} autoComplete="new-password" value={form.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} placeholder="Re-enter your password" /></div>
            {error && <div className="form-error" role="alert">{error}</div>}
            <button className="button-primary auth-submit" disabled={loading}>{loading ? <><span className="button-spinner" /> Creating account…</> : "Create citizen account"}</button>
          </form><p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
        </>}
      </section>
    </main>
  );
}
