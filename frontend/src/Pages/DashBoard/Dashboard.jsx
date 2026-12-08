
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

import Sidebar from "../../components/Sidebar/Sidebar";

const stats = [
  {
    title: "Today's Quotations",
    value: "6",
    icon: ClipboardList,
  },
  {
    title: "Monthly Quotations",
    value: "63",
    icon: ClipboardList,
  },
  {
    title: "Today's PIs",
    value: "10",
    icon: FileText,
  },
  {
    title: "Monthly PIs",
    value: "41",
    icon: FileText,
  },
  {
    title: "Today's POs",
    value: "0",
    icon: ShoppingCart,
  },
  {
    title: "Monthly POs",
    value: "0",
    icon: ShoppingCart,
  },
  {
    title: "Today's Reminders",
    value: "0",
    icon: Bell,
  },
  {
    title: "Total Customers",
    value: "2787",
    icon: Users,
  },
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
    <div className="min-h-screen bg-[#080516] text-white">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Dashboard"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* MAIN CONTENT */}
      <main className="min-h-screen lg:ml-[250px] p-3 sm:p-5 lg:p-7">

        {/* HEADER */}
        <header className="relative overflow-hidden bg-gradient-to-r from-[#24005C] via-[#6500C9] to-[#A000FF]  px-5 py-5 sm:px-7 sm:py-6 shadow-xl shadow-purple-950/50">

          <div className="absolute -right-10 -top-16 w-48 h-48  border-[30px] border-white/10" />

          <div className="absolute right-32 -bottom-20 w-40 h-40  bg-fuchsia-400/10 blur-2xl" />

          <div className="relative z-10 flex items-center gap-4">

            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 bg-white/15 hover:bg-white/25 rounded-lg transition"
            >
              <Menu size={22} />
            </button>

            <div>
              <h2 className="text-lg sm:text-xl font-bold">
                Good Afternoon! 👋
              </h2>

              <p className="text-purple-100 text-sm mt-2">
                Welcome to your Dashboard
              </p>
            </div>

          </div>
        </header>

        {/* PAGE TITLE */}
        <div className="flex items-center gap-3 mt-7 mb-6">

          <div className="w-1.5 h-8 bg-gradient-to-b from-[#D000FF] to-[#315BFF] rounded-full" />

          <h2 className="text-xl font-bold text-white">
            Dashboard
          </h2>

        </div>

        {/* STATISTICS CARDS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group relative overflow-hidden  border border-purple-500/20 bg-gradient-to-br from-[#21004D] via-[#390078] to-[#7000B8] min-h-[100px] p-4 shadow-lg shadow-purple-950/30 hover:border-fuchsia-400/60 hover:shadow-purple-700/20 hover:-translate-y-1 transition-all duration-300"
              >

                <div className="absolute -right-6 -bottom-8 w-28 h-28 rounded-full bg-fuchsia-400/10 group-hover:bg-fuchsia-400/20 transition" />

                <div className="relative z-10 flex items-center gap-3">

                  <div className="w-12 h-12 shrink-0 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-fuchsia-200">
                    <Icon size={23} />
                  </div>

                  <div className="min-w-0">

                    <p className="text-xs sm:text-sm text-purple-200">
                      {item.title}
                    </p>

                    <h3 className="text-2xl font-bold mt-1 text-white">
                      {item.value}
                    </h3>

                  </div>

                </div>

              </div>
            );
          })}

        </section>

        {/* YEAR SELECTOR */}
        <div className="mt-8 mb-5">

          <label className="block text-sm font-semibold text-purple-100 mb-2">
            Select Year
          </label>

          <div className="relative w-44">

            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full h-11 appearance-none px-4 pr-10 border border-purple-500/30 bg-[#160D29] text-white outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
            </select>

            <CalendarDays
              size={17}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-300 pointer-events-none"
            />

          </div>

        </div>

        {/* MONTHLY OVERVIEW */}
        <section className="border border-purple-500/20 bg-[#100B20] p-4 sm:p-6 shadow-xl shadow-purple-950/30">

          {/* CHART HEADER */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-7">

            <div>
              <h3 className="text-lg font-semibold text-white">
                Monthly Overview
              </h3>

              <p className="text-xs text-purple-300 mt-1">
                Quotations, Performas & Purchase Orders
              </p>
            </div>

            <span className="text-xs text-purple-300 bg-purple-500/10 border border-purple-500/20 px-3 py-2 rounded-none">
              Year: {year}
            </span>

          </div>

          {/* CHART LEGEND */}
          <div className="flex flex-wrap items-center gap-5 mb-6 text-xs text-purple-200">

            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-[#315BFF]" />
              Quotations
            </div>

            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-[#D000FF]" />
              Purchase Orders
            </div>

          </div>

          {/* CHART */}
          <div className="w-full overflow-x-auto">

            <div className="min-w-[650px] h-[310px] flex">

              {/* Y AXIS */}
              <div className="w-12 shrink-0 flex flex-col justify-between text-xs text-purple-300 text-right pr-3 pb-8">
                <span>245</span>
                <span>195</span>
                <span>130</span>
                <span>65</span>
                <span>0</span>
              </div>

              {/* CHART AREA */}
              <div className="relative flex-1 border-l border-b border-purple-500/30">

                {/* GRID LINES */}
                <div className="absolute inset-0 flex flex-col justify-between pb-8">

                  {[1, 2, 3, 4, 5].map((line) => (
                    <div
                      key={line}
                      className="w-full border-t border-dashed border-purple-500/20"
                    />
                  ))}

                </div>

                {/* BARS */}
                <div className="relative z-10 h-full flex items-end justify-around px-2">

                  {chartData.map((item) => (

                    <div
                      key={item.month}
                      className="h-full flex-1 flex flex-col items-center justify-end"
                    >

                      <div className="flex-1 w-full flex items-end justify-center gap-1">

                        {/* BLUE BAR */}
                        <div
                          title={`${item.month} Quotations`}
                          style={{ height: `${item.blue}%` }}
                          className="w-3 sm:w-4 rounded-t-sm bg-gradient-to-t from-[#1741C9] to-[#438DFF] hover:brightness-125 transition"
                        />

                        {/* PURPLE BAR */}
                        <div
                          title={`${item.month} Purchase Orders`}
                          style={{ height: `${item.purple}%` }}
                          className="w-3 sm:w-4 rounded-t-sm bg-gradient-to-t from-[#8100D5] to-[#E000FF] hover:brightness-125 transition"
                        />

                      </div>

                      <span className="text-[10px] text-purple-300 mt-2">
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
        <footer className="text-center text-xs text-purple-400/70 mt-7 pb-3">
          © {year} . All Rights Reserved.
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
