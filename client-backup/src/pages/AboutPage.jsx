import { Link } from "react-router-dom";
import { ArrowUpRight, Building2, Compass, HeartHandshake, Layers3, RadioTower, ShieldCheck } from "lucide-react";
import aboutTown from "../assets/illustrations/about-town.svg";

const principles = [
  { title: "Services connected", text: "Bring municipal operations into one coordinated workspace.", icon: Layers3 },
  { title: "People first", text: "Support responsive services and clear resident communication.", icon: HeartHandshake },
  { title: "Evidence-led", text: "Use verified records and sensor data when they are available.", icon: RadioTower },
];

export default function AboutPage() {
  return (
    <div className="page-content-wrap public-page">
      <section className="about-hero">
        <div><div className="page-eyebrow">ABOUT THE PLATFORM</div><h1>Building a more connected Injibara.</h1><p>The Injibara Smart City Management Information System is a municipal operations platform concept for coordinating city services, supporting residents, and connecting infrastructure data.</p><Link className="button-primary" to="/contact">Contact the team <ArrowUpRight size={15} /></Link></div>
        <figure><img src={aboutTown} alt="Illustration of a highland town surrounded by green hills" /><figcaption>Illustrative artwork inspired by the Ethiopian highlands; not a documentary photograph.</figcaption></figure>
      </section>
      <section className="about-mission"><span className="section-kicker">OUR PURPOSE</span><h2>One shared view for city operations.</h2><p>City teams need dependable information to plan work, respond to local issues, and understand service needs. This platform is being developed to bring those workflows together while keeping data access controlled by user role.</p></section>
      <section className="about-principles">{principles.map(({ title, text, icon: Icon }) => <article key={title}><span><Icon size={20} /></span><h3>{title}</h3><p>{text}</p></article>)}</section>
      <section className="about-scope"><div><div className="section-kicker">DESIGNED FOR LOCAL NEEDS</div><h2>Services and infrastructure in one place.</h2><p>The planned modules cover transport, waste, lighting, utilities, environmental conditions, resident complaints, analytics, and IoT devices. Real-time measurements will only be shown when connected to validated city data sources.</p><Link className="text-action" to="/">Explore the workspace <ArrowUpRight size={15} /></Link></div><div className="scope-visual"><span className="scope-ring"><Building2 size={36} /></span><span className="scope-chip scope-one"><ShieldCheck size={15} /> Role-secured</span><span className="scope-chip scope-two"><Compass size={15} /> City-focused</span></div></section>
    </div>
  );
}
