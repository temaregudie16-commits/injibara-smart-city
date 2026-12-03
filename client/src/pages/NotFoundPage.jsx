import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Compass, Home, MapPin } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="auth-page">
      <section className="auth-card not-found-card">
        <div className="auth-logo">
          <Compass size={27} />
        </div>

        <div className="auth-eyebrow">INJIBARA SMART CITY</div>

        <div className="not-found-number">404</div>

        <h1>Page not found</h1>

        <p>
          The page you are looking for may have been moved, removed, or is
          temporarily unavailable.
        </p>

        <div className="not-found-actions">
          <Link className="button-primary" to="/">
            <Home size={17} />
            Return home
            <ArrowRight size={17} />
          </Link>

          <button
            type="button"
            className="button-quiet"
            onClick={() => window.history.back()}
          >
            <ArrowLeft size={16} />
            Go back
          </button>
        </div>

        <div className="auth-security">
          <MapPin size={17} />
          Injibara City Administration
        </div>
      </section>
    </main>
  );
}
