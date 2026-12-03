import { useState } from "react";
import {
  LayoutDashboard,
  Car,
  Trash2,
  Lightbulb,
  Droplets,
  Zap,
  Leaf,
  MessageSquare,
  Bell,
  Search,
  Menu,
  X,
  Settings,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  CloudSun,
  MoreHorizontal,
  RefreshCw,
  Download,
  CalendarDays,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import "./App.css";

const navigation = [
  {
    title: "MAIN MENU",
    items: [
      { name: "Overview", icon: LayoutDashboard },
      { name: "Traffic Management", icon: Car },
      { name: "Waste Management", icon: Trash2 },
      { name: "Street Lighting", icon: Lightbulb },
      { name: "Water Management", icon: Droplets },
      { name: "Electricity", icon: Zap },
      { name: "Environment", icon: Leaf },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { name: "Citizen Complaints", icon: MessageSquare },
      { name: "Reports & Analytics", icon: Activity },
      { name: "Settings", icon: Settings },
    ],
  },
];

const trafficData = [
  { time: "06 AM", traffic: 25, waste: 12 },
  { time: "08 AM", traffic: 65, waste: 22 },
  { time: "10 AM", traffic: 48, waste: 30 },
  { time: "12 PM", traffic: 78, waste: 38 },
  { time: "02 PM", traffic: 55, waste: 28 },
  { time: "04 PM", traffic: 88, waste: 45 },
  { time: "06 PM", traffic: 68, waste: 34 },
  { time: "08 PM", traffic: 35, waste: 18 },
];

const serviceData = [
  { name: "Water", value: 82, color: "#3286e8" },
  { name: "Electricity", value: 94, color: "#e7a63b" },
  { name: "Street lights", value: 76, color: "#8b6ce0" },
  { name: "Waste collection", value: 88, color: "#20a77a" },
];

const activities = [
  {
    title: "Water level alert",
    detail: "Reservoir sensor reported low level",
    time: "10 min ago",
    type: "warning",
  },
  {
    title: "Street light restored",
    detail: "Light unit #SL-024 is operational",
    time: "32 min ago",
    type: "success",
  },
  {
    title: "New citizen complaint",
    detail: "Road damage reported in Zone 02",
    time: "1 hour ago",
    type: "info",
  },
  {
    title: "Waste collection completed",
    detail: "Collection route 04 completed",
    time: "2 hours ago",
    type: "success",
  },
];

const stats = [
  {
    label: "Active IoT Devices",
    value: "248",
    change: "+12.5%",
    positive: true,
    icon: Activity,
    color: "blue",
    note: "vs. last month",
  },
  {
    label: "Traffic Flow",
    value: "1,284",
    change: "+8.2%",
    positive: true,
    icon: Car,
    color: "purple",
    note: "vehicles monitored",
  },
  {
    label: "Open Complaints",
    value: "36",
    change: "-4.3%",
    positive: true,
    icon: MessageSquare,
    color: "orange",
    note: "vs. last week",
  },
  {
    label: "Energy Consumption",
    value: "8,420",
    unit: "kWh",
    change: "+2.1%",
    positive: false,
    icon: Zap,
    color: "green",
    note: "today",
  },
];

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState("Today");
  const [showNotifications, setShowNotifications] = useState(false);

  const isOverview = activePage === "Overview";

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <button
          className="mobile-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close menu"
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Activity size={24} />
          </div>
          <div>
            <h2>
              INJIBARA<span>SMART CITY</span>
            </h2>
            <small>Management Platform</small>
          </div>
          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        {navigation.map((group) => (
          <div className="nav-group" key={group.title}>
            <p className="nav-heading">{group.title}</p>
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  className={`nav-item ${activePage === item.name ? "active" : ""}`}
                  onClick={() => {
                    setActivePage(item.name);
                    setSidebarOpen(false);
                  }}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                  {item.name === "Citizen Complaints" && (
                    <span className="nav-badge">6</span>
                  )}
                </button>
              );
            })}
          </div>
        ))}

        <div className="sidebar-bottom">
          <div className="cloud-status">
            <div className="cloud-status-icon">
              <CloudSun size={19} />
            </div>
            <div>
              <strong>Cloud Services</strong>
              <span>
                <i className="online-dot" /> All systems operational
              </span>
            </div>
          </div>
          <div className="profile">
            <div className="avatar">AD</div>
            <div className="profile-info">
              <strong>System Admin</strong>
              <span>Administrator</span>
            </div>
            <MoreHorizontal size={20} />
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="menu-toggle"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>
            <div className="breadcrumb">
              <span>Workspace</span>
              <span>/</span>
              <strong>{activePage}</strong>
            </div>
          </div>
          <div className="topbar-actions">
            <div className="search-box">
              <Search size={17} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search anything..."
              />
              <kbd>⌘ K</kbd>
            </div>
            <div className="notification-wrap">
              <button
                className="icon-button notification-button"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={19} />
                <i />
              </button>
              {showNotifications && (
                <div className="notification-popover">
                  <strong>Notifications</strong>
                  <p>You have 3 recent system alerts.</p>
                  <span>Water level alert · 10 min ago</span>
                  <span>New citizen complaint · 1 hour ago</span>
                  <span>Device connection restored · 2 hours ago</span>
                </div>
              )}
            </div>
            <div className="topbar-date">
              <CalendarDays size={17} />
              <span>November 2026</span>
            </div>
          </div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow">
                <span className="live-dot" /> SMART CITY CONTROL CENTER
              </div>
              <h1>{isOverview ? "City Overview" : activePage}</h1>
              <p>
                {isOverview
                  ? "Monitor and manage Injibara city services from one central platform."
                  : `Manage and monitor ${activePage.toLowerCase()} services.`}
              </p>
            </div>
            <div className="welcome-actions">
              <button
                className="secondary-button"
                onClick={() => window.location.reload()}
              >
                <RefreshCw size={16} /> Refresh
              </button>
              <button className="primary-button" onClick={() => window.print()}>
                <Download size={16} /> Export Report
              </button>
            </div>
          </div>

          {isOverview ? (
            <>
              <section className="stats-grid">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <article className="stat-card" key={stat.label}>
                      <div className="stat-top">
                        <div className={`stat-icon ${stat.color}`}>
                          <Icon size={21} />
                        </div>
                        <button className="more-button">
                          <MoreHorizontal size={20} />
                        </button>
                      </div>
                      <p className="stat-label">{stat.label}</p>
                      <div className="stat-value">
                        {stat.value} <small>{stat.unit}</small>
                      </div>
                      <div className="stat-footer">
                        <span
                          className={
                            stat.positive ? "trend-positive" : "trend-negative"
                          }
                        >
                          {stat.positive ? (
                            <ArrowUpRight size={15} />
                          ) : (
                            <ArrowDownRight size={15} />
                          )}
                          {stat.change}
                        </span>
                        <span>{stat.note}</span>
                      </div>
                    </article>
                  );
                })}
              </section>

              <section className="dashboard-grid">
                <article className="panel traffic-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>City Activity Overview</h3>
                      <p>Monitoring activity across the city</p>
                    </div>
                    <select
                      value={period}
                      onChange={(e) => setPeriod(e.target.value)}
                    >
                      <option>Today</option>
                      <option>This Week</option>
                      <option>This Month</option>
                    </select>
                  </div>
                  <div className="chart-legend">
                    <span>
                      <i className="legend-blue" /> Traffic activity
                    </span>
                    <span>
                      <i className="legend-purple" /> Waste collection
                    </span>
                  </div>
                  <div className="chart-area">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={trafficData}
                        margin={{ top: 10, right: 10, left: -18, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient
                            id="trafficGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#4389e9"
                              stopOpacity={0.2}
                            />
                            <stop
                              offset="100%"
                              stopColor="#4389e9"
                              stopOpacity={0}
                            />
                          </linearGradient>
                          <linearGradient
                            id="wasteGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#9875e9"
                              stopOpacity={0.15}
                            />
                            <stop
                              offset="100%"
                              stopColor="#9875e9"
                              stopOpacity={0}
                            />
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#edf0f5"
                        />
                        <XAxis
                          dataKey="time"
                          tickLine={false}
                          axisLine={false}
                          tick={{ fill: "#8b95a7", fontSize: 11 }}
                        />
                        <YAxis
                          tickLine={false}
                          axisLine={false}
                          tick={{ fill: "#8b95a7", fontSize: 11 }}
                        />
                        <Tooltip />
                        <Area
                          type="monotone"
                          dataKey="traffic"
                          stroke="#4389e9"
                          strokeWidth={2.5}
                          fill="url(#trafficGradient)"
                        />
                        <Area
                          type="monotone"
                          dataKey="waste"
                          stroke="#9875e9"
                          strokeWidth={2.5}
                          fill="url(#wasteGradient)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </article>

                <article className="panel service-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Service Performance</h3>
                      <p>Current service availability</p>
                    </div>
                    <button className="more-button">
                      <MoreHorizontal size={20} />
                    </button>
                  </div>
                  <div className="service-list">
                    {serviceData.map((service) => (
                      <div className="service-item" key={service.name}>
                        <div className="service-info">
                          <span>{service.name}</span>
                          <strong>{service.value}%</strong>
                        </div>
                        <div className="progress-track">
                          <div
                            style={{
                              width: `${service.value}%`,
                              background: service.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="service-summary">
                    <CheckCircle2 size={17} />
                    <span>All services are being monitored</span>
                  </div>
                </article>
              </section>

              <section className="dashboard-grid bottom-grid">
                <article className="panel devices-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>IoT Device Network</h3>
                      <p>Connected devices and sensor status</p>
                    </div>
                    <span className="status-pill">
                      <i /> Live status
                    </span>
                  </div>
                  <div className="device-summary">
                    <div className="device-total">
                      <strong>248</strong>
                      <span>Total devices</span>
                    </div>
                    <div className="device-stat">
                      <span className="device-dot connected" />{" "}
                      <strong>226</strong>
                      <small>Connected</small>
                    </div>
                    <div className="device-stat">
                      <span className="device-dot offline" />{" "}
                      <strong>22</strong>
                      <small>Offline</small>
                    </div>
                  </div>
                  <div className="device-bar">
                    <span />
                    <span />
                  </div>
                  <div className="device-note">
                    <span>91.1% connectivity rate</span>
                    <span>Demo data</span>
                  </div>
                </article>

                <article className="panel alerts-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Recent Activity & Alerts</h3>
                      <p>Latest updates from city services</p>
                    </div>
                    <button
                      className="text-link"
                      onClick={() => setActivePage("Reports & Analytics")}
                    >
                      View all
                    </button>
                  </div>
                  <div className="activity-list">
                    {activities.map((activity) => (
                      <div className="activity-item" key={activity.title}>
                        <div className={`activity-icon ${activity.type}`}>
                          {activity.type === "warning" ? (
                            <AlertTriangle size={17} />
                          ) : activity.type === "success" ? (
                            <CheckCircle2 size={17} />
                          ) : (
                            <MessageSquare size={17} />
                          )}
                        </div>
                        <div className="activity-detail">
                          <strong>{activity.title}</strong>
                          <span>{activity.detail}</span>
                        </div>
                        <time>{activity.time}</time>
                      </div>
                    ))}
                  </div>
                </article>
              </section>

              <div className="demo-notice">
                <AlertTriangle size={15} /> Demonstration dashboard: displayed
                statistics and sensor readings are sample data, not live city
                measurements.
              </div>
            </>
          ) : (
            <section className="panel module-placeholder">
              <div className="module-icon">
                <MapPin size={30} />
              </div>
              <h2>{activePage}</h2>
              <p>
                This module is ready for development. It will connect to the
                backend API and display real service records when implemented.
              </p>
              <button
                className="primary-button"
                onClick={() => setActivePage("Overview")}
              >
                Back to Overview
              </button>
            </section>
          )}

          <footer className="page-footer">
            <span>© 2026 Injibara Smart City Management System</span>
            <span>
              <Clock size={13} /> Cloud-powered city management
            </span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
