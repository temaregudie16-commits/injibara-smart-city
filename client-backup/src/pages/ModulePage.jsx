import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CircleDashed, Construction, LockKeyhole } from "lucide-react";
import { useAuth } from "../auth/useAuth.js";
import trafficArt from "../assets/illustrations/traffic.svg";
import wasteArt from "../assets/illustrations/waste.svg";
import streetlightsArt from "../assets/illustrations/streetlights.svg";
import waterArt from "../assets/illustrations/water.svg";
import electricityArt from "../assets/illustrations/electricity.svg";
import environmentArt from "../assets/illustrations/environment.svg";
import complaintsArt from "../assets/illustrations/complaints.svg";
import reportsArt from "../assets/illustrations/reports.svg";
import devicesArt from "../assets/illustrations/devices.svg";
import notificationsArt from "../assets/illustrations/notifications.svg";
import settingsArt from "../assets/illustrations/settings.svg";

const modules = {
  traffic: { title: "Traffic management", description: "Road conditions, traffic incidents, and mobility monitoring.", permission: "traffic:read", code: "TRAFFIC OPERATIONS", image: trafficArt },
  waste: { title: "Waste management", description: "Waste assets, collection routes, and service completion.", permission: "waste:read", code: "WASTE SERVICES", image: wasteArt },
  streetlights: { title: "Streetlight management", description: "Streetlight assets, faults, and maintenance activity.", permission: "streetlights:read", code: "PUBLIC LIGHTING", image: streetlightsArt },
  water: { title: "Water supply", description: "Water infrastructure, supply status, and quality monitoring.", permission: "water:read", code: "WATER SERVICES", image: waterArt },
  electricity: { title: "Electricity management", description: "Energy monitoring and outage response.", permission: "electricity:read", code: "POWER SERVICES", image: electricityArt },
  environment: { title: "Environmental monitoring", description: "Environmental readings and local alerts.", permission: "environment:read", code: "ENVIRONMENT", image: environmentArt },
  complaints: { title: "Citizen complaints", description: "Resident reports, assignments, and resolution progress.", permission: "complaints:read", code: "CITIZEN SERVICES", image: complaintsArt },
  reports: { title: "Reports & analytics", description: "Service performance and date-filtered operational reporting.", permission: "reports:read", code: "CITY INSIGHTS", image: reportsArt },
  devices: { title: "IoT device management", description: "Registered sensor devices, connectivity, and readings.", permission: "devices:read", code: "CONNECTED INFRASTRUCTURE", image: devicesArt },
  notifications: { title: "Notifications", description: "System alerts and service updates for your account.", permission: "notifications:read", code: "UPDATES", image: notificationsArt },
  settings: { title: "System settings", description: "Configuration for the city operations platform.", permission: "settings:read", code: "ADMINISTRATION", image: settingsArt },
};

export default function ModulePage() {
  const { moduleKey } = useParams();
  const { user } = useAuth();
  const module = modules[moduleKey];

  if (!module) return <section className="empty-page"><span className="empty-icon"><Construction size={24} /></span><h1>Service area not found</h1><Link className="button-secondary" to="/">Return to overview</Link></section>;

  const permitted = user?.permissions?.includes(module.permission);

  return (
    <div className="page-content-wrap">
      <Link className="back-link" to="/dashboard"><ArrowLeft size={15} /> City overview</Link>
      {module.image && <div className="module-visual" style={{ backgroundImage: `url(${module.image})` }} role="img" aria-label={`Illustration for ${module.title}`}><span>ILLUSTRATIVE SERVICE VISUAL</span></div>}
      <div className="module-title-row"><div><div className="page-eyebrow">{module.code}</div><h1 className="page-title">{module.title}</h1><p className="page-subtitle">{module.description}</p></div><span className="module-status"><CircleDashed size={15} /> Backend integration pending</span></div>
      {!user && <div className="module-notice"><LockKeyhole size={18} /><div><strong>Sign in to access city operations</strong><p>Service data is available only to authorized users.</p></div><Link to="/login" className="button-secondary">Sign in <ArrowUpRight size={15} /></Link></div>}
      {user && !permitted && <div className="module-notice"><LockKeyhole size={18} /><div><strong>Your role does not have access to this service</strong><p>Access is enforced by the API, not only by the navigation menu.</p></div></div>}
      {user && permitted && <section className="module-connect-card"><div className="connect-card-symbol"><Construction size={22} /></div><div><span className="section-kicker">IMPLEMENTATION STATUS</span><h2>This service API is not connected yet</h2><p>The navigation and access control are ready, but this module currently has no database-backed endpoints. No sample readings or fabricated records are shown.</p><div className="module-next-step"><span className="module-next-dot" /> Available after the service backend is implemented</div></div></section>}
      <section className="module-info-grid"><article><span className="section-kicker">DATA SOURCE</span><strong>Not configured</strong><p>Live municipal records will appear once the module repository and API are connected.</p></article><article><span className="section-kicker">ACCESS CONTROL</span><strong>{user ? (permitted ? "Permission granted" : "Restricted") : "Sign-in required"}</strong><p>Role-based access uses permissions returned by the authenticated backend.</p></article></section>
    </div>
  );
}
