import { useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Activity, Bell, Building2, CarFront, ChevronRight, Droplets, Gauge,
  Leaf, Lightbulb, LogOut, Mail, Menu, MessageSquareText, Settings2,
  ShieldCheck, UsersRound, X, Zap,
} from "lucide-react";
import { useAuth } from "../auth/useAuth.js";

const serviceLinks = [
  { key: "traffic", label: "Traffic", permission: "traffic:read", icon: CarFront },
  { key: "waste", label: "Waste", permission: "waste:read", icon: Building2 },
  { key: "streetlights", label: "Streetlights", permission: "streetlights:read", icon: Lightbulb },
  { key: "water", label: "Water", permission: "water:read", icon: Droplets },
  { key: "electricity", label: "Electricity", permission: "electricity:read", icon: Zap },
  { key: "environment", label: "Environment", permission: "environment:read", icon: Leaf },
];

const operationLinks = [
  { key: "complaints", label: "Complaints", permission: "complaints:read", icon: MessageSquareText },
  { key: "reports", label: "Reports", permission: "reports:read", icon: Activity },
  { key: "devices", label: "IoT Devices", permission: "devices:read", icon: ShieldCheck },
];

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const permissions = Array.isArray(user?.permissions) ? user.permissions : [];
  // Sidebar visibility is shared by all authenticated roles.
  // Backend authorization remains responsible for protecting data and actions.
  const canAccess = () => true;

  const visibleServices = serviceLinks.filter((item) => canAccess(item.permission));
  const visibleOperations = operationLinks.filter((item) => canAccess(item.permission));
  const isActiveService = location.pathname.startsWith("/services/");

  const closeMobile = () => setMobileOpen(false);

  async function handleSignOut() {
    await signOut();
    setMenuOpen(false);
    closeMobile();
    navigate("/");
  }

  return (
    <div className="system-shell">
      {mobileOpen && (
        <button className="nav-scrim" aria-label="Close navigation" onClick={closeMobile} />
      )}

      <aside className={`side-rail ${mobileOpen ? "side-rail-open" : ""}`}>
        <div className="brand-lockup">
          <Link className="brand-home" to="/dashboard" onClick={closeMobile}>
            <span className="brand-symbol"><Activity size={21} strokeWidth={2.4} /></span>
            <span className="brand-copy">
              <strong>INJIBARA</strong>
              <small>SMART CITY</small>
            </span>
          </Link>
          <button
            className="mobile-close"
            type="button"
            aria-label="Close menu"
            onClick={closeMobile}
          >
            <X size={19} />
          </button>
        </div>

        <div className="workspace-label">CITY ADMINISTRATION</div>

        <nav className="main-navigation" aria-label="Main navigation">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            onClick={closeMobile}
          >
            <Gauge size={18} />
            <span>Overview</span>
          </NavLink>

          {visibleServices.length > 0 && (
            <>
              <div className={`nav-section-label ${isActiveService ? "nav-section-current" : ""}`}>
                MUNICIPAL SERVICES
              </div>
              {visibleServices.map(({ key, label, icon: Icon }) => (
                <NavLink
                  key={key}
                  to={`/services/${key}`}
                  className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
                  onClick={closeMobile}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                  <ChevronRight className="nav-chevron" size={14} />
                </NavLink>
              ))}
            </>
          )}

          {visibleOperations.length > 0 && (
            <>
              <div className="nav-section-label">SERVICE OPERATIONS</div>
              {visibleOperations.map(({ key, label, icon: Icon }) => (
                <NavLink
                  key={key}
                  to={`/services/${key}`}
                  className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
                  onClick={closeMobile}
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </>
          )}

          {canAccess("notifications:read") && (
            <NavLink
              to="/services/notifications"
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
              onClick={closeMobile}
            >
              <Bell size={18} />
              <span>Alerts</span>
            </NavLink>
          )}

          {canAccess("contacts:read") && (
            <NavLink
              to="/contact-messages"
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
              onClick={closeMobile}
            >
              <Mail size={18} />
              <span>Messages</span>
            </NavLink>
          )}

          {canAccess("users:read") && (
            <NavLink
              to="/users"
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
              onClick={closeMobile}
            >
              <UsersRound size={18} />
              <span>Users</span>
            </NavLink>
          )}

          {canAccess("settings:read") && (
            <NavLink
              to="/services/settings"
              className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
              onClick={closeMobile}
            >
              <Settings2 size={18} />
              <span>System</span>
            </NavLink>
          )}

          <div className="nav-section-label">ACCOUNT & PREFERENCES</div>
          <NavLink
            to="/settings"
            className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}
            onClick={closeMobile}
          >
            <Settings2 size={18} />
            <span>Preferences</span>
          </NavLink>
        </nav>

        <div className="sidebar-footnote">
          <span className="footnote-icon"><Building2 size={16} /></span>
          <span>
            <strong>Injibara City Administration</strong>
            <small>Amhara Region - Ethiopia</small>
          </span>
        </div>
      </aside>

      <section className="main-stage">
        <header className="top-header">
          <div className="header-leading">
            <button
              className="mobile-menu"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={21} />
            </button>
            <div className="breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={14} />
              <strong>
                {location.pathname === "/dashboard"
                  ? "Overview"
                  : location.pathname.split("/").filter(Boolean).at(-1)?.replaceAll("-", " ")}
              </strong>
            </div>
          </div>

          <div className="header-actions">
            {canAccess("notifications:read") && (
              <Link
                to="/services/notifications"
                className="header-icon-button"
                aria-label="Alerts"
              >
                <Bell size={18} />
              </Link>
            )}
            <span className="header-divider" />

            {user ? (
              <div className="profile-menu-wrap">
                <button
                  className="profile-trigger"
                  onClick={() => setMenuOpen(!menuOpen)}
                  aria-expanded={menuOpen}
                >
                  <span className="profile-avatar">
                    {user.avatarUrl ? (
                      <img src={user.avatarUrl} alt="" />
                    ) : (
                      user.fullName?.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase()
                    )}
                  </span>
                  <span className="profile-text">
                    <strong>{user.fullName}</strong>
                    <small>{user.role?.replaceAll("_", " ")}</small>
                  </span>
                  <ChevronRight
                    className={`profile-chevron ${menuOpen ? "profile-chevron-open" : ""}`}
                    size={15}
                  />
                </button>

                {menuOpen && (
                  <div className="profile-popover">
                    <div className="popover-email">{user.email}</div>
                    <Link to="/profile" onClick={() => setMenuOpen(false)}>
                      <UsersRound size={16} /> My Account
                    </Link>
                    <button onClick={handleSignOut}>
                      <LogOut size={16} /> Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link className="sign-in-link" to="/login">
                Sign in <ChevronRight size={15} />
              </Link>
            )}
          </div>
        </header>

        <main className="page-stage"><Outlet /></main>

        <footer className="system-footer">
          <span>Injibara Smart City Management Information System</span>
          <span>Municipal Digital Services Platform</span>
        </footer>
      </section>
    </div>
  );
}

