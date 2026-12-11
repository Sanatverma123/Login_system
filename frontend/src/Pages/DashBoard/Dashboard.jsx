
import { useState } from "react";
import {
  Menu,
  CalendarDays,
  ClipboardList,
  FileText,
  Bell,
  Users,
  ShoppingCart,
} from "lucide-react";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

const stats = [
  { title: "Today's Quotations", value: "6", icon: ClipboardList },
  { title: "Monthly Quotations", value: "63", icon: ClipboardList },
  { title: "Today's PIs", value: "10", icon: FileText },
  { title: "Monthly PIs", value: "41", icon: FileText },
  { title: "Today's POs", value: "0", icon: ShoppingCart },
  { title: "Monthly POs", value: "0", icon: ShoppingCart },
  { title: "Today's Reminders", value: "0", icon: Bell },
  { title: "Total Customers", value: "2787", icon: Users },
];

const chartData = [
  { month: "Jan", blue: 88, purple: 55 },
  { month: "Feb", blue: 42, purple: 38 },
  { month: "Mar", blue: 65, purple: 50 },
  { month: "Apr", blue: 70, purple: 60 },
  { month: "May", blue: 72, purple: 58 },
  { month: "Jun", blue: 75, purple: 73 },
  { month: "Jul", blue: 60, purple: 82 },
  { month: "Aug", blue: 68, purple: 70 },
  { month: "Sep", blue: 100, purple: 75 },
  { month: "Oct", blue: 55, purple: 65 },
  { month: "Nov", blue: 45, purple: 40 },
  { month: "Dec", blue: 35, purple: 30 },
];

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [year, setYear] = useState("2026");

  return (
    <div className="dashboard-page">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Dashboard"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
       <Navbar />

      {/* MAIN CONTENT */}
      <main className="dashboard-main page-content">

        {/* HEADER */}
        <header className="dashboard-header">

          <div className="dashboard-header-decoration" />
          <div className="dashboard-header-glow" />

          <div className="dashboard-header-content">

            <button
              onClick={() => setSidebarOpen(true)}
              className="dashboard-menu-button"
              aria-label="Open sidebar"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-lg text-white sm:text-xl font-bold">
                Good Afternoon! 👋
              </h2>

              <p className="text-purple-100 text-sm mt-2">
                Welcome to your Dashboard
              </p>
            </div>

          </div>
        </header>

        {/* PAGE TITLE */}
        <div className="dashboard-page-title">

          <div className="dashboard-title-line" />

          <h2>Dashboard</h2>

        </div>

        {/* STATISTICS CARDS */}
        <section className="dashboard-stats">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={index} className="dashboard-stat-card">

                <div className="dashboard-stat-decoration" />

                <div className="dashboard-stat-content">

                  <div className="dashboard-stat-icon">
                    <Icon size={23} />
                  </div>

                  <div>
                    <p className="dashboard-stat-label">
                      {item.title}
                    </p>

                    <h3 className="dashboard-stat-value">
                      {item.value}
                    </h3>
                  </div>

                </div>

              </div>
            );
          })}

        </section>

        {/* YEAR SELECTOR */}
        <div className="dashboard-year-section">

          <label className="dashboard-year-label">
            Select Year
          </label>

          <div className="dashboard-year-wrapper">

            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="dashboard-year-select"
            >
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
            </select>

            <CalendarDays
              size={17}
              className="dashboard-year-icon"
            />

          </div>
        </div>

        {/* MONTHLY OVERVIEW */}
        <section className="dashboard-chart">

          {/* CHART HEADER */}
          <div className="dashboard-chart-header">

            <div>
              <h3>Monthly Overview</h3>

              <p className="dashboard-chart-subtitle">
                Quotations, Performas & Purchase Orders
              </p>
            </div>

            <span className="dashboard-year-badge">
              Year: {year}
            </span>

          </div>

          {/* CHART LEGEND */}
          <div className="dashboard-chart-legend">

            <div className="dashboard-legend-item">
              <span className="dashboard-legend-blue" />
              Quotations
            </div>

            <div className="dashboard-legend-item">
              <span className="dashboard-legend-purple" />
              Purchase Orders
            </div>

          </div>

          {/* CHART */}
          <div className="dashboard-chart-scroll">

            <div className="dashboard-chart-inner">

              {/* Y AXIS */}
              <div className="dashboard-y-axis">
                <span>245</span>
                <span>195</span>
                <span>130</span>
                <span>65</span>
                <span>0</span>
              </div>

              {/* CHART AREA */}
              <div className="dashboard-chart-area">

                {/* GRID LINES */}
                <div className="dashboard-grid-lines">
                  {[1, 2, 3, 4, 5].map((line) => (
                    <div
                      key={line}
                      className="dashboard-grid-line"
                    />
                  ))}
                </div>

                {/* BARS */}
                <div className="dashboard-bars">

                  {chartData.map((item) => (
                    <div
                      key={item.month}
                      className="dashboard-bar-group"
                    >

                      <div className="dashboard-bar-pair">

                        {/* BLUE BAR */}
                        <div
                          title={`${item.month} Quotations`}
                          style={{ height: `${item.blue}%` }}
                          className="dashboard-bar dashboard-bar-blue"
                        />

                        {/* PURPLE BAR */}
                        <div
                          title={`${item.month} Purchase Orders`}
                          style={{ height: `${item.purple}%` }}
                          className="dashboard-bar dashboard-bar-purple"
                        />

                      </div>

                      <span className="dashboard-month">
                        {item.month}
                      </span>

                    </div>
                  ))}

                </div>

              </div>
            </div>
          </div>

        </section>

        {/* FOOTER */}
        <footer className="dashboard-footer">
          © {year} . All Rights Reserved.
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
