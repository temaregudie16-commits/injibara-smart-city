import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  CarFront,
  Droplets,
  Gauge,
  Leaf,
  Lightbulb,
  MapPin,
  RadioTower,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
  Recycle,
  Building2,
  BarChart3,
  Database,
  ClipboardList,
  CheckCircle2,
  Network,
  Cloud,
} from "lucide-react";

import { useAuth } from "../auth/useAuth.js";
import YouTubeVideo from "../components/YouTubeVideo.jsx";

// ==========================================
// HERO AND CITY SERVICE IMAGES
// ==========================================

const heroTown = "/images/injibara-profile.webp";

const traffic = "/images/traffic.webp";
const waste = "/images/waste-management.webp";
const streetlights = "/images/street-light.webp";
const water = "/images/water-management.webp";
const electricity = "/images/electricity.webp";
const environment = "/images/environment.webp";

// ==========================================
// CITY SERVICE AREAS
// ==========================================

const serviceAreas = [
  {
    key: "traffic",
    name: "Traffic Management",
    description:
      "Coordinate mobility information and support better transport planning across the city.",
    icon: CarFront,
    image: traffic,
    tag: "MOBILITY",
    number: "01",
  },
  {
    key: "waste",
    name: "Waste Management",
    description:
      "Support waste collection planning, monitoring, and cleaner neighbourhoods.",
    icon: Recycle,
    image: waste,
    tag: "SANITATION",
    number: "02",
  },
  {
    key: "streetlights",
    name: "Smart Street Lighting",
    description:
      "Organise public lighting assets and improve maintenance coordination.",
    icon: Lightbulb,
    image: streetlights,
    tag: "INFRASTRUCTURE",
    number: "03",
  },
  {
    key: "water",
    name: "Water Supply",
    description:
      "Bring water service records and monitoring information into one view.",
    icon: Droplets,
    image: water,
    tag: "UTILITIES",
    number: "04",
  },
  {
    key: "electricity",
    name: "Electricity",
    description:
      "Organise energy service information and electricity infrastructure records.",
    icon: Zap,
    image: electricity,
    tag: "ENERGY",
    number: "05",
  },
  {
    key: "environment",
    name: "Environment",
    description:
      "Review environmental observations and support sustainable city planning.",
    icon: Leaf,
    image: environment,
    tag: "SUSTAINABILITY",
    number: "06",
  },
];

// ==========================================
// PLATFORM FEATURES
// ==========================================

const platformFeatures = [
  {
    icon: Gauge,
    title: "Central City Dashboard",
    text: "A shared operational view that helps authorised city teams review service information.",
    link: "/dashboard",
    label: "Open Dashboard",
    color: "#1677E8",
    background: "#E5F1FF",
  },
  {
    icon: RadioTower,
    title: "IoT-Ready Architecture",
    text: "A foundation for connecting verified sensor readings and smart city devices.",
    link: "/services/environment",
    label: "Explore IoT Services",
    color: "#159957",
    background: "#E5F8ED",
  },
  {
    icon: Users,
    title: "Citizen Engagement",
    text: "Digital access for residents to connect with available city services.",
    link: "/contact",
    label: "Contact the City",
    color: "#8B45D5",
    background: "#F3E9FF",
  },
  {
    icon: BarChart3,
    title: "Reports and Insights",
    text: "Organised service information to support monitoring, evaluation, and planning.",
    link: "/dashboard",
    label: "Explore Workspace",
    color: "#DB861B",
    background: "#FFF1DF",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access",
    text: "Workspace access is organised according to assigned user roles and permissions.",
    link: "/about",
    label: "Learn About Security",
    color: "#D94363",
    background: "#FFE9ED",
  },
  {
    icon: Activity,
    title: "Connected Services",
    text: "Multiple municipal service areas are brought together in one digital platform.",
    link: "/#services",
    label: "Explore City Services",
    color: "#078C9D",
    background: "#DFF7F8",
  },
];

// ==========================================
// HOW THE PLATFORM WORKS
// ==========================================

const platformSteps = [
  {
    number: "01",
    icon: Database,
    title: "Collect Information",
    description:
      "Organise service records and prepare information from relevant municipal sources.",
    link: "/#services",
    color: "#1677E8",
  },
  {
    number: "02",
    icon: Network,
    title: "Connect Services",
    description:
      "Bring different city service areas together through a shared digital platform.",
    link: "/#services",
    color: "#159957",
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Monitor and Review",
    description:
      "Give authorised teams a clearer view of service information and operational reports.",
    link: "/dashboard",
    color: "#8B45D5",
  },
  {
    number: "04",
    icon: ClipboardList,
    title: "Support Action",
    description:
      "Use organised information to support coordination, planning, and service improvement.",
    link: "/about",
    color: "#DB861B",
  },
];

// ==========================================
// MAIN HOMEPAGE COMPONENT
// ==========================================

export default function PublicHomePage() {
  const { user } = useAuth();

  // ========================================
  // HERO ANIMATION STATE
  // ========================================

  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setHeroVisible(true);
    }, 300);

    return () => window.clearTimeout(timer);
  }, []);

  // ========================================
  // GPS LOCATION STATE
  // ========================================

  const [gpsLocation, setGpsLocation] = useState(null);

  const [gpsMessage, setGpsMessage] = useState(
    "Click below to share your current location.",
  );

  const [gpsLoading, setGpsLoading] = useState(false);

  // ========================================
  // GET CURRENT GPS LOCATION
  // ========================================

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setGpsMessage("GPS location is not supported by this browser.");
      return;
    }

    setGpsLoading(true);
    setGpsLocation(null);
    setGpsMessage("Finding your location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGpsLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setGpsMessage("Your current location was found successfully.");
        setGpsLoading(false);
      },
      (error) => {
        if (error.code === 1) {
          setGpsMessage(
            "Location permission was denied. Please allow location access in your browser.",
          );
        } else if (error.code === 2) {
          setGpsMessage("Your location is currently unavailable.");
        } else if (error.code === 3) {
          setGpsMessage("Location request timed out. Please try again.");
        } else {
          setGpsMessage("Unable to get your location. Please try again.");
        }

        setGpsLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      },
    );
  };

  const workspacePath = user ? "/dashboard" : "/login";

  return (
    <div className="public-home homepage-pro">
      {/* ====================================
          ANIMATED CENTERED HERO
      ==================================== */}

      <section className="home-pro-hero home-pro-hero-fullscreen home-pro-hero-centered">
        <div className="home-pro-fullscreen-background">
          <img
            src={heroTown}
            alt="Injibara town in the Amhara Region of Ethiopia"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="home-pro-fullscreen-overlay" />

        <div
          className={`home-pro-fullscreen-content home-pro-centered-content ${
            heroVisible ? "hero-started" : ""
          }`}
        >
          <div className="home-pro-eyebrow home-pro-centered-eyebrow hero-step hero-step-1">
            <Sparkles size={17} />
            <span>INJIBARA CITY ADMINISTRATION</span>
          </div>

          <p className="home-pro-welcome home-pro-centered-welcome hero-step hero-step-2">
            Welcome to
          </p>

          <h1 className="home-pro-centered-title hero-step hero-step-3">
            Injibara <span>Smart City</span>
          </h1>

          <h2 className="home-pro-centered-slogan hero-step hero-step-4">
            Building a smarter and more connected city.
          </h2>

          <p className="home-pro-description home-pro-centered-description hero-step hero-step-5">
            A digital platform designed to bring municipal services, city
            information, and citizen support together. Discover how technology
            can support better coordination, stronger infrastructure, and
            sustainable urban development in Injibara.
          </p>

          <div className="home-pro-actions home-pro-centered-actions hero-step hero-step-6">
            <a className="home-pro-primary" href="#services">
              Explore City Services
              <ArrowRight size={19} />
            </a>

            <Link className="home-pro-secondary" to="/about">
              Discover the Platform
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="home-pro-trust home-pro-centered-trust hero-step hero-step-7">
            <span>
              <ShieldCheck size={18} />
              Role-based digital access
            </span>

            <span>
              <RadioTower size={18} />
              Connected service areas
            </span>
          </div>

          <a
            href="#home-introduction"
            className="home-pro-scroll-indicator"
            aria-label="Scroll to introduction"
          >
            <span>DISCOVER MORE</span>
            <span className="home-pro-scroll-line" />
          </a>
        </div>
      </section>

      {/* ====================================
          INTRODUCTION
      ==================================== */}

      <section id="home-introduction" className="home-pro-intro">
        <div className="home-pro-intro-label">
          <span />
          ONE PLATFORM. CONNECTED CITY SERVICES.
        </div>

        <div className="home-pro-intro-grid">
          <div className="home-pro-intro-title">
            <h2>
              A clearer picture of the city.
              <span> Better decisions for tomorrow.</span>
            </h2>

            <div className="home-pro-intro-decoration">
              <span />
              <span />
              <span />
            </div>
          </div>

          <div className="home-pro-intro-content">
            <p>
              The Injibara Smart City Management Information System (SCMIS) is
              designed to support the city administration through a unified
              digital workspace for municipal service areas and citizen support.
            </p>

            <p>
              By organising service information in one place, the platform
              provides a foundation for improved coordination, monitoring,
              reporting, and future IoT integration.
            </p>

            <Link to="/about" className="home-pro-text-link">
              Learn about our vision
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================
          PLATFORM OVERVIEW
      ==================================== */}

      <section className="home-pro-overview">
        <Link to="/#services" className="home-pro-overview-card overview-blue">
          <div className="home-pro-overview-icon">
            <Building2 size={25} />
          </div>

          <strong>06</strong>
          <span>Core city service areas</span>

          <small>
            Explore our services
            <ArrowRight size={14} />
          </small>
        </Link>

        <Link to="/about" className="home-pro-overview-card overview-green">
          <div className="home-pro-overview-icon">
            <ShieldCheck size={25} />
          </div>

          <strong>Secure</strong>
          <span>Role-based workspace access</span>

          <small>
            Learn about security
            <ArrowRight size={14} />
          </small>
        </Link>

        <Link
          to="/#services"
          className="home-pro-overview-card overview-purple"
        >
          <div className="home-pro-overview-icon">
            <Network size={25} />
          </div>

          <strong>Connected</strong>
          <span>Unified service information</span>

          <small>
            Discover the services
            <ArrowRight size={14} />
          </small>
        </Link>

        <Link to="/about" className="home-pro-overview-card overview-orange">
          <div className="home-pro-overview-icon">
            <Cloud size={25} />
          </div>

          <strong>Cloud-ready</strong>
          <span>Foundation for connected systems</span>

          <small>
            Explore our vision
            <ArrowRight size={14} />
          </small>
        </Link>
      </section>

      {/* ====================================
          VIDEO SECTION
      ==================================== */}

      <YouTubeVideo
        title="Discover the Vision for a Smarter Injibara"
        description="Explore the ideas and technology behind connected city services and a smarter urban future."
      />

      {/* ====================================
          CITY SERVICES
      ==================================== */}

      <section id="services" className="home-pro-services">
        <div className="home-pro-section-heading">
          <div>
            <div className="home-pro-eyebrow home-pro-dark-eyebrow">
              OUR CITY SERVICE AREAS
            </div>

            <h2>
              One platform.
              <span> Six essential service areas.</span>
            </h2>

            <p>
              Explore the municipal domains supported by the Injibara Smart City
              platform.
            </p>
          </div>

          <Link to="/about" className="home-pro-view-link">
            Explore the platform
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="home-pro-service-grid">
          {serviceAreas.map(
            ({ key, name, description, icon: Icon, image, tag, number }) => (
              <Link
                to={user ? `/services/${key}` : "/login"}
                state={!user ? { from: `/services/${key}` } : undefined}
                className="home-pro-service-card"
                key={key}
              >
                <div className="home-pro-service-image">
                  <img src={image} alt={name} loading="lazy" decoding="async" />

                  <span className="home-pro-service-number">{number}</span>

                  <span className="home-pro-service-icon">
                    <Icon size={20} />
                  </span>
                </div>

                <div className="home-pro-service-content">
                  <small>{tag}</small>

                  <h3>{name}</h3>

                  <p>{description}</p>

                  <span className="home-pro-service-link">
                    {user ? "Open service" : "Sign in to access"}
                    <ArrowRight size={15} />
                  </span>
                </div>
              </Link>
            ),
          )}
        </div>
      </section>

      {/* ====================================
          HOW THE PLATFORM WORKS
      ==================================== */}

      <section className="home-pro-process">
        <div className="home-pro-process-heading">
          <div className="home-pro-eyebrow">FROM INFORMATION TO ACTION</div>

          <h2>How the platform works</h2>

          <p>
            A structured approach to organising city information and supporting
            municipal service coordination.
          </p>
        </div>

        <div className="home-pro-process-grid">
          {platformSteps.map(
            ({ number, icon: Icon, title, description, link }, index) => (
              <Link
                to={index === 2 ? workspacePath : link}
                className={`home-pro-process-card process-color-${index + 1}`}
                key={number}
              >
                <div className="home-pro-process-top">
                  <span>{number}</span>
                  <Icon size={27} />
                </div>

                <h3>{title}</h3>

                <p>{description}</p>

                <div className="home-pro-process-link">
                  Learn more
                  <ArrowRight size={16} />
                </div>
              </Link>
            ),
          )}
        </div>
      </section>

      {/* ====================================
          PLATFORM FEATURES
      ==================================== */}

      <section className="home-pro-features">
        <div className="home-pro-section-heading">
          <div>
            <div className="home-pro-eyebrow home-pro-dark-eyebrow">
              A PRACTICAL DIGITAL FOUNDATION
            </div>

            <h2>
              Technology designed for
              <span> better city coordination.</span>
            </h2>

            <p>
              Practical digital capabilities to support city teams, municipal
              information, and resident services.
            </p>
          </div>
        </div>

        <div className="home-pro-feature-grid">
          {platformFeatures.map(
            ({ icon: Icon, title, text, link, label, color, background }) => (
              <article className="home-pro-feature-card" key={title}>
                <span
                  className="home-pro-feature-icon"
                  style={{
                    color,
                    backgroundColor: background,
                  }}
                >
                  <Icon size={23} />
                </span>

                <h3>{title}</h3>

                <p>{text}</p>

                <Link
                  to={
                    link === "/dashboard"
                      ? workspacePath
                      : link === "/services/environment"
                        ? user
                          ? link
                          : "/login"
                        : link
                  }
                  className="home-pro-feature-link"
                >
                  {label}
                  <ArrowRight size={16} />
                </Link>
              </article>
            ),
          )}
        </div>
      </section>

      {/* ====================================
          COMMUNITY SECTION
      ==================================== */}

      <section className="home-pro-community">
        <div className="home-pro-community-visual">
          <img
            src={heroTown}
            alt="Injibara town and its community"
            loading="lazy"
            decoding="async"
          />

          <div className="home-pro-community-overlay">
            <span>OUR SHARED FUTURE</span>
            <strong>A better-connected Injibara.</strong>
          </div>
        </div>

        <div className="home-pro-community-content">
          <div className="home-pro-eyebrow home-pro-dark-eyebrow">
            PEOPLE. SERVICES. TECHNOLOGY.
          </div>

          <h2>
            Better coordination begins with
            <span> working together.</span>
          </h2>

          <p>
            City services work best when information is organised,
            responsibilities are clear, and the right people can access the
            tools they need.
          </p>

          <div className="home-pro-community-points">
            <div>
              <CheckCircle2 size={19} />
              <span>Support authorised municipal teams.</span>
            </div>

            <div>
              <CheckCircle2 size={19} />
              <span>Organise service information centrally.</span>
            </div>

            <div>
              <CheckCircle2 size={19} />
              <span>Provide a foundation for future smart services.</span>
            </div>
          </div>

          <Link to="/about" className="home-pro-primary">
            Learn More
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* ====================================
          FINAL CALL TO ACTION
      ==================================== */}

      <section className="home-pro-cta">
        <div className="home-pro-cta-decoration">
          <Building2 size={115} />
        </div>

        <div className="home-pro-cta-content">
          <div className="home-pro-eyebrow">INJIBARA SMART CITY PLATFORM</div>

          <h2>Together, let's build a smarter urban future.</h2>

          <p>
            Access the digital workspace and explore the services available
            through the Injibara Smart City platform.
          </p>

          <div className="home-pro-cta-actions">
            <Link to={workspacePath} className="home-pro-cta-button">
              {user ? "Open workspace" : "Access the platform"}
              <ArrowUpRight size={17} />
            </Link>

            <Link to="/contact" className="home-pro-cta-contact">
              Contact us
            </Link>
          </div>
        </div>
      </section>

      {/* ====================================
          GPS LOCATION SECTION
      ==================================== */}

      <section className="home-pro-gps" aria-labelledby="home-pro-gps-title">
        <div className="home-pro-gps-content">
          <span className="home-pro-gps-label">
            <MapPin size={17} />
            EXPLORE YOUR LOCATION
          </span>

          <h2 id="home-pro-gps-title">
            Find your place in <span>Injibara.</span>
          </h2>

          <p>
            Use your device location to identify your current position and view
            it on the map. Your location is requested only when you press the
            button below.
          </p>

          <button
            type="button"
            className="home-pro-gps-button"
            onClick={handleGetLocation}
            disabled={gpsLoading}
          >
            <MapPin size={18} />
            {gpsLoading ? "Finding your location..." : "Get My GPS Location"}
          </button>

          <p className="home-pro-gps-message" aria-live="polite">
            {gpsMessage}
          </p>

          {gpsLocation && (
            <div className="home-pro-gps-result">
              <div className="home-pro-gps-coordinates">
                <p>
                  <strong>Latitude:</strong> {gpsLocation.latitude.toFixed(6)}
                </p>

                <p>
                  <strong>Longitude:</strong> {gpsLocation.longitude.toFixed(6)}
                </p>
              </div>

              <a
                href={`https://www.google.com/maps?q=${gpsLocation.latitude},${gpsLocation.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open location in Google Maps
                <ArrowUpRight size={16} />
              </a>

              <iframe
                title="Map showing your current GPS location"
                src={`https://www.google.com/maps?q=${gpsLocation.latitude},${gpsLocation.longitude}&z=15&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
