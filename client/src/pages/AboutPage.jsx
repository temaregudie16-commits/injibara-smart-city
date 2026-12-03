import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  HeartHandshake,
  Layers3,
  RadioTower,
  ShieldCheck,
  GraduationCap,
  Landmark,
  MapPin,
  Sparkles,
  Globe2,
  Target,
  CheckCircle2,
  Activity,
  CarFront,
  Droplets,
  Lightbulb,
  Leaf,
  Users,
  Hospital,
  Hotel,
} from "lucide-react";

import YouTubeVideo from "../components/YouTubeVideo.jsx";
import "../styles/about-page.css";

const aboutTown = "/images/injibara.webp";

// ALL EIGHT CITY AND COMMUNITY IMAGES
const localHighlights = [
  {
    number: "01",
    title: "Discover Injibara",
    description:
      "Explore Injibara, its community, urban environment, and development opportunities.",
    image: "/images/injibara.webp",
    icon: Landmark,
  },
  {
    number: "02",
    title: "Healthcare Services",
    description:
      "Support accessible healthcare services and better coordination of health facilities.",
    image: "/images/hospital.webp",
    icon: Hospital,
  },
  {
    number: "03",
    title: "Hospitality & Accommodation",
    description:
      "Discover hospitality facilities that contribute to visitor services and local development.",
    image: "/images/hotel-profile.webp",
    icon: HeartHandshake,
  },
  {
    number: "04",
    title: "Hotels & Tourism",
    description:
      "Highlight accommodation, tourism opportunities, and the services available to visitors.",
    image: "/images/hotel.webp",
    icon: Hotel,
  },
  {
    number: "05",
    title: "Historical Heritage",
    description:
      "Explore the history, heritage, and important historical places that contribute to Injibara's identity.",
    image: "/images/injibara-ancient.webp",
    icon: Landmark,
  },
  {
    number: "06",
    title: "Culture and Landmarks",
    description:
      "Discover cultural landmarks and places that represent the community's traditions and heritage.",
    image: "/images/injibara-church.webp",
    icon: Building2,
  },
  {
    number: "07",
    title: "City Profile",
    description:
      "Learn about Injibara's urban environment, community, and local development.",
    image: "/images/injibara-profile.webp",
    icon: MapPin,
  },
  {
    number: "08",
    title: "Education and Innovation",
    description:
      "Discover the educational environment and academic contribution of Injibara University.",
    image: "/images/inu-internal.webp",
    icon: GraduationCap,
  },
];

const purposes = [
  {
    number: "01",
    title: "Our Vision",
    description:
      "To contribute to a connected, sustainable, inclusive, and technology-enabled Injibara through smart urban management.",
    icon: Target,
  },
  {
    number: "02",
    title: "Our Mission",
    description:
      "To support efficient city administration by connecting urban services, improving information management, and enabling informed decisions.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Our Commitment",
    description:
      "To promote transparency, service quality, responsible technology use, and meaningful community participation.",
    icon: ShieldCheck,
  },
];

const principles = [
  {
    number: "01",
    title: "Connected Services",
    description:
      "Bring essential city services together through a unified platform that supports coordination and information sharing.",
    icon: RadioTower,
  },
  {
    number: "02",
    title: "People First",
    description:
      "Put residents and public service needs at the center of digital transformation and city administration.",
    icon: Users,
  },
  {
    number: "03",
    title: "Evidence-Led Decisions",
    description:
      "Use organized information, monitoring, and reporting to support timely and informed administrative decisions.",
    icon: Activity,
  },
];

const serviceAreas = [
  {
    title: "Smart Transportation",
    description: "Support traffic monitoring and urban mobility management.",
    icon: CarFront,
  },
  {
    title: "Waste Management",
    description: "Improve waste collection coordination and monitoring.",
    icon: Leaf,
  },
  {
    title: "Smart Street Lighting",
    description: "Support efficient monitoring of public street lighting.",
    icon: Lightbulb,
  },
  {
    title: "Water Management",
    description: "Monitor water-related services and infrastructure.",
    icon: Droplets,
  },
  {
    title: "Environmental Monitoring",
    description: "Support awareness of environmental conditions.",
    icon: Globe2,
  },
  {
    title: "City Administration",
    description: "Improve information access, reporting, and coordination.",
    icon: Building2,
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="about-section-heading">
      <span className="about-eyebrow">
        <Sparkles size={15} />
        {eyebrow}
      </span>

      <h2>{title}</h2>

      {description && <p>{description}</p>}

      <span className="about-heading-line" />
    </div>
  );
}

function HighlightCard({ item, index }) {
  const Icon = item.icon;

  return (
    <article className="about-highlight-card" style={{ "--card-index": index }}>
      <div className="about-highlight-image">
        <img src={item.image} alt={item.title} loading="lazy" />

        <div className="about-highlight-image-overlay" />

        <span className="about-highlight-number">{item.number}</span>

        <span className="about-highlight-icon">
          <Icon size={23} />
        </span>
      </div>

      <div className="about-highlight-content">
        <h3>{item.title}</h3>
        <p>{item.description}</p>

        <span className="about-card-decoration">
          <span />
          <span />
          <span />
        </span>
      </div>
    </article>
  );
}

function PurposeCard({ item, index }) {
  const Icon = item.icon;

  return (
    <article className="about-purpose-card" style={{ "--card-index": index }}>
      <span className="about-card-number">{item.number}</span>

      <div className="about-purpose-icon">
        <Icon size={27} />
      </div>

      <h3>{item.title}</h3>
      <p>{item.description}</p>

      <span className="about-purpose-bottom-line" />
    </article>
  );
}

function PrincipleCard({ item, index }) {
  const Icon = item.icon;

  return (
    <article className="about-principle-card" style={{ "--card-index": index }}>
      <div className="about-principle-top">
        <span className="about-principle-number">{item.number}</span>

        <span className="about-principle-icon">
          <Icon size={25} />
        </span>
      </div>

      <h3>{item.title}</h3>
      <p>{item.description}</p>

      <div className="about-principle-footer">
        <span />
        Our guiding principle
      </div>
    </article>
  );
}

function ServiceCard({ item, index }) {
  const Icon = item.icon;

  return (
    <article className="about-service-card" style={{ "--card-index": index }}>
      <div className="about-service-icon">
        <Icon size={24} />
      </div>

      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </article>
  );
}

export default function AboutPage() {
  return (
    <main className="about-page page-content-wrap public-page">
      {/* HERO */}
      <section
        className="about-hero"
        style={{ backgroundImage: `url("${aboutTown}")` }}
      >
        <div className="about-hero-overlay" />

        <div className="about-hero-content about-text-card">
          <span className="about-hero-label">
            <Building2 size={17} />
            INJIBARA CITY ADMINISTRATION
          </span>

          <span className="about-hero-small-title">
            DISCOVER OUR SMART CITY INITIATIVE
          </span>

          <h1>
            Building a Smarter
            <span> Injibara Together</span>
          </h1>

          <p>
            Discover how technology, connected services, and community
            participation can support a more efficient, sustainable, and
            responsive city administration.
          </p>

          <div className="about-hero-actions">
            <Link to="/contact" className="about-button about-button-primary">
              Contact Us <ArrowRight size={18} />
            </Link>

            <Link to="/" className="about-button about-button-outline">
              Explore Platform <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="about-hero-bottom">
            <span>
              <MapPin size={15} /> Injibara, Ethiopia
            </span>
            <span className="about-hero-bottom-divider" />
            <span>
              <RadioTower size={15} /> Smart City Initiative
            </span>
          </div>
        </div>

        <div className="about-hero-scroll">
          <span />
          <small>DISCOVER MORE</small>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-intro about-section">
        <div className="about-container">
          <SectionHeading
            eyebrow="ABOUT THE INITIATIVE"
            title="A New Perspective on City Management"
            description="Connecting people, services, and technology to support the development of Injibara."
          />

          <div className="about-intro-grid">
            <div className="about-intro-image">
              <img
                src="/images/injibara.webp"
                alt="Injibara town"
                loading="lazy"
              />

              <div className="about-image-caption">
                <MapPin size={18} />
                Injibara, Amhara Region, Ethiopia
              </div>
            </div>

            <div className="about-intro-content about-text-card">
              <span className="about-content-label">
                <Building2 size={16} />
                INTRODUCING OUR PLATFORM
              </span>

              <h3>
                Technology for a<span> Better Urban Future</span>
              </h3>

              <p>
                Injibara Smart City Management Information System (SCMIS) is a
                proposed digital platform designed to support modern urban
                administration and improve coordination among essential city
                services.
              </p>

              <p>
                The initiative brings together smart technologies, organized
                information, and digital service management to help city
                administrators monitor operations, understand community needs,
                and make informed decisions.
              </p>

              <p>
                By encouraging connected services and responsible innovation,
                the platform aims to contribute to a more accessible,
                transparent, and sustainable urban environment.
              </p>

              <div className="about-intro-points">
                <span>
                  <CheckCircle2 size={18} /> Connected urban services
                </span>
                <span>
                  <CheckCircle2 size={18} /> Better information management
                </span>
                <span>
                  <CheckCircle2 size={18} /> Community-focused development
                </span>
              </div>

              <Link to="/contact" className="about-text-link">
                Learn More About Us <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CITY AND COMMUNITY IMAGE CARDS - EIGHT IMAGES */}
      <section className="about-highlights about-section">
        <div className="about-container">
          <SectionHeading
            eyebrow="OUR CITY AND COMMUNITY"
            title="Discover Injibara and Its Services"
            description="Explore the city, its historical heritage, healthcare facilities, education, hospitality, and community development."
          />

          <div className="about-highlight-grid">
            {localHighlights.map((item, index) => (
              <HighlightCard key={item.number} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* VISION, MISSION AND COMMITMENT */}
      <section className="about-purpose about-section">
        <div className="about-container">
          <SectionHeading
            eyebrow="OUR DIRECTION"
            title="Vision, Mission & Commitment"
            description="The values and objectives that guide the Injibara Smart City initiative."
          />

          <div className="about-purpose-grid">
            {purposes.map((item, index) => (
              <PurposeCard key={item.number} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="about-principles about-section">
        <div className="about-container">
          <SectionHeading
            eyebrow="WHAT GUIDES US"
            title="Our Platform Principles"
            description="Our approach places people, connected services, and reliable information at the center of city management."
          />

          <div className="about-principle-grid">
            {principles.map((item, index) => (
              <PrincipleCard key={item.number} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO */}
      <section className="about-video-section about-section">
        <div className="about-container">
          <SectionHeading
            eyebrow="SEE THE BIGGER PICTURE"
            title="Discover the Smart City Concept"
            description="Learn how digital technologies and connected infrastructure can contribute to modern urban services."
          />

          <div className="about-video-wrapper about-text-card">
            <div className="about-video-top">
              <span>
                <RadioTower size={18} /> SMART CITY TECHNOLOGY
              </span>
              <span className="about-video-live-dot">
                <span /> DIGITAL INNOVATION
              </span>
            </div>

            <YouTubeVideo
              title="Understanding Smart Cities"
              description="An introduction to smart city technologies, connected infrastructure, and digital urban services."
            />
          </div>
        </div>
      </section>

      {/* PLATFORM SCOPE */}
      <section className="about-scope about-section">
        <div className="about-container">
          <SectionHeading
            eyebrow="OUR PLATFORM"
            title="One Platform, Connected City Services"
            description="The platform is designed to bring important urban service areas together and support coordinated city management."
          />

          <div className="about-scope-grid">
            <div className="about-scope-visual">
              <div className="scope-visual-glow" />
              <div className="scope-ring scope-ring-outer" />
              <div className="scope-ring scope-ring-middle" />
              <div className="scope-ring scope-ring-inner" />

              <div className="scope-center">
                <Building2 size={35} />
                <strong>SMART</strong>
                <span>INJIBARA</span>
              </div>

              <div className="scope-chip scope-one">
                <CarFront size={17} /> <span>Transport</span>
              </div>

              <div className="scope-chip scope-two">
                <Leaf size={17} /> <span>Environment</span>
              </div>

              <div className="scope-chip scope-three">
                <Lightbulb size={17} /> <span>Lighting</span>
              </div>

              <div className="scope-chip scope-four">
                <Droplets size={17} /> <span>Water</span>
              </div>
            </div>

            <div className="about-scope-content about-text-card">
              <span className="about-content-label">
                <Layers3 size={16} />
                INTEGRATED CITY MANAGEMENT
              </span>

              <h3>
                Bringing Essential
                <span> Services Together</span>
              </h3>

              <p>
                The SCMIS concept focuses on connecting important urban service
                areas through a coordinated digital platform. It aims to support
                service monitoring, information sharing, and administrative
                decision-making.
              </p>

              <div className="about-service-grid">
                {serviceAreas.map((item, index) => (
                  <ServiceCard key={item.title} item={item} index={index} />
                ))}
              </div>

              <Link to="/" className="about-button about-button-primary">
                Explore the Platform <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="about-cta">
        <div className="about-cta-background" />

        <div className="about-cta-content about-text-card">
          <span className="about-cta-label">
            <Sparkles size={16} />
            CONNECT WITH OUR INITIATIVE
          </span>

          <h2>
            Together, Let's Build a<span> Smarter Injibara</span>
          </h2>

          <p>
            Be part of a vision that brings technology, public services, and
            community development together for a better urban future.
          </p>

          <div className="about-cta-actions">
            <Link to="/contact" className="about-button about-button-light">
              Contact Our Team <ArrowRight size={18} />
            </Link>

            <Link to="/" className="about-button about-button-cta-outline">
              Visit Platform <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
