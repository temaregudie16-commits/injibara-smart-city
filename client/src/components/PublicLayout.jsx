import { Link, NavLink, Outlet } from "react-router-dom";

import {
  Activity,
  ArrowUpRight,
  CarFront,
  ChevronDown,
  Droplets,
  Leaf,
  Lightbulb,
  Menu,
  RadioTower,
  X,
  Zap,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaTelegram,
  FaLinkedinIn,
  FaXTwitter,
  FaGithub,
} from "react-icons/fa6";

import { useState } from "react";
import { useAuth } from "../auth/useAuth.js";

const COPYRIGHT_YEAR = new Date().getFullYear();

const CONTACT_EMAIL = "temaregudie16@gmail.com";
const CONTACT_PHONE = "+251919468741";

// PUBLIC SERVICE AREAS
const publicServices = [
  { key: "traffic", label: "Traffic management", icon: CarFront },
  { key: "waste", label: "Waste services", icon: RadioTower },
  { key: "streetlights", label: "Street lighting", icon: Lightbulb },
  { key: "water", label: "Water supply", icon: Droplets },
  { key: "electricity", label: "Electricity", icon: Zap },
  { key: "environment", label: "Environment", icon: Leaf },
];

// SOCIAL MEDIA LINKS
// Replace null with official profile URLs when available.
const socialLinks = [
  {
    name: "Facebook",
    icon: FaFacebookF,
    url: null,
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    url: null,
  },
  {
    name: "YouTube",
    icon: FaYoutube,
    url: null,
  },
  {
    name: "TikTok",
    icon: FaTiktok,
    url: null,
  },
  {
    name: "Telegram",
    icon: FaTelegram,
    url: "https://t.me/dibekulu12",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    url: "https://www.linkedin.com/in/temare-software/",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    url: "https://github.com/temaregudie16",
  },
  {
    name: "X",
    icon: FaXTwitter,
    url: null,
  },
];

export default function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const { user } = useAuth();

  // CLOSE MOBILE MENU
  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <div className="public-shell">
      {/* =================================
          HEADER AND BRAND
      ================================== */}
      <header className="public-header">
        <Link className="public-brand" to="/" onClick={closeMenu}>
          <span className="public-brand-mark">
            <img
              src="/images/injibara-city-logo.png"
              alt="Injibara City Administration Logo"
            />
          </span>

          <span>
            <strong>INJIBARA</strong>
            <small>SMART CITY</small>
          </span>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="public-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* NAVIGATION */}
        <nav
          className={`public-nav ${menuOpen ? "public-nav-open" : ""}`}
          aria-label="Public navigation"
        >
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          {/* SERVICES DROPDOWN */}
          <div
            className={`public-services-menu ${
              servicesOpen ? "public-services-menu-open" : ""
            }`}
          >
            <button
              type="button"
              className="public-services-toggle"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              Services
              <ChevronDown size={14} />
            </button>

            {servicesOpen && (
              <div className="public-services-dropdown">
                {publicServices.map(({ key, label, icon: Icon }) => (
                  <Link
                    key={key}
                    to={user ? `/services/${key}` : "/login"}
                    state={!user ? { from: `/services/${key}` } : undefined}
                    onClick={closeMenu}
                  >
                    <Icon size={16} />

                    <span>{label}</span>

                    <ArrowUpRight size={13} />
                  </Link>
                ))}

                <Link
                  className="public-services-all"
                  to="/#services"
                  onClick={closeMenu}
                >
                  View all service areas
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            )}
          </div>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/demo" onClick={closeMenu}>
            Demo
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          {/* AUTHENTICATION LINKS */}
          {user ? (
            <Link
              className="public-nav-portal"
              to="/dashboard"
              onClick={closeMenu}
            >
              Open workspace
              <ArrowUpRight size={15} />
            </Link>
          ) : (
            <>
              <Link
                className="public-nav-login"
                to="/login"
                onClick={closeMenu}
              >
                Sign in
              </Link>

              <Link
                className="public-nav-portal"
                to="/register"
                onClick={closeMenu}
              >
                Citizen account
                <ArrowUpRight size={15} />
              </Link>
            </>
          )}
        </nav>
      </header>

      {/* =================================
          MAIN PAGE CONTENT
      ================================== */}
      <main className="public-main">
        <Outlet />
      </main>

      {/* =================================
          PROFESSIONAL FOOTER
      ================================== */}
      <footer className="public-footer">
        <div className="public-footer-top">
          {/* BRAND INFORMATION */}
          <Link className="public-footer-brand" to="/">
            <span className="public-brand-mark">
              <Activity size={20} />
            </span>

            <span>
              <strong>INJIBARA SMART CITY</strong>

              <small>City Administration · Amhara Region, Ethiopia</small>
            </span>
          </Link>

          {/* CONTACT INFORMATION */}
          <div className="public-footer-contact">
            <h3>Contact information</h3>

            <a href={`mailto:${CONTACT_EMAIL}`}>
              <Mail size={17} />
              <span>{CONTACT_EMAIL}</span>
            </a>

            <a href={`tel:${CONTACT_PHONE}`}>
              <Phone size={17} />
              <span>+251 919 468 741</span>
            </a>

            <div className="public-footer-location">
              <MapPin size={17} />

              <span>Injibara, Amhara Region, Ethiopia</span>
            </div>
          </div>

          {/* QUICK NAVIGATION */}
          <div className="public-footer-navigation">
            <h3>Quick links</h3>

            <Link to="/about">About the platform</Link>

            <Link to="/demo">Demo</Link>

            <Link to="/contact">Contact</Link>

            <Link to="/login">Sign in</Link>
          </div>

          {/* SOCIAL MEDIA */}
          <div className="public-footer-social">
            <h3>Connect with us</h3>

            <div className="public-social-icons">
              {socialLinks.map(({ name, icon: Icon, url }) =>
                url ? (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    title={name}
                  >
                    <Icon size={19} />
                  </a>
                ) : (
                  <span
                    key={name}
                    className="public-social-icon-disabled"
                    aria-label={`${name} official page link coming soon`}
                    title={`${name} official page link coming soon`}
                  >
                    <Icon size={19} />
                  </span>
                ),
              )}
            </div>

            <p>
              Follow our digital community and stay connected with Injibara
              Smart City.
            </p>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="public-footer-bottom">
          <span>
            © {COPYRIGHT_YEAR} Injibara City Administration. All rights
            reserved.
          </span>

          <span>Building a smarter, connected Injibara.</span>
        </div>
      </footer>
    </div>
  );
}
