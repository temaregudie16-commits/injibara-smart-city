import { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Activity, Bell, Building2, CarFront, ChevronRight, Droplets, Gauge,
  Leaf, Lightbulb, LogOut, Menu, MessageSquareText, Settings2, ShieldCheck,
  UsersRound, X, Zap,
} from "lucide-react";
import { useAuth } from "../auth/useAuth.js";

const serviceLinks = [
  { key: "traffic", label: "Traffic management", icon: CarFront },
  { key: "waste", label: "Waste management", icon: Building2 },
  { key: "streetlights", label: "Street lighting", icon: Lightbulb },
  { key: "water", label: "Water supply", icon: Droplets },
  { key: "electricity", label: "Electricity", icon: Zap },
  { key: "environment", label: "Environment", icon: Leaf },
];

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const closeMobile = () => setMobileOpen(false);
  const isActiveService = location.pathname.startsWith("/services/");

  async function handleSignOut() {
    await signOut();
    setMenuOpen(false);
    navigate("/");
  }

  return (
    <div className="system-shell">
      {mobileOpen && <button className="nav-scrim" aria-label="Close navigation" onClick={closeMobile} />}
      <aside className={`side-rail ${mobileOpen ? "side-rail-open" : ""}`}>
        <div className="brand-lockup">
          <Link className="brand-home" to="/dashboard" onClick={closeMobile}>
            <span className="brand-symbol"><Activity size={21} strokeWidth={2.4} /></span>
            <span className="brand-copy"><strong>INJIBARA</strong><small>SMART CITY</small></span>
          </Link>
          <button className="mobile-close" type="button" aria-label="Close menu" onClick={(event) => { event.preventDefault(); closeMobile(); }}><X size={19} /></button>
        </div>

        <div className="workspace-label">CITY WORKSPACE</div>
        <nav className="main-navigation" aria-label="Main navigation">
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`} onClick={closeMobile}>
            <Gauge size={18} /><span>Overview</span>
          </NavLink>
          <div className={`nav-section-label ${isActiveService ? "nav-section-current" : ""}`}>CITY SERVICES</div>
          {serviceLinks.map(({ key, label, icon: Icon }) => (
            <NavLink key={key} to={`/services/${key}`} className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`} onClick={closeMobile}>
              <Icon size={18} /><span>{label}</span><ChevronRight className="nav-chevron" size={14} />
            </NavLink>
          ))}
          <div className="nav-section-label">OPERATIONS</div>
          <NavLink to="/services/complaints" className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`} onClick={closeMobile}>
            <MessageSquareText size={18} /><span>Citizen complaints</span>
          </NavLink>
          <NavLink to="/services/reports" className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`} onClick={closeMobile}>
            <Activity size={18} /><span>Reports & analytics</span>
          </NavLink>
          <NavLink to="/services/devices" className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`} onClick={closeMobile}>
            <ShieldCheck size={18} /><span>IoT devices</span>
          </NavLink>
          {user?.permissions?.includes("users:read") && (
            <NavLink to="/users" className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`} onClick={closeMobile}>
              <UsersRound size={18} /><span>User management</span>
            </NavLink>
          )}
          {user?.permissions?.includes("settings:read") && (
            <NavLink to="/services/settings" className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`} onClick={closeMobile}>
              <Settings2 size={18} /><span>System settings</span>
            </NavLink>
          )}
          <div className="nav-section-label">INJIBARA</div>
          <NavLink to="/settings" className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`} onClick={closeMobile}>
            <Settings2 size={18} /><span>Preferences</span>
          </NavLink>
        </nav>

        <div className="sidebar-footnote">
          <span className="footnote-icon"><Building2 size={16} /></span>
          <span><strong>Injibara City Administration</strong><small>Amhara Region · Ethiopia</small></span>
        </div>
      </aside>

      <section className="main-stage">
        <header className="top-header">
          <div className="header-leading">
            <button className="mobile-menu" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={21} /></button>
            <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{location.pathname === "/" ? "Overview" : location.pathname.split("/").filter(Boolean).at(-1)?.replaceAll("-", " ")}</strong></div>
          </div>
          <div className="header-actions">
          <Link to="/services/notifications" className="header-icon-button" aria-label="Notifications"><Bell size={18} /></Link>
            <span className="header-divider" />
            {user ? (
              <div className="profile-menu-wrap">
                <button className="profile-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>
                  <span className="profile-avatar">{user.avatarUrl ? <img src={user.avatarUrl} alt="" /> : user.fullName?.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase()}</span>
                  <span className="profile-text"><strong>{user.fullName}</strong><small>{user.role?.replaceAll("_", " ")}</small></span>
                  <ChevronRight className={`profile-chevron ${menuOpen ? "profile-chevron-open" : ""}`} size={15} />
                </button>
                {menuOpen && <div className="profile-popover"><div className="popover-email">{user.email}</div><Link to="/profile" onClick={() => setMenuOpen(false)}><UsersRound size={16} /> My profile</Link><button onClick={handleSignOut}><LogOut size={16} /> Sign out</button></div>}
              </div>
            ) : <Link className="sign-in-link" to="/login">Sign in <ChevronRight size={15} /></Link>}
          </div>
        </header>
        <main className="page-stage"><Outlet /></main>
        <footer className="system-footer"><span>Injibara Smart City Management Information System</span><span>Service operations workspace</span></footer>
      </section>
    </div>
  );
}
