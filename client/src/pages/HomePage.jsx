import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowUpRight,
  CarFront,
  Check,
  CircleAlert,
  Cloud,
  Droplets,
  Leaf,
  Lightbulb,
  RadioTower,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

import { api, getApiMessage } from "../api/client.js";
import { useAuth } from "../auth/useAuth.js";
import heroTown from "../assets/illustrations/hero-town.svg";

// --------------------------------------------------
// CITY SERVICE CONFIGURATION
// --------------------------------------------------

const serviceCards = [
  {
    key: "traffic",
    title: "Traffic operations",
    detail: "Monitoring, incidents and mobility management",
    icon: CarFront,
    tone: "blue",
  },
  {
    key: "waste",
    title: "Waste management",
    detail: "Collection operations and service areas",
    icon: RadioTower,
    tone: "green",
  },
  {
    key: "streetlights",
    title: "Street lighting",
    detail: "Infrastructure assets and maintenance",
    icon: Lightbulb,
    tone: "amber",
  },
  {
    key: "water",
    title: "Water supply",
    detail: "Supply operations and water quality",
    icon: Droplets,
    tone: "cyan",
  },
  {
    key: "electricity",
    title: "Electricity services",
    detail: "Energy monitoring and outage management",
    icon: Zap,
    tone: "violet",
  },
  {
    key: "environment",
    title: "Environmental monitoring",
    detail: "Air quality and environmental conditions",
    icon: Leaf,
    tone: "green",
  },
];

// --------------------------------------------------
// STATUS COMPONENT
// --------------------------------------------------

function StatusLabel({ status, label }) {
  const statusConfig = {
    online: {
      className: "status-online",
      icon: Check,
      text: label || "Online",
    },
    checking: {
      className: "status-checking",
      icon: null,
      text: "Checking",
    },
    offline: {
      className: "status-offline",
      icon: CircleAlert,
      text: label || "Unavailable",
    },
  };

  const config = statusConfig[status] || statusConfig.offline;
  const Icon = config.icon;

  return (
    <span
      className={`status-label ${config.className}`}
      role="status"
      aria-live="polite"
    >
      {Icon ? (
        <Icon size={13} aria-hidden="true" />
      ) : (
        <span className="status-spinner" aria-hidden="true" />
      )}
      {config.text}
    </span>
  );
}

// --------------------------------------------------
// CONNECTION STATUS CARD
// --------------------------------------------------

function ConnectionCard({
  title,
  description,
  status,
  icon: Icon,
  tone,
  onlineText,
  checkingText,
  offlineText,
}) {
  const statusText =
    status === "online"
      ? onlineText
      : status === "checking"
        ? checkingText
        : offlineText;

  return (
    <article className="connection-card">
      <div className={`connection-icon connection-${tone}`}>
        <Icon size={19} aria-hidden="true" />
      </div>

      <div className="connection-copy">
        <span>{title}</span>
        <strong>{statusText}</strong>
        <small>{description}</small>
      </div>

      <StatusLabel status={status} />
    </article>
  );
}

// --------------------------------------------------
// MAIN HOME PAGE
// --------------------------------------------------

export default function HomePage() {
  const { user } = useAuth();

  const [connection, setConnection] = useState({
    api: "checking",
    database: "checking",
    error: "",
  });

  const [checking, setChecking] = useState(false);

  // Prevent outdated requests from overwriting newer results.
  const requestIdRef = useRef(0);

  // Prevent state updates after the component unmounts.
  const mountedRef = useRef(false);

  const firstName = user?.fullName?.trim()?.split(/\s+/)[0] || "there";

  // ------------------------------------------------
  // API AND DATABASE HEALTH CHECK
  // ------------------------------------------------

  const checkConnection = useCallback(async () => {
    const currentRequestId = ++requestIdRef.current;

    setChecking(true);

    setConnection((previous) => ({
      ...previous,
      api: "checking",
      database: "checking",
      error: "",
    }));

    try {
      const [live, ready] = await Promise.allSettled([
        api.get("/health/live"),
        api.get("/health"),
      ]);

      // Ignore old requests and updates after unmount.
      if (!mountedRef.current || currentRequestId !== requestIdRef.current) {
        return;
      }

      const apiOnline = live.status === "fulfilled";
      const databaseOnline = ready.status === "fulfilled";

      let error = "";

      if (!apiOnline) {
        error = getApiMessage(live.reason, "The backend API is not reachable.");
      } else if (!databaseOnline) {
        error =
          "The backend is running, but database readiness verification failed.";
      }

      setConnection({
        api: apiOnline ? "online" : "offline",
        database: databaseOnline ? "online" : "offline",
        error,
      });
    } catch (error) {
      if (!mountedRef.current || currentRequestId !== requestIdRef.current) {
        return;
      }

      setConnection({
        api: "offline",
        database: "offline",
        error: getApiMessage(error, "An unexpected connection error occurred."),
      });
    } finally {
      if (mountedRef.current && currentRequestId === requestIdRef.current) {
        setChecking(false);
      }
    }
  }, []);

  // ------------------------------------------------
  // INITIAL CONNECTION CHECK
  // ------------------------------------------------

  useEffect(() => {
    mountedRef.current = true;

    checkConnection();

    return () => {
      mountedRef.current = false;
      requestIdRef.current += 1;
    };
  }, [checkConnection]);

  // ------------------------------------------------
  // RENDER
  // ------------------------------------------------

  return (
    <main className="page-content-wrap">
      {/* WELCOME SECTION */}

      <section
        className="welcome-banner"
        style={{ "--hero-image": `url(${heroTown})` }}
        aria-labelledby="welcome-title"
      >
        <div className="welcome-copy">
          <div className="page-eyebrow">
            <span className="eyebrow-mark">
              <Sparkles size={13} />
            </span>
            CITY OPERATIONS · INJIBARA
          </div>

          <h1 id="welcome-title">
            {user
              ? `Welcome back, ${firstName}`
              : "A clearer view of city services."}
          </h1>

          <p>
            One intelligent workspace for coordinating municipal services,
            supporting residents, and monitoring city infrastructure.
          </p>

          <div className="welcome-actions">
            {user ? (
              <Link className="button-primary" to="/services/complaints">
                Open service workspace
                <ArrowUpRight size={16} />
              </Link>
            ) : (
              <Link className="button-primary" to="/login">
                Sign in to your workspace
                <ArrowUpRight size={16} />
              </Link>
            )}

            <button
              type="button"
              className="button-quiet"
              onClick={checkConnection}
              disabled={checking}
              aria-label="Refresh backend and database connection status"
            >
              <RefreshCw
                size={15}
                className={checking ? "spin-icon" : ""}
                aria-hidden="true"
              />
              {checking ? "Checking..." : "Refresh status"}
            </button>
          </div>
        </div>

        {/* DECORATIVE SMART CITY ILLUSTRATION */}

        <div className="welcome-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="city-core">
            <BuildingMark />
          </div>

          <span className="orbit-node node-one">
            <Activity size={17} />
          </span>

          <span className="orbit-node node-two">
            <Cloud size={17} />
          </span>

          <span className="orbit-node node-three">
            <RadioTower size={16} />
          </span>
        </div>

        <div className="banner-caption">
          <span className="caption-dot" />
          City Administration Workspace
        </div>
      </section>

      {/* PLATFORM HEALTH */}

      <section
        className="section-heading-row"
        aria-labelledby="platform-health-title"
      >
        <div>
          <div className="section-kicker">PLATFORM HEALTH</div>
          <h2 id="platform-health-title">System connection</h2>
          <p>Live availability checks for the backend API and database.</p>
        </div>

        <StatusLabel status={connection.api} label="API online" />
      </section>

      <section
        className="connection-grid"
        aria-label="System connection status"
        aria-busy={checking}
      >
        <ConnectionCard
          title="Backend API"
          description="REST API · Health endpoint"
          status={connection.api}
          icon={Activity}
          tone="blue"
          onlineText="Reachable"
          checkingText="Checking service"
          offlineText="Not reachable"
        />

        <ConnectionCard
          title="Database readiness"
          description="PostgreSQL · Configured database"
          status={connection.database}
          icon={ShieldCheck}
          tone="green"
          onlineText="Ready"
          checkingText="Checking database"
          offlineText="Unavailable"
        />
      </section>

      {/* CONNECTION ERROR */}

      {connection.error && (
        <div className="inline-warning" role="alert" aria-live="assertive">
          <CircleAlert size={18} aria-hidden="true" />

          <div>
            <strong>Connection needs attention</strong>

            <span>
              {connection.error} Some services may be unavailable until the
              connection is restored.
            </span>
          </div>
        </div>
      )}

      {/* CITY SERVICES */}

      <section
        className="section-heading-row services-heading"
        aria-labelledby="services-title"
      >
        <div>
          <div className="section-kicker">SERVICE WORKSPACE</div>

          <h2 id="services-title">City service areas</h2>

          <p>
            Access municipal service modules and view their implementation and
            connection status.
          </p>
        </div>

        <span className="section-meta">
          {serviceCards.length} service areas
        </span>
      </section>

      <section
        className="service-card-grid"
        aria-label="Available city service areas"
      >
        {serviceCards.map(({ key, title, detail, icon: Icon, tone }) => (
          <Link
            className="service-card"
            to={`/services/${key}`}
            key={key}
            aria-label={`Open ${title}: ${detail}`}
          >
            <div className={`service-card-icon tone-${tone}`}>
              <Icon size={19} aria-hidden="true" />
            </div>

            <div className="service-card-copy">
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>

            <ArrowUpRight
              className="service-card-arrow"
              size={17}
              aria-hidden="true"
            />

            <span className="service-card-foot">
              Open service
              <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </section>

      {/* DATA TRANSPARENCY NOTICE */}

      <aside
        className="implementation-note"
        aria-label="Data availability information"
      >
        <span className="note-symbol" aria-hidden="true">
          i
        </span>

        <p>
          <strong>Data transparency:</strong> Service measurements and
          operational records are displayed only when their corresponding
          backend data sources are connected. Illustrative values are not
          presented as real city data.
        </p>
      </aside>
    </main>
  );
}

// --------------------------------------------------
// DECORATIVE CITY BUILDING ICON
// --------------------------------------------------

function BuildingMark() {
  return (
    <div className="building-mark">
      <span />
      <span />
      <span />
      <span />
      <i />
    </div>
  );
}
