import { useState } from "react";
import {
  CalendarDays,
  ClipboardList,
  FileText,
  Bell,
  Users,
  ShoppingCart,
} from "lucide-react";

import MainLayout from "../../components/Layout/MainLayout";
import { useTheme } from "../context/ThemeContext";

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
  const [year, setYear] = useState("2026");
  const { darkMode } = useTheme();

  return (
    <MainLayout activeMenu="Dashboard">
      <div
        className={`min-h-screen p-3 lg:p-5 xl:p-7 transition-colors duration-300 ${
          darkMode ? "bg-[#080516] text-white" : "bg-[#F7F4FC] text-[#24143D]"
        }`}
      >
        {/* HEADER */}
        <header className="relative overflow-hidden px-5 py-5 sm:px-7 sm:py-6 bg-gradient-to-r from-[#24005C] via-[#6500C9] to-[#A000FF] shadow-[0_20px_25px_-5px_rgba(88,28,135,0.30)]">
          <div className="absolute -right-10 -top-16 w-48 h-48 border-[30px] border-white/10 pointer-events-none" />

          <div className="absolute right-32 -bottom-20 w-40 h-40 bg-fuchsia-400/10 blur-[32px] pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Good Afternoon! 👋
            </h2>

            <p className="text-purple-100 text-sm mt-2">
              Welcome to your Dashboard
            </p>
          </div>
        </header>

        {/* PAGE TITLE */}
        <div className="flex items-center gap-3 mt-7 mb-6">
          <div className="w-1.5 h-8 bg-gradient-to-b from-[#D000FF] to-[#315BFF]" />

          <h2 className="text-xl font-bold">Dashboard</h2>
        </div>

        {/* STATISTICS CARDS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="relative min-h-[100px] overflow-hidden p-4 border border-purple-500/20 bg-gradient-to-br from-[#21004D] via-[#390078] to-[#7000B8] shadow-[0_10px_15px_-3px_rgba(88,28,135,0.20)] transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-400/60"
              >
                <div className="absolute w-28 h-28 -right-6 -bottom-8 rounded-full bg-fuchsia-400/10" />

                <div className="relative z-10 flex items-center gap-3">
                  <div className="w-12 h-12 shrink-0 flex items-center justify-center text-fuchsia-200 bg-white/10 border border-white/10">
                    <Icon size={23} />
                  </div>

                  <div>
                    <p className="text-[#E9D5FF] text-[13px]">{item.title}</p>

                    <h3 className="mt-1 text-2xl font-bold text-white">
                      {item.value}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* YEAR SELECTOR */}
        <div className="my-8 mb-5">
          <label
            className={`block mb-2 text-sm font-semibold ${
              darkMode ? "text-purple-100" : "text-[#49336B]"
            }`}
          >
            Select Year
          </label>

          <div className="relative w-44">
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className={`appearance-none w-full h-11 pl-4 pr-10 border outline-none focus:border-fuchsia-500 focus:shadow-[0_0_0_2px_rgba(168,85,247,0.20)] ${
                darkMode
                  ? "text-white bg-[#160D29] border-purple-500/30"
                  : "text-[#24143D] bg-white border-purple-300"
              }`}
            >
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
            </select>

            <CalendarDays
              size={17}
              className={`absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none ${
                darkMode ? "text-purple-200" : "text-purple-600"
              }`}
            />
          </div>
        </div>

        {/* MONTHLY OVERVIEW */}
        <section
          className={`p-4 sm:p-6 border shadow-[0_20px_25px_-5px_rgba(88,28,135,0.20)] ${
            darkMode
              ? "bg-[#100B20] border-purple-500/20"
              : "bg-white border-purple-200"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-7">
            <div>
              <h3 className="text-lg font-semibold">Monthly Overview</h3>

              <p
                className={`mt-1 text-xs ${
                  darkMode ? "text-purple-300" : "text-[#79658F]"
                }`}
              >
                Quotations, Performas & Purchase Orders
              </p>
            </div>

            <span
              className={`px-3 py-2 text-xs border ${
                darkMode
                  ? "text-purple-300 bg-purple-500/10 border-purple-500/20"
                  : "text-purple-700 bg-purple-50 border-purple-200"
              }`}
            >
              Year: {year}
            </span>
          </div>

          {/* CHART LEGEND */}
          <div
            className={`flex flex-wrap items-center gap-5 mb-6 text-xs ${
              darkMode ? "text-purple-100" : "text-[#49336B]"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#315BFF]" />
              Quotations
            </div>

            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#D000FF]" />
              Purchase Orders
            </div>
          </div>

          {/* CHART */}
          <div className="w-full overflow-x-auto">
            <div className="flex min-w-[650px] h-[310px]">
              {/* Y AXIS */}
              <div
                className={`w-12 shrink-0 flex flex-col justify-between pr-3 pb-8 text-xs text-right ${
                  darkMode ? "text-purple-300" : "text-[#79658F]"
                }`}
              >
                <span>245</span>
                <span>195</span>
                <span>130</span>
                <span>65</span>
                <span>0</span>
              </div>

              {/* CHART AREA */}
              <div
                className={`relative flex-1 border-l border-b ${
                  darkMode ? "border-purple-500/20" : "border-purple-200"
                }`}
              >
                {/* GRID LINES */}
                <div className="absolute inset-0 flex flex-col justify-between pb-8">
                  {[1, 2, 3, 4, 5].map((line) => (
                    <div
                      key={line}
                      className={`w-full border-t border-dashed ${
                        darkMode ? "border-purple-500/20" : "border-purple-200"
                      }`}
                    />
                  ))}
                </div>

                {/* BARS */}
                <div className="relative z-10 flex justify-around items-end h-full px-2">
                  {chartData.map((item) => (
                    <div
                      key={item.month}
                      className="flex flex-1 flex-col items-center justify-end h-full"
                    >
                      <div className="flex flex-1 items-end justify-center gap-1 w-full">
                        <div
                          title={`${item.month} Quotations`}
                          style={{ height: `${item.blue}%` }}
                          className="w-4 rounded-t-[3px] bg-gradient-to-t from-[#1741C9] to-[#438DFF] transition duration-300 hover:brightness-125"
                        />

                        <div
                          title={`${item.month} Purchase Orders`}
                          style={{ height: `${item.purple}%` }}
                          className="w-4 rounded-t-[3px] bg-gradient-to-t from-[#8100D5] to-[#E000FF] transition duration-300 hover:brightness-125"
                        />
                      </div>

                      <span
                        className={`mt-2 text-[10px] ${
                          darkMode ? "text-purple-300" : "text-[#79658F]"
                        }`}
                      >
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
        <footer
          className={`mt-7 pb-3 text-xs text-center ${
            darkMode ? "text-purple-400/70" : "text-[#79658F]"
          }`}
        >
          © {year} . All Rights Reserved.
        </footer>
      </div>
    </MainLayout>
  );
}

export default Dashboard;
