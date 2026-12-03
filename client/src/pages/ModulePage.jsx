import { Link, useParams } from "react-router-dom";

import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BarChart3,
  Building2,
  CarFront,
  CheckCircle2,
  CircleAlert,
  Clock3,
  Cloud,
  Construction,
  Droplets,
  FileBarChart,
  Leaf,
  Lightbulb,
  RadioTower,
  Settings,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Zap,
  Layers3,
  Users,
  Gauge,
  Database,
  Network,
  LockKeyhole,
  ChevronRight,
} from "lucide-react";

import { useAuth } from "../auth/useAuth.js";

// ==========================================
// MODULE INFORMATION
// ==========================================

const modules = {
  traffic: {
    title: "Traffic operations",
    category: "Urban mobility",
    description:
      "Improve urban mobility through coordinated traffic monitoring, incident response, and road infrastructure management.",
    overview:
      "A coordinated digital workspace for organizing traffic information, reviewing road conditions, and supporting better mobility planning across Injibara.",
    image: "/images/traffic.webp",
    icon: CarFront,
    permission: "traffic:read",
    features: [
      {
        title: "Traffic monitoring",
        description:
          "Organize traffic observations and maintain a clearer view of mobility conditions.",
      },
      {
        title: "Incident management",
        description:
          "Record traffic incidents and support coordinated response workflows.",
      },
      {
        title: "Road condition records",
        description:
          "Maintain road information to support infrastructure review and planning.",
      },
    ],
    benefits: [
      "Better mobility coordination",
      "Organized incident records",
      "Improved road planning",
    ],
  },

  waste: {
    title: "Waste management",
    category: "Urban sanitation",
    description:
      "Support cleaner neighborhoods through organized waste collection, smart bin monitoring, and sanitation operations.",
    overview:
      "A municipal service workspace for coordinating collection activities, organizing waste infrastructure information, and supporting cleaner neighborhoods.",
    image: "/images/waste-management.webp",
    icon: RadioTower,
    permission: "waste:read",
    features: [
      {
        title: "Collection management",
        description:
          "Organize waste collection activities and service area information.",
      },
      {
        title: "Waste bin monitoring",
        description:
          "Prepare records for connected bins and future sensor-based monitoring.",
      },
      {
        title: "Service area management",
        description:
          "Keep neighborhood service areas organized for municipal teams.",
      },
    ],
    benefits: [
      "Organized collection",
      "Cleaner neighborhoods",
      "Better service coordination",
    ],
  },

  streetlights: {
    title: "Street lighting",
    category: "Public infrastructure",
    description:
      "Improve public lighting services through infrastructure records, fault reporting, and coordinated maintenance.",
    overview:
      "A central place to organize public lighting assets, document faults, and coordinate maintenance activities across the city.",
    image: "/images/street-light.webp",
    icon: Lightbulb,
    permission: "streetlights:read",
    features: [
      {
        title: "Lighting asset records",
        description:
          "Maintain organized information about public lighting infrastructure.",
      },
      {
        title: "Fault reporting",
        description:
          "Record lighting faults and make reported issues easier to review.",
      },
      {
        title: "Maintenance tracking",
        description:
          "Coordinate maintenance activities and follow up on infrastructure issues.",
      },
    ],
    benefits: [
      "Organized lighting assets",
      "Clearer fault records",
      "Coordinated maintenance",
    ],
  },

  water: {
    title: "Water supply",
    category: "Water infrastructure",
    description:
      "Strengthen water service coordination through infrastructure monitoring, supply records, and quality observations.",
    overview:
      "A digital foundation for organizing water infrastructure information, supply records, and observations that support municipal water services.",
    image: "/images/water-management.webp",
    icon: Droplets,
    permission: "water:read",
    features: [
      {
        title: "Water infrastructure",
        description:
          "Organize information about water facilities and distribution infrastructure.",
      },
      {
        title: "Supply records",
        description:
          "Maintain service records to support water supply coordination.",
      },
      {
        title: "Water quality monitoring",
        description:
          "Record water quality observations for review by authorized teams.",
      },
    ],
    benefits: [
      "Better infrastructure records",
      "Organized supply information",
      "Quality observation tracking",
    ],
  },

  electricity: {
    title: "Electricity services",
    category: "Energy management",
    description:
      "Coordinate municipal electricity monitoring, energy information, and outage reporting for better service delivery.",
    overview:
      "A service workspace for organizing energy infrastructure information, reviewing outage records, and supporting electricity service coordination.",
    image: "/images/electricity.webp",
    icon: Zap,
    permission: "electricity:read",
    features: [
      {
        title: "Energy monitoring",
        description:
          "Organize energy-related information for municipal service review.",
      },
      {
        title: "Outage records",
        description:
          "Record electricity interruptions and maintain service issue history.",
      },
      {
        title: "Infrastructure management",
        description:
          "Keep electricity infrastructure information accessible to authorized teams.",
      },
    ],
    benefits: [
      "Organized energy records",
      "Clearer outage history",
      "Infrastructure coordination",
    ],
  },

  environment: {
    title: "Environmental monitoring",
    category: "Environmental services",
    description:
      "Support a healthier urban environment through environmental observations, air quality monitoring, and reporting.",
    overview:
      "A municipal information space for organizing environmental observations and supporting informed decisions about urban sustainability.",
    image: "/images/environment.webp",
    icon: Leaf,
    permission: "environment:read",
    features: [
      {
        title: "Environmental observations",
        description:
          "Record environmental observations for review and follow-up.",
      },
      {
        title: "Air quality monitoring",
        description:
          "Prepare organized information for future air quality sensor integration.",
      },
      {
        title: "Environmental reports",
        description:
          "Support environmental review through structured reports and records.",
      },
    ],
    benefits: [
      "Organized observations",
      "Environmental awareness",
      "Better reporting",
    ],
  },

  complaints: {
    title: "Citizen complaints",
    category: "Citizen engagement",
    description:
      "Connect residents with municipal services through organized service requests, complaint tracking, and resolution.",
    overview:
      "A digital communication channel that helps residents submit service concerns and helps municipal teams organize and follow up on requests.",
    image: "/images/injibara-profile.webp",
    icon: ShieldAlert,
    permission: "complaints:read",
    features: [
      {
        title: "Complaint submissions",
        description:
          "Organize concerns submitted by residents through available service channels.",
      },
      {
        title: "Case tracking",
        description:
          "Maintain records that help authorized teams follow service requests.",
      },
      {
        title: "Resolution management",
        description:
          "Support follow-up and documentation of complaint resolution.",
      },
    ],
    benefits: [
      "Citizen participation",
      "Organized service requests",
      "Improved follow-up",
    ],
  },

  reports: {
    title: "Reports and analytics",
    category: "Data and insights",
    description:
      "Support informed municipal decisions with operational reports, service summaries, and organized data exports.",
    overview:
      "A reporting foundation for bringing municipal information together and helping authorized teams review service activities.",
    image: "/images/injibara-profile.webp",
    icon: FileBarChart,
    permission: "reports:read",
    features: [
      {
        title: "Operational reports",
        description:
          "Organize service activity information into useful operational reports.",
      },
      {
        title: "Service summaries",
        description:
          "Present municipal service information in a clear summary format.",
      },
      {
        title: "Data exports",
        description:
          "Support the preparation of structured information for further analysis.",
      },
    ],
    benefits: [
      "Clearer service summaries",
      "Organized information",
      "Informed planning",
    ],
  },

  devices: {
    title: "IoT devices",
    category: "Connected infrastructure",
    description:
      "Organize connected city devices through device registration, status information, and communication monitoring.",
    overview:
      "A foundation for managing connected city devices and preparing municipal infrastructure for sensor-based information collection.",
    image: "/images/environment.webp",
    icon: Smartphone,
    permission: "devices:read",
    features: [
      {
        title: "Device registry",
        description:
          "Organize registration information for supported city devices.",
      },
      {
        title: "Device status",
        description:
          "Prepare a structured view of device status and availability.",
      },
      {
        title: "Communication monitoring",
        description:
          "Organize device communication information for technical review.",
      },
    ],
    benefits: [
      "Central device records",
      "Infrastructure visibility",
      "IoT readiness",
    ],
  },

  notifications: {
    title: "Notifications",
    category: "Communication",
    description:
      "Coordinate important system notifications, municipal announcements, and service communication.",
    overview:
      "A communication workspace for organizing important system messages and keeping authorized users informed about service activities.",
    image: "/images/injibara-profile.webp",
    icon: Bell,
    permission: "notifications:read",
    features: [
      {
        title: "System notifications",
        description: "Organize important messages generated by the platform.",
      },
      {
        title: "Service announcements",
        description:
          "Prepare announcements related to municipal services and activities.",
      },
      {
        title: "Notification history",
        description:
          "Maintain an accessible record of previous system notifications.",
      },
    ],
    benefits: [
      "Organized communication",
      "Timely information",
      "Accessible message history",
    ],
  },

  settings: {
    title: "System settings",
    category: "System administration",
    description:
      "Manage available application preferences and personalize the system experience.",
    overview:
      "A dedicated area for organizing application preferences and supporting a consistent system experience for authorized users.",
    image: "/images/injibara-profile.webp",
    icon: Settings,
    permission: "settings:read",
    features: [
      {
        title: "Application preferences",
        description: "Organize available application-level preferences.",
      },
      {
        title: "Display settings",
        description:
          "Support display preferences for a more comfortable workspace.",
      },
      {
        title: "Account options",
        description: "Provide access to supported account-related options.",
      },
    ],
    benefits: [
      "Consistent experience",
      "Organized preferences",
      "Account convenience",
    ],
  },
};

// ==========================================
// MODULE PAGE
// ==========================================

export default function ModulePage() {
  const { moduleKey } = useParams();
  const { user } = useAuth();

  const module = modules[moduleKey];
  const Icon = module?.icon;

  const permissions = Array.isArray(user?.permissions) ? user.permissions : [];

  const hasWildcardPermission = permissions.includes("*");

  const hasPermission =
    module &&
    (hasWildcardPermission || permissions.includes(module.permission));

  // Only show modules the current user can access.
  const availableModules = Object.entries(modules).filter(
    ([, item]) =>
      hasWildcardPermission || permissions.includes(item.permission),
  );

  const currentIndex = availableModules.findIndex(([key]) => key === moduleKey);

  const previousModule =
    currentIndex > 0 ? availableModules[currentIndex - 1] : null;

  const nextModule =
    currentIndex >= 0 && currentIndex < availableModules.length - 1
      ? availableModules[currentIndex + 1]
      : null;

  const otherModules = availableModules.filter(([key]) => key !== moduleKey);

  // MODULE NOT FOUND
  if (!module) {
    return (
      <main className="page-content-wrap module-page module-page-pro">
        <section className="module-pro-message">
          <div className="module-pro-message-icon">
            <CircleAlert size={30} />
          </div>

          <div>
            <span className="module-pro-kicker">SERVICE DIRECTORY</span>
            <h2>Service module not found</h2>
            <p>
              The requested service module does not exist or is unavailable.
              Check the address or return to your dashboard.
            </p>

            <Link to="/dashboard" className="module-pro-button">
              <ArrowLeft size={16} />
              Return to dashboard
            </Link>
          </div>
        </section>
      </main>
    );
  }

  // PERMISSION CHECK
  if (!hasPermission) {
    return (
      <main className="page-content-wrap module-page module-page-pro">
        <section className="module-pro-message module-pro-restricted">
          <div className="module-pro-message-icon">
            <LockKeyhole size={30} />
          </div>

          <div>
            <span className="module-pro-kicker">ACCESS CONTROL</span>
            <h2>Access restricted</h2>
            <p>
              Your account does not currently have permission to view this
              service module. Contact your system administrator if you need
              access.
            </p>

            <Link to="/dashboard" className="module-pro-button">
              <ArrowLeft size={16} />
              Return to dashboard
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page-content-wrap module-page module-page-pro">
      {/* BREADCRUMB */}
      <nav className="module-pro-breadcrumb" aria-label="Breadcrumb">
        <Link to="/dashboard">
          <ArrowLeft size={15} />
          Dashboard
        </Link>

        <ChevronRight size={14} />

        <span>Services</span>

        <ChevronRight size={14} />

        <span className="module-pro-breadcrumb-current">{module.title}</span>
      </nav>

      {/* SERVICE HERO */}
      <section className="module-pro-hero">
        <img
          className="module-pro-hero-image"
          src={module.image}
          alt={`${module.title} service`}
        />

        <div className="module-pro-hero-overlay" />

        <div className="module-pro-hero-content">
          <div className="module-pro-category">
            <Sparkles size={15} />
            {module.category}
          </div>

          <div className="module-pro-title-row">
            <span className="module-pro-main-icon">
              <Icon size={31} strokeWidth={1.7} />
            </span>

            <div>
              <span className="module-pro-kicker">
                INJIBARA SMART CITY SERVICE
              </span>

              <h1>{module.title}</h1>
            </div>
          </div>

          <p className="module-pro-description">{module.description}</p>

          <div className="module-pro-hero-meta">
            <span>
              <ShieldAlert size={15} />
              Authorized workspace
            </span>

            <span>
              <Layers3 size={15} />
              {module.features.length} core capabilities
            </span>
          </div>

          <a href="#module-overview" className="module-pro-explore">
            Explore this service
            <ArrowRight size={16} />
          </a>
        </div>

        <div className="module-pro-hero-bottom">
          <span>INJIBARA CITY ADMINISTRATION</span>
          <span>CONNECTED MUNICIPAL SERVICES</span>
        </div>
      </section>

      {/* SERVICE OVERVIEW */}
      <section id="module-overview" className="module-pro-overview">
        <div className="module-pro-overview-copy">
          <span className="module-pro-kicker">
            <Building2 size={14} />
            ABOUT THIS SERVICE
          </span>

          <h2>A clearer way to coordinate city services.</h2>

          <p>{module.overview}</p>
        </div>

        <div className="module-pro-overview-stat">
          <span className="module-pro-stat-icon">
            <Layers3 size={22} />
          </span>

          <strong>{String(module.features.length).padStart(2, "0")}</strong>

          <span>Core capabilities</span>
        </div>
      </section>

      {/* SERVICE CAPABILITIES */}
      <section className="module-pro-section">
        <div className="module-pro-section-heading">
          <div>
            <span className="module-pro-kicker">
              <Sparkles size={14} />
              SERVICE CAPABILITIES
            </span>

            <h2>What this module supports</h2>

            <p>
              Key areas designed to help municipal teams organize and coordinate
              this service.
            </p>
          </div>

          <span className="module-pro-section-label">
            <CheckCircle2 size={15} />
            Planned capabilities
          </span>
        </div>

        <div className="module-pro-capability-grid">
          {module.features.map((feature, index) => (
            <article className="module-pro-capability-card" key={feature.title}>
              <div className="module-pro-capability-top">
                <span className="module-pro-capability-icon">
                  <Icon size={21} strokeWidth={1.8} />
                </span>

                <span className="module-pro-capability-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <div className="module-pro-capability-footer">
                <span>
                  <CheckCircle2 size={14} />
                  Service capability
                </span>

                <ArrowUpRight size={17} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EXPECTED BENEFITS */}
      <section className="module-pro-benefits">
        <div className="module-pro-benefits-heading">
          <span className="module-pro-kicker">
            <Activity size={14} />
            EXPECTED SERVICE VALUE
          </span>

          <h2>Supporting better municipal operations.</h2>

          <p>
            This module is designed to strengthen how service information is
            organized, reviewed, and coordinated.
          </p>
        </div>

        <div className="module-pro-benefit-list">
          {module.benefits.map((benefit, index) => (
            <div className="module-pro-benefit" key={benefit}>
              <span className="module-pro-benefit-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <CheckCircle2 size={19} />

              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PLATFORM INTEGRATION */}
      <section className="module-pro-integration">
        <div className="module-pro-integration-icon">
          <Cloud size={26} />
        </div>

        <div className="module-pro-integration-copy">
          <span className="module-pro-kicker">PLATFORM INTEGRATION</span>

          <h2>Part of one connected city platform.</h2>

          <p>
            This module presents the service structure and planned capabilities.
            Live records, operational metrics, and IoT readings depend on the
            implementation of the corresponding backend APIs and verified data
            sources.
          </p>
        </div>

        <span className="module-pro-integration-status">
          <Construction size={15} />
          In development
        </span>
      </section>

      {/* NAVIGATION BETWEEN AUTHORIZED MODULES */}
      {otherModules.length > 0 && (
        <section className="module-pro-related">
          <div className="module-pro-section-heading">
            <div>
              <span className="module-pro-kicker">
                <Network size={14} />
                CONNECTED WORKSPACE
              </span>

              <h2>Explore other available modules</h2>

              <p>Continue to another service available to your account.</p>
            </div>

            <span className="module-pro-related-count">
              {String(otherModules.length).padStart(2, "0")} available
            </span>
          </div>

          <div className="module-pro-related-grid">
            {otherModules.map(([key, item]) => {
              const RelatedIcon = item.icon;

              return (
                <Link
                  to={`/services/${key}`}
                  className="module-pro-related-card"
                  key={key}
                >
                  <span className="module-pro-related-icon">
                    <RelatedIcon size={21} />
                  </span>

                  <span className="module-pro-related-copy">
                    <strong>{item.title}</strong>
                    <small>{item.category}</small>
                  </span>

                  <ArrowUpRight size={17} />
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* PREVIOUS AND NEXT */}
      {(previousModule || nextModule) && (
        <section className="module-pro-pagination">
          {previousModule ? (
            <Link
              to={`/services/${previousModule[0]}`}
              className="module-pro-pagination-card"
            >
              <span>
                <ArrowLeft size={17} />
                Previous module
              </span>

              <strong>{previousModule[1].title}</strong>
            </Link>
          ) : (
            <div />
          )}

          {nextModule && (
            <Link
              to={`/services/${nextModule[0]}`}
              className="module-pro-pagination-card module-pro-pagination-next"
            >
              <span>
                Next module
                <ArrowRight size={17} />
              </span>

              <strong>{nextModule[1].title}</strong>
            </Link>
          )}
        </section>
      )}

      {/* FINAL CTA */}
      <section className="module-pro-bottom">
        <div className="module-pro-bottom-icon">
          <Gauge size={26} />
        </div>

        <div>
          <span className="module-pro-kicker">
            INJIBARA SMART CITY PLATFORM
          </span>

          <h2>Explore your municipal workspace.</h2>

          <p>
            Return to your dashboard to review your available services and
            workspace tools.
          </p>
        </div>

        <Link to="/dashboard" className="module-pro-button">
          Back to dashboard
          <ArrowRight size={17} />
        </Link>
      </section>

      {/* FOOTER NOTE */}
      <div className="module-pro-bottom-note">
        <ShieldAlert size={15} />
        <span>Authorized access · Municipal service management platform</span>
      </div>
    </main>
  );
}
