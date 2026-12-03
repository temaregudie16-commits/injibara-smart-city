import "../styles/demo-page.css";

import {
  Activity,
  CarFront,
  Trash2,
  Droplets,
  Lightbulb,
  Zap,
  Leaf,
  ArrowUpRight,
  MapPin,
  Clock3,
  Gauge,
  RadioTower,
  ShieldCheck,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const weeklyData = [
  { day: "Mon", traffic: 420, waste: 280 },
  { day: "Tue", traffic: 510, waste: 320 },
  { day: "Wed", traffic: 460, waste: 300 },
  { day: "Thu", traffic: 620, waste: 390 },
  { day: "Fri", traffic: 580, waste: 350 },
  { day: "Sat", traffic: 390, waste: 260 },
  { day: "Sun", traffic: 330, waste: 220 },
];

const serviceData = [
  { name: "Traffic", value: 25, color: "#286bd6" },
  { name: "Waste", value: 18, color: "#16a085" },
  { name: "Water", value: 20, color: "#42a5f5" },
  { name: "Electricity", value: 15, color: "#f4ad42" },
  { name: "Streetlights", value: 12, color: "#8b6bd6" },
  { name: "Environment", value: 10, color: "#36a878" },
];

const services = [
  {
    title: "Traffic Management",
    description: "Monitor traffic flow and road conditions.",
    icon: CarFront,
    image: "/images/traffic.webp",
    value: "1,248",
    unit: "Vehicles monitored",
    status: "Operational",
    color: "#286bd6",
    background: "#edf4ff",
  },
  {
    title: "Waste Management",
    description: "Track smart waste bins and collection.",
    icon: Trash2,
    image: "/images/waste-management.webp",
    value: "86%",
    unit: "Collection efficiency",
    status: "Operational",
    color: "#159b78",
    background: "#eaf8f2",
  },
  {
    title: "Water Supply",
    description: "Monitor water flow and pressure.",
    icon: Droplets,
    image: "/images/water-management.webp",
    value: "94%",
    unit: "Supply availability",
    status: "Operational",
    color: "#3299dc",
    background: "#edf7ff",
  },
  {
    title: "Street Lighting",
    description: "Monitor connected streetlight systems.",
    icon: Lightbulb,
    image: "/images/street-light.webp",
    value: "328",
    unit: "Lights monitored",
    status: "Operational",
    color: "#a17ad8",
    background: "#f4efff",
  },
  {
    title: "Electricity",
    description: "Track electricity consumption.",
    icon: Zap,
    image: "/images/electricity.webp",
    value: "2,450",
    unit: "kWh consumption",
    status: "Operational",
    color: "#d99a32",
    background: "#fff7e8",
  },
  {
    title: "Environment",
    description: "Monitor air quality and environment.",
    icon: Leaf,
    image: "/images/environment.webp",
    value: "Good",
    unit: "Air quality index",
    status: "Healthy",
    color: "#239b68",
    background: "#eaf8ef",
  },
];

const recentActivities = [
  {
    title: "Traffic monitoring report generated",
    category: "Traffic",
    time: "09:30 AM",
    icon: CarFront,
    color: "#286bd6",
  },
  {
    title: "Waste collection schedule updated",
    category: "Waste",
    time: "09:15 AM",
    icon: Trash2,
    color: "#159b78",
  },
  {
    title: "Water supply status checked",
    category: "Water",
    time: "08:45 AM",
    icon: Droplets,
    color: "#3299dc",
  },
  {
    title: "Streetlight system inspection",
    category: "Lighting",
    time: "08:20 AM",
    icon: Lightbulb,
    color: "#a17ad8",
  },
];

function StatCard({ title, value, subtitle, icon: Icon, color, background }) {
  return (
    <div className="demo-stat-card">
      <div className="demo-stat-icon" style={{ color, background }}>
        <Icon size={21} />
      </div>
      <span className="demo-stat-title">{title}</span>
      <strong className="demo-stat-value">{value}</strong>
      <span className="demo-stat-subtitle">{subtitle}</span>
    </div>
  );
}

export default function DemoPage() {
  return (
    <div className="demo-page">
      <section className="demo-hero">
        <div className="demo-hero-content">
          <span className="demo-eyebrow">
            <Activity size={15} />
            SMART CITY MANAGEMENT SYSTEM
          </span>

          <h1>Explore the Smart Injibara Dashboard</h1>

          <p>
            Experience how connected technology can help manage
            urban services, improve efficiency, and support a
            smarter future for Injibara.
          </p>

          <div className="demo-hero-meta">
            <span><MapPin size={15} /> Injibara, Ethiopia</span>
            <span><RadioTower size={15} /> Interactive demonstration</span>
          </div>
        </div>

        <div className="demo-hero-art">
          <div className="demo-orbit demo-orbit-one" />
          <div className="demo-orbit demo-orbit-two" />
          <div className="demo-city-icon">
            <Activity size={76} />
          </div>
          <span className="demo-floating-icon demo-float-one">
            <CarFront size={23} />
          </span>
          <span className="demo-floating-icon demo-float-two">
            <Lightbulb size={23} />
          </span>
          <span className="demo-floating-icon demo-float-three">
            <Droplets size={23} />
          </span>
        </div>
      </section>

      <div className="demo-notice">
        <ShieldCheck size={20} />
        <div>
          <strong>Demonstration Mode - Sample Data</strong>
          <p>
            The figures and charts on this page are illustrative
            examples for demonstration purposes. They are not
            connected to live city sensors or real-time municipal
            records.
          </p>
        </div>
      </div>

      <section className="demo-section">
        <div className="demo-section-heading">
          <div>
            <span className="demo-section-kicker">OVERVIEW</span>
            <h2>City at a glance</h2>
            <p>A sample overview of connected city services.</p>
          </div>
          <span className="demo-sample-label">SAMPLE STATISTICS</span>
        </div>

        <div className="demo-stats-grid">
          <StatCard
            title="Connected Devices"
            value="2,840"
            subtitle="Illustrative device count"
            icon={RadioTower}
            color="#286bd6"
            background="#edf4ff"
          />
          <StatCard
            title="Active Services"
            value="06"
            subtitle="Smart city service areas"
            icon={Activity}
            color="#159b78"
            background="#eaf8f2"
          />
          <StatCard
            title="System Efficiency"
            value="92.5%"
            subtitle="Sample performance score"
            icon={Gauge}
            color="#a17ad8"
            background="#f4efff"
          />
          <StatCard
            title="Energy Usage"
            value="2,450"
            subtitle="Sample kWh consumption"
            icon={Zap}
            color="#d99a32"
            background="#fff7e8"
          />
        </div>
      </section>

      <section className="demo-section">
        <div className="demo-section-heading">
          <div>
            <span className="demo-section-kicker">CITY SERVICES</span>
            <h2>Smart service areas</h2>
            <p>Explore the six main service modules.</p>
          </div>
        </div>

        <div className="demo-services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="demo-service-card" key={service.title}>
                <img
                  className="demo-service-image"
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                />

                <div className="demo-service-card-content">
                  <div
                    className="demo-service-icon"
                    style={{
                      color: service.color,
                      background: service.background,
                    }}
                  >
                    <Icon size={23} />
                  </div>

                  <span className="demo-service-status">
                    <span />
                    {service.status}
                  </span>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="demo-service-metric">
                    <strong>{service.value}</strong>
                    <span>{service.unit}</span>
                  </div>

                  <div className="demo-service-link">
                    Sample service preview
                    <ArrowUpRight size={15} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="demo-section">
        <div className="demo-section-heading">
          <div>
            <span className="demo-section-kicker">ANALYTICS</span>
            <h2>Performance insights</h2>
            <p>Illustrative service activity and distribution.</p>
          </div>
          <span className="demo-sample-label">SAMPLE DATA</span>
        </div>

        <div className="demo-charts-grid">
          <article className="demo-chart-card">
            <div className="demo-chart-heading">
              <div>
                <h3>Weekly activity overview</h3>
                <p>Sample monitored activity by day</p>
              </div>
              <Activity size={20} />
            </div>

            <div className="demo-chart-legend">
              <span><i className="demo-legend-blue" /> Traffic</span>
              <span><i className="demo-legend-green" /> Waste collection</span>
            </div>

            <div className="demo-chart-area">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="trafficGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#286bd6" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#286bd6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="wasteGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#159b78" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#159b78" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#8996a9", fontSize: 11 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#8996a9", fontSize: 11 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="traffic" name="Traffic" stroke="#286bd6" strokeWidth={2.5} fill="url(#trafficGradient)" />
                  <Area type="monotone" dataKey="waste" name="Waste collection" stroke="#159b78" strokeWidth={2.5} fill="url(#wasteGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </article>

          <article className="demo-chart-card">
            <div className="demo-chart-heading">
              <div>
                <h3>Service distribution</h3>
                <p>Illustrative share across service areas</p>
              </div>
              <Activity size={20} />
            </div>

            <div className="demo-pie-layout">
              <div className="demo-pie-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={serviceData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius="58%"
                      outerRadius="83%"
                      paddingAngle={3}
                    >
                      {serviceData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="demo-pie-legend">
                {serviceData.map((item) => (
                  <div key={item.name}>
                    <span>
                      <i style={{ background: item.color }} />
                      {item.name}
                    </span>
                    <strong>{item.value}%</strong>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="demo-section">
        <div className="demo-section-heading">
          <div>
            <span className="demo-section-kicker">RECENT UPDATES</span>
            <h2>Sample activity feed</h2>
            <p>Examples of events in a smart city platform.</p>
          </div>
          <span className="demo-sample-label">ILLUSTRATIVE</span>
        </div>

        <div className="demo-activity-card">
          {recentActivities.map((activity) => {
            const Icon = activity.icon;

            return (
              <div className="demo-activity-row" key={activity.title}>
                <div
                  className="demo-activity-icon"
                  style={{ color: activity.color }}
                >
                  <Icon size={19} />
                </div>

                <div className="demo-activity-copy">
                  <strong>{activity.title}</strong>
                  <span>{activity.category}</span>
                </div>

                <div className="demo-activity-time">
                  <Clock3 size={14} />
                  {activity.time}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="demo-bottom-banner">
        <div>
          <span>SMARTER CITY. BETTER SERVICES.</span>
          <h2>Building a connected future for Injibara.</h2>
          <p>
            Discover how digital technology can support efficient,
            transparent, and sustainable city management.
          </p>
        </div>
        <a href="/about" className="demo-bottom-link">
          Learn about the project <ArrowUpRight size={17} />
        </a>
      </section>
    </div>
  );
}
