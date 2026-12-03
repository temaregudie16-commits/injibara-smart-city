import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight, CarFront, Droplets, Leaf, Lightbulb, RadioTower, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { useAuth } from "../auth/useAuth.js";
import heroTown from "../assets/illustrations/hero-town.svg";
import traffic from "../assets/illustrations/traffic.svg";
import waste from "../assets/illustrations/waste.svg";
import streetlights from "../assets/illustrations/streetlights.svg";
import water from "../assets/illustrations/water.svg";
import electricity from "../assets/illustrations/electricity.svg";
import environment from "../assets/illustrations/environment.svg";

const serviceAreas = [
  { key: "traffic", name: "Traffic management", icon: CarFront, image: traffic },
  { key: "waste", name: "Waste services", icon: RadioTower, image: waste },
  { key: "streetlights", name: "Street lighting", icon: Lightbulb, image: streetlights },
  { key: "water", name: "Water supply", icon: Droplets, image: water },
  { key: "electricity", name: "Electricity", icon: Zap, image: electricity },
  { key: "environment", name: "Environment", icon: Leaf, image: environment },
];

export default function PublicHomePage() {
  const { user } = useAuth();
  return (
    <div className="public-home">
      <section className="public-hero" style={{ "--public-hero-image": `url(${heroTown})` }}>
        <div className="public-hero-inner">
          <div className="public-eyebrow"><Sparkles size={14} /> INJIBARA CITY ADMINISTRATION</div>
          <h1>Connected services.<br /><span>A stronger city.</span></h1>
          <p>A shared digital workspace for coordinating municipal services, responding to residents, and connecting city infrastructure.</p>
          <div className="public-hero-actions">
            <Link className="public-cta-primary" to={user ? "/dashboard" : "/login"}>{user ? "Open city workspace" : "Sign in to city workspace"}<ArrowUpRight size={17} /></Link>
            <Link className="public-cta-secondary" to="/about">Discover the platform <ArrowRight size={16} /></Link>
          </div>
        </div>
        <div className="public-hero-caption"><span /> Illustrative highland town artwork</div>
        <a className="hero-scroll" href="#services" aria-label="Scroll to service areas"><ArrowDown size={17} /></a>
      </section>

      <section className="public-intro-section">
        <div className="public-section-eyebrow">A CITY OPERATIONS PLATFORM</div>
        <h2>One clear place to coordinate city services.</h2>
        <p>Designed for Injibara City Administration, the platform brings service teams and citizen support into a single, role-secured workspace. Live records appear as the related systems and data sources are connected.</p>
        <div className="public-trust-row"><span><ShieldCheck size={17} /> Role-based access</span><span><Sparkles size={17} /> Service-focused design</span><span><RadioTower size={17} /> IoT-ready architecture</span></div>
      </section>

      <section id="services" className="public-services-section">
        <div className="public-section-header"><div><div className="public-section-eyebrow">SERVICE AREAS</div><h2>Built around the services people rely on.</h2></div><Link to="/about">About the system <ArrowUpRight size={15} /></Link></div>
        <div className="public-service-grid">{serviceAreas.map(({ key, name, icon: Icon, image }) => <Link to={user ? `/services/${key}` : "/login"} state={!user ? { from: `/services/${key}` } : undefined} className="public-service-card" key={key}><img src={image} alt="" /><span className="public-service-icon"><Icon size={17} /></span><div><h3>{name}</h3><span>Explore service <ArrowRight size={13} /></span></div></Link>)}</div>
      </section>

      <section className="public-bottom-cta"><div><div className="public-section-eyebrow">CITY WORKSPACE</div><h2>Access the municipal operations portal.</h2><p>Staff and authorized partners can sign in to view the services available to their role.</p></div><Link className="public-cta-primary" to={user ? "/dashboard" : "/login"}>Open the workspace <ArrowUpRight size={16} /></Link></section>
    </div>
  );
}
