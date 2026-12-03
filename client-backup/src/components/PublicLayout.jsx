import { Link, NavLink, Outlet } from "react-router-dom";
import { Activity, ArrowUpRight, CarFront, ChevronDown, Droplets, Leaf, Lightbulb, Menu, RadioTower, X, Zap } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../auth/useAuth.js";

const COPYRIGHT_YEAR = new Date().getFullYear();
const publicServices = [
  { key: "traffic", label: "Traffic management", icon: CarFront },
  { key: "waste", label: "Waste services", icon: RadioTower },
  { key: "streetlights", label: "Street lighting", icon: Lightbulb },
  { key: "water", label: "Water supply", icon: Droplets },
  { key: "electricity", label: "Electricity", icon: Zap },
  { key: "environment", label: "Environment", icon: Leaf },
];

export default function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="public-shell">
      <header className="public-header">
        <Link className="public-brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="public-brand-mark"><Activity size={20} /></span>
          <span><strong>INJIBARA</strong><small>SMART CITY</small></span>
        </Link>
        <button className="public-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        <nav className={`public-nav ${menuOpen ? "public-nav-open" : ""}`} aria-label="Public navigation">
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
          <div className={`public-services-menu ${servicesOpen ? "public-services-menu-open" : ""}`}>
            <button type="button" className="public-services-toggle" aria-expanded={servicesOpen} onClick={() => setServicesOpen(!servicesOpen)}>Services <ChevronDown size={14} /></button>
            {servicesOpen && <div className="public-services-dropdown">{publicServices.map(({ key, label, icon: Icon }) => <Link key={key} to={user ? `/services/${key}` : "/login"} state={!user ? { from: `/services/${key}` } : undefined} onClick={() => { setServicesOpen(false); setMenuOpen(false); }}><Icon size={16} /><span>{label}</span><ArrowUpRight size={13} /></Link>)}<Link className="public-services-all" to="/#services" onClick={() => { setServicesOpen(false); setMenuOpen(false); }}>View all service areas <ArrowUpRight size={13} /></Link></div>}
          </div>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
          {user ? <Link className="public-nav-portal" to="/dashboard" onClick={() => setMenuOpen(false)}>Open workspace <ArrowUpRight size={15} /></Link> : <><Link className="public-nav-login" to="/login" onClick={() => setMenuOpen(false)}>Sign in</Link><Link className="public-nav-portal" to="/register" onClick={() => setMenuOpen(false)}>Citizen account <ArrowUpRight size={15} /></Link></>}
        </nav>
      </header>
      <main className="public-main"><Outlet /></main>
      <footer className="public-footer"><Link className="public-footer-brand" to="/"><span className="public-brand-mark"><Activity size={17} /></span><span><strong>INJIBARA SMART CITY</strong><small>City Administration · Amhara Region, Ethiopia</small></span></Link><div className="public-footer-links"><Link to="/about">About the platform</Link><Link to="/contact">Contact</Link><Link to="/login">Sign in</Link></div><span className="public-copyright">© {COPYRIGHT_YEAR} Injibara City Administration</span></footer>
    </div>
  );
}
