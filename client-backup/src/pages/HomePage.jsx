import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity, ArrowUpRight, CarFront, Check, CircleAlert, Cloud, Droplets,
  Leaf, Lightbulb, RadioTower, RefreshCw, ShieldCheck, Sparkles, Zap,
} from "lucide-react";
import { api, getApiMessage } from "../api/client.js";
import { useAuth } from "../auth/useAuth.js";
import heroTown from "../assets/illustrations/hero-town.svg";

const serviceCards = [
  { key: "traffic", title: "Traffic operations", detail: "Monitoring, incidents and mobility", icon: CarFront, tone: "blue" },
  { key: "waste", title: "Waste services", detail: "Collection operations and service areas", icon: RadioTower, tone: "green" },
  { key: "streetlights", title: "Street lighting", detail: "Assets, faults and maintenance", icon: Lightbulb, tone: "amber" },
  { key: "water", title: "Water supply", detail: "Supply status and water quality", icon: Droplets, tone: "cyan" },
  { key: "electricity", title: "Electricity", detail: "Energy monitoring and outages", icon: Zap, tone: "violet" },
  { key: "environment", title: "Environment", detail: "Air quality and local conditions", icon: Leaf, tone: "green" },
];

function StatusLabel({ status }) {
  if (status === "online") return <span className="status-label status-online"><Check size={13} /> API online</span>;
  if (status === "checking") return <span className="status-label status-checking"><span className="status-spinner" /> Checking</span>;
  return <span className="status-label status-offline"><CircleAlert size={13} /> Unavailable</span>;
}

export default function HomePage() {
  const [connection, setConnection] = useState({ api: "checking", database: "checking", error: "" });
  const [checking, setChecking] = useState(false);
  const { user } = useAuth();

  async function checkConnection(isManual = false) {
    if (isManual) setChecking(true);
    const [live, ready] = await Promise.allSettled([api.get("/health/live"), api.get("/health")]);
    setConnection({
      api: live.status === "fulfilled" ? "online" : "offline",
      database: ready.status === "fulfilled" ? "online" : "offline",
      error: live.status === "rejected" ? getApiMessage(live.reason, "API is not reachable.") : ready.status === "rejected" ? "API is running, but its database readiness check failed." : "",
    });
    setChecking(false);
  }

  useEffect(() => {
    let active = true;
    Promise.allSettled([api.get("/health/live"), api.get("/health")]).then(([live, ready]) => {
      if (!active) return;
      setConnection({
        api: live.status === "fulfilled" ? "online" : "offline",
        database: ready.status === "fulfilled" ? "online" : "offline",
        error: live.status === "rejected" ? getApiMessage(live.reason, "API is not reachable.") : ready.status === "rejected" ? "API is running, but its database readiness check failed." : "",
      });
    });
    return () => { active = false; };
  }, []);

  return (
    <div className="page-content-wrap">
      <section className="welcome-banner" style={{ "--hero-image": `url(${heroTown})` }}>
        <div className="welcome-copy">
          <div className="page-eyebrow"><span className="eyebrow-mark"><Sparkles size={13} /></span> CITY OPERATIONS · INJIBARA</div>
          <h1>{user ? `Welcome back, ${user.fullName.split(" ")[0]}` : "A clearer view of city services."}</h1>
          <p>One workspace for coordinating municipal services, responding to residents, and monitoring city infrastructure.</p>
          <div className="welcome-actions">
            {user ? <Link className="button-primary" to="/services/complaints">Open service workspace <ArrowUpRight size={16} /></Link> : <Link className="button-primary" to="/login">Sign in to your workspace <ArrowUpRight size={16} /></Link>}
            <button className="button-quiet" onClick={() => checkConnection(true)} disabled={checking}><RefreshCw size={15} className={checking ? "spin-icon" : ""} /> Refresh status</button>
          </div>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="city-core"><BuildingMark /></div>
          <span className="orbit-node node-one"><Activity size={17} /></span><span className="orbit-node node-two"><Cloud size={17} /></span><span className="orbit-node node-three"><RadioTower size={16} /></span>
        </div>
        <div className="banner-caption"><span className="caption-dot" /> City Administration Workspace</div>
      </section>

      <section className="section-heading-row">
        <div><div className="section-kicker">PLATFORM HEALTH</div><h2>System connection</h2><p>Live checks against the API and configured database.</p></div>
        <StatusLabel status={connection.api} />
      </section>
      <section className="connection-grid">
        <article className="connection-card">
          <div className="connection-icon connection-blue"><Activity size={18} /></div>
          <div className="connection-copy"><span>Backend API</span><strong>{connection.api === "online" ? "Reachable" : connection.api === "checking" ? "Checking service" : "Not reachable"}</strong><small>REST API · localhost:5000</small></div>
          <StatusLabel status={connection.api} />
        </article>
        <article className="connection-card">
          <div className="connection-icon connection-green"><ShieldCheck size={18} /></div>
          <div className="connection-copy"><span>Database readiness</span><strong>{connection.database === "online" ? "Connected" : connection.database === "checking" ? "Checking database" : "Unavailable"}</strong><small>PostgreSQL · configured server</small></div>
          <StatusLabel status={connection.database} />
        </article>
      </section>
      {connection.error && <div className="inline-warning"><CircleAlert size={17} /><div><strong>Connection needs attention</strong><span>{connection.error} Sign-in and live records require a working database connection.</span></div></div>}

      <section className="section-heading-row services-heading">
        <div><div className="section-kicker">SERVICE WORKSPACE</div><h2>City service areas</h2><p>Open a service area to see its current implementation and connection status.</p></div>
        <span className="section-meta">6 service areas</span>
      </section>
      <section className="service-card-grid">
        {serviceCards.map(({ key, title, detail, icon: Icon, tone }) => (
          <Link className="service-card" to={`/services/${key}`} key={key}>
            <div className={`service-card-icon tone-${tone}`}><Icon size={19} /></div>
            <div className="service-card-copy"><h3>{title}</h3><p>{detail}</p></div>
            <ArrowUpRight className="service-card-arrow" size={17} />
            <span className="service-card-foot">Open service <span>→</span></span>
          </Link>
        ))}
      </section>
      <div className="implementation-note"><span className="note-symbol">i</span><p>Measurements and service records are intentionally not displayed until the corresponding backend data source is connected. This workspace does not substitute sample values for live city information.</p></div>
    </div>
  );
}

function BuildingMark() {
  return <div className="building-mark"><span /><span /><span /><span /><i /></div>;
}
