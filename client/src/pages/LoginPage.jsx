import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  CircleAlert,
  LoaderCircle,
  Building2,
  Globe2,
} from "lucide-react";

import { useAuth } from "../auth/useAuth.js";
import { getApiMessage } from "../api/client.js";

import "../styles/login-page.css";

const LOGIN_IMAGE = "/images/login-profile.webp";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signIn } = useAuth();

  const [form, setForm] = useState({
    email: location.state?.email || "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function getSafeRedirect(path) {
    if (
      typeof path === "string" &&
      path.startsWith("/") &&
      !path.startsWith("//") &&
      !path.includes("\\")
    ) {
      return path;
    }

    return "/dashboard";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const email = form.email.trim().toLowerCase();

    if (!email || !form.password) {
      setError("Please enter your email address and password.");
      return;
    }

    setLoading(true);

    try {
      await signIn(email, form.password);

      const destination = getSafeRedirect(location.state?.from);

      navigate(destination, { replace: true });
    } catch (requestError) {
      setError(
        getApiMessage(
          requestError,
          "Unable to sign in. Please check your credentials and try again.",
        ),
      );
    } finally {
      setLoading(false);
    }
  }

  if (user) {
    return (
      <main className="login-page">
        <section className="login-already-card">
          <div className="login-brand-icon">
            <Activity size={27} />
          </div>

          <span className="login-eyebrow">AUTHENTICATED SESSION</span>

          <h1>Welcome back!</h1>

          <p>You are already signed in to the Injibara Smart City workspace.</p>

          <button
            type="button"
            className="login-submit-button"
            onClick={() => navigate("/dashboard", { replace: true })}
          >
            Open dashboard
            <ArrowRight size={18} />
          </button>

          <Link className="login-back-link" to="/">
            <ArrowLeft size={16} />
            Return to city overview
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="login-page">
      <div className="login-layout">
        {/* LEFT: CITY IMAGE AND BRANDING */}

        <section className="login-visual-panel">
          <div
            className="login-visual-image"
            style={{
              backgroundImage: `url("${LOGIN_IMAGE}")`,
            }}
          />

          <div className="login-visual-overlay" />

          <div className="login-visual-content">
            {/* CITY BRAND */}

            <Link to="/" className="login-visual-brand">
              <div className="login-brand-icon">
                <img
                  src="/images/injibara-city-logo.png"
                  alt="Injibara City Administration Logo"
                />
              </div>

              <div>
                <strong>INJIBARA</strong>
                <span>SMART CITY</span>
              </div>
            </Link>

            {/* ALL WELCOME TEXT MOVES TOGETHER */}

            <div className="login-animated-copy">
              <div className="login-visual-eyebrow">
                <Sparkles size={15} />
                YOUR CITY. YOUR SERVICES. YOUR VOICE.
              </div>

              <h1>
                A Better City
                <span> Starts With You.</span>
              </h1>

              <p>
                Access essential city services, report local issues, follow community updates, and help build a smarter, more connected Injibara.
              </p>

              <div className="login-visual-divider" />

              <div className="login-visual-features">
                <div>
                  <span className="login-feature-icon">
                    <Building2 size={19} />
                  </span>

                  <div>
                    <strong>Citizen Services</strong>
                    <small>Public services made accessible</small>
                  </div>
                </div>

                <div>
                  <span className="login-feature-icon">
                    <ShieldCheck size={19} />
                  </span>

                  <div>
                    <strong>Secure Citizen Account</strong>
                    <small>Your information stays protected</small>
                  </div>
                </div>

                <div>
                  <span className="login-feature-icon">
                    <Globe2 size={19} />
                  </span>

                  <div>
                    <strong>Connected Community</strong>
                    <small>Your voice helps improve our city</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="login-visual-footer">
              <span>INJIBARA CITY ADMINISTRATION</span>
              <span>ETHIOPIA</span>
            </div>
          </div>
        </section>

        {/* RIGHT: LOGIN FORM */}

        <section className="login-form-panel">
          <Link className="login-mobile-brand" to="/">
            <div className="login-brand-icon">
              <Activity size={23} />
            </div>

            <div>
              <strong>INJIBARA</strong>
              <span>SMART CITY</span>
            </div>
          </Link>

          <div className="login-form-wrapper">
            <Link className="login-back-link" to="/">
              <ArrowLeft size={16} />
              Back to home
            </Link>

            <div className="login-form-heading">
              <div className="login-form-heading-icon">
                <LockKeyhole size={23} />
              </div>

              <span className="login-eyebrow">CITIZEN PORTAL</span>

              <h2>Welcome back</h2>

              <p>
                Sign in to your citizen account to access municipal services, submit reports, and stay connected with Injibara City.
              </p>
            </div>

            {/* LOGIN FORM */}

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="login-field">
                <label htmlFor="login-email">
                  Email address
                  <span>*</span>
                </label>

                <div className="login-input-wrapper">
                  <Mail
                    size={19}
                    className="login-input-icon"
                    aria-hidden="true"
                  />

                  <input
                    id="login-email"
                    type="email"
                    name="email"
                    placeholder="name@example.com"
                    autoComplete="username"
                    maxLength={254}
                    value={form.email}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        email: event.target.value,
                      }))
                    }
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="login-field">
                <label htmlFor="login-password">
                  Password
                  <span>*</span>
                </label>

                <div className="login-input-wrapper">
                  <LockKeyhole
                    size={19}
                    className="login-input-icon"
                    aria-hidden="true"
                  />

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={form.password}
                    onChange={(event) =>
                      setForm((previous) => ({
                        ...previous,
                        password: event.target.value,
                      }))
                    }
                    required
                    disabled={loading}
                  />

                  <button
                    type="button"
                    className="login-password-toggle"
                    onClick={() => setShowPassword((previous) => !previous)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    disabled={loading}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* ERROR MESSAGE */}

              {error && (
                <div className="login-error-message" role="alert">
                  <CircleAlert size={19} />
                  <span>{error}</span>
                </div>
              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="login-submit-button"
                disabled={loading}
                aria-busy={loading}
              >
                {loading ? (
                  <>
                    <LoaderCircle size={19} className="login-spin-icon" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in securely
                    <ArrowRight size={19} />
                  </>
                )}
              </button>
            </form>

            {/* SECURITY */}

            <div className="login-security-note">
              <ShieldCheck size={19} />
              <span>Your account and personal information are protected.</span>
            </div>

            <div className="login-register-link">
              Don't have a citizen account?
              <Link to="/register">Register as a citizen</Link>
            </div>

            <div className="login-form-footer">
              <span>INJIBARA CITY ADMINISTRATION</span>

              <div>Smart City Management System</div>

              <small>© {new Date().getFullYear()} All rights reserved.</small>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
