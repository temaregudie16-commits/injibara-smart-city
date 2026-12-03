import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";

import { api, getApiMessage } from "../api/client.js";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (error) setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const fullName = form.fullName.trim();
    const email = form.email.trim().toLowerCase();

    if (fullName.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (form.password.length < 12) {
      setError("Your password must contain at least 12 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await api.post("/auth/register", {
        fullName,
        email,
        password: form.password,
      });

      setCreated(true);
    } catch (requestError) {
      setError(
        getApiMessage(requestError, "Registration failed. Please try again."),
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page registration-page">
      <Link className="auth-back" to="/">
        <ArrowLeft size={16} />
        Back to city overview
      </Link>

      <section className="auth-card registration-card">
        <div className="auth-logo">
          <img
            src="/images/injibara-city-logo.png"
            alt="Injibara City Administration Logo"
          />
        </div>

        {created ? (
          <div className="registration-success">
            <span>
              <CheckCircle2 size={27} />
            </span>

            <div className="auth-eyebrow">REGISTRATION COMPLETE</div>

            <h1>Account request created</h1>

            <p>
              Your citizen account registration was submitted. You can now
              continue to the sign-in page.
            </p>

            <button
              type="button"
              className="button-primary auth-submit"
              onClick={() =>
                navigate("/login", {
                  state: { email: form.email.trim().toLowerCase() },
                  replace: true,
                })
              }
            >
              Continue to sign in
              <ArrowRight size={17} />
            </button>
          </div>
        ) : (
          <>
            <div className="auth-eyebrow">CITIZEN SELF-SERVICE</div>

            <h1>Create an account</h1>

            <p>
              Register to access citizen services and follow your submissions.
            </p>

            <form className="auth-form" onSubmit={handleSubmit}>
              <label htmlFor="register-name">Full name</label>

              <div className="input-with-icon">
                <UserRound size={17} aria-hidden="true" />

                <input
                  id="register-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  maxLength={160}
                  value={form.fullName}
                  onChange={updateField}
                  required
                  disabled={loading}
                />
              </div>

              <label htmlFor="register-email">Email address</label>

              <div className="input-with-icon">
                <Mail size={17} aria-hidden="true" />

                <input
                  id="register-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  maxLength={254}
                  value={form.email}
                  onChange={updateField}
                  required
                  disabled={loading}
                />
              </div>

              <label htmlFor="register-password">Password</label>

              <div className="input-with-icon">
                <LockKeyhole size={17} aria-hidden="true" />

                <input
                  id="register-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 12 characters"
                  minLength={12}
                  maxLength={72}
                  value={form.password}
                  onChange={updateField}
                  required
                  disabled={loading}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  disabled={loading}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <label htmlFor="register-confirm">Confirm password</label>

              <div className="input-with-icon">
                <LockKeyhole size={17} aria-hidden="true" />

                <input
                  id="register-confirm"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  minLength={12}
                  maxLength={72}
                  value={form.confirmPassword}
                  onChange={updateField}
                  required
                  disabled={loading}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword((value) => !value)}
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                  disabled={loading}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>

              {error && (
                <div className="form-error" role="alert">
                  <CircleAlert size={17} />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="button-primary auth-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoaderCircle size={17} className="spin-icon" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create citizen account
                    <ArrowRight size={17} />
                  </>
                )}
              </button>
            </form>

            <div className="auth-security">
              <ShieldCheck size={17} />
              Your account is protected by secure authentication.
            </div>

            <p className="auth-switch">
              Already registered? <Link to="/login">Sign in</Link>
            </p>
          </>
        )}
      </section>
    </main>
  );
}
