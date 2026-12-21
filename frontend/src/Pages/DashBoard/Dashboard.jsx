
import { useEffect, useState } from "react";

import {
  CalendarDays,
  ClipboardList,
  FileText,
  Bell,
  Users,
  ShoppingCart,
} from "lucide-react";

import MainLayout from "../../components/Layout/MainLayout";

function readRows(...keys) {
  for (const key of keys) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(value)) return value;
    } catch { /* try next legacy key */ }
  }
  return [];
}
function dateOf(row) {
  const raw = row?.date || row?.createdAt || row?.created_at || row?.invoiceDate || row?.quotationDate;
  if (!raw) return null;
  const date = new Date(raw);
  return Number.isNaN(date.getTime()) ? null : date;
}
function countInMonth(rows, now) {
  return rows.filter((row) => { const d = dateOf(row); return d && d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth(); }).length;
}
function countToday(rows, now) {
  return rows.filter((row) => { const d = dateOf(row); return d && d.toDateString() === now.toDateString(); }).length;
}
function getStats() {
  const now = new Date();
  const quotations = readRows("quotations", "quotation", "quotes");
  const invoices = readRows("performaInvoices", "performaInvoice", "invoices");
  const orders = readRows("purchaseOrders", "purchase-orders", "purchase_orders");
  const reminders = readRows("reminders");
  const customers = readRows("customers");
  return [
    { title: "Today's Quotations", value: countToday(quotations, now), icon: ClipboardList },
    { title: "Monthly Quotations", value: countInMonth(quotations, now), icon: ClipboardList },
    { title: "Today's PIs", value: countToday(invoices, now), icon: FileText },
    { title: "Monthly PIs", value: countInMonth(invoices, now), icon: FileText },
    { title: "Today's POs", value: countToday(orders, now), icon: ShoppingCart },
    { title: "Monthly POs", value: countInMonth(orders, now), icon: ShoppingCart },
    { title: "Today's Reminders", value: countToday(reminders, now), icon: Bell },
    { title: "Total Customers", value: customers.length, icon: Users },
  ];
}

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
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [stats, setStats] = useState(getStats);
  useEffect(() => {
    const refresh = () => setStats(getStats());
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);
    const timer = window.setInterval(refresh, 1000);
    return () => { window.removeEventListener("storage", refresh); window.removeEventListener("focus", refresh); window.clearInterval(timer); };
  }, []);

  return (
    <MainLayout activeMenu="Dashboard">
      <div
        className="
          min-h-screen p-3 lg:p-5 xl:p-7
          bg-[var(--app-bg)]
          text-[var(--app-heading)]
          transition-colors duration-300
        "
      >
        {/* HEADER */}
        <header
          className="
            relative overflow-hidden
            rounded-[var(--global-radius)]
            bg-[var(--primary)]
            px-5 py-5 sm:px-7 sm:py-6
            shadow-[var(--global-shadow)]
          "
        >
          <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 border-[30px] border-white/10" />

          <div className="pointer-events-none absolute -bottom-20 right-32 h-40 w-40 bg-fuchsia-400/10 blur-[32px]" />

          <div className="relative z-10">
            <h2 className="text-lg font-bold text-white sm:text-xl">
              Good Afternoon! 👋
            </h2>

            <p className="mt-2 text-sm text-purple-100">
              Welcome to your Dashboard
            </p>
          </div>
        </header>

        {/* PAGE TITLE */}
        <div className="mb-6 mt-7 flex items-center gap-3">
          <div className="h-8 w-1.5 bg-[var(--primary-hover)]" />

          <h2 className="text-xl font-bold text-[var(--app-heading)]">
            Dashboard
          </h2>
        </div>

        {/* STATISTICS CARDS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="
                  dashbord-card relative min-h-[100px]
                  overflow-hidden p-4
                  transition-all duration-300
                "
              >
                <div className="absolute -bottom-8 -right-6 h-28 w-28 rounded-full bg-[var(--primary)]/10" />

                <div className="relative z-10 flex items-center gap-3">
                  <div
                    className="
                      flex h-12 w-12 shrink-0
                      items-center justify-center
                      rounded-[var(--global-radius)]
                      border border-[var(--app-border)]
                      bg-[var(--app-surface-soft)]
                      text-[var(--primary)]
                    "
                  >
                    <Icon size={23} />
                  </div>

                  <div>
                    <p className="text-[13px] text-[var(--app)]">
                      {item.title}
                    </p>

                    <h3 className="mt-1 text-2xl font-bold text-[var(--app)]">
                      {item.value}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* YEAR SELECTOR */}
        <div className="mb-5 my-8">
          <label className="mb-2 block text-sm font-semibold text-[var(--app-heading)]">
            Select Year
          </label>

          <div className="relative w-44">
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="
                global-input appearance-none pr-10
                outline-none
                focus:border-[var(--primary)]
                focus:shadow-[0_0_0_2px_var(--app-border)]
              "
            >
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
            </select>

            <CalendarDays
              size={17}
              className="
                pointer-events-none absolute right-3 top-1/2
                -translate-y-1/2
                text-[var(--primary)]
              "
            />
          </div>
        </div>

        {/* MONTHLY OVERVIEW */}
        <section className="global-card p-4 shadow-[var(--global-shadow)] sm:p-6">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-[var(--app-heading)]">
                Monthly Overview
              </h3>

              <p className="mt-1 text-xs text-[var(--app-muted)]">
                Quotations, Performas & Purchase Orders
              </p>
            </div>

            <span
              className="
                rounded-[var(--global-radius)]
                border border-[var(--app-border)]
                bg-[var(--app-surface-soft)]
                px-3 py-2 text-xs
                text-[var(--app-heading)]
              "
            >
              Year: {year}
            </span>
          </div>

          {/* CHART LEGEND */}
          <div className="mb-6 flex flex-wrap items-center gap-5 text-xs text-[var(--app-text)]">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 bg-[#315BFF]" />
              Quotations
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 bg-[#D000FF]" />
              Purchase Orders
            </div>
          </div>

          {/* CHART */}
          <div className="w-full overflow-x-auto">
            <div className="flex h-[310px] min-w-[650px]">
              {/* Y AXIS */}
              <div className="flex w-12 shrink-0 flex-col justify-between pr-3 pb-8 text-right text-xs text-[var(--app-muted)]">
                <span>245</span>
                <span>195</span>
                <span>130</span>
                <span>65</span>
                <span>0</span>
              </div>

              {/* CHART AREA */}
              <div className="relative flex-1 border-b border-l border-[var(--app-border)]">
                {/* GRID LINES */}
                <div className="absolute inset-0 flex flex-col justify-between pb-8">
                  {[1, 2, 3, 4, 5].map((line) => (
                    <div
                      key={line}
                      className="w-full border-t border-dashed border-[var(--app-border)]"
                    />
                  ))}
                </div>

                {/* BARS */}
                <div className="relative z-10 flex h-full items-end justify-around px-2">
                  {chartData.map((item) => (
                    <div
                      key={item.month}
                      className="flex h-full flex-1 flex-col items-center justify-end"
                    >
                      <div className="flex w-full flex-1 items-end justify-center gap-1">
                        <div
                          title={`${item.month} Quotations`}
                          style={{ height: `${item.blue}%` }}
                          className="
                            w-4 rounded-t-[3px]
                            bg-gradient-to-t from-[#1741C9] to-[#438DFF]
                            transition duration-300 hover:brightness-125
                          "
                        />

                        <div
                          title={`${item.month} Purchase Orders`}
                          style={{ height: `${item.purple}%` }}
                          className="
                            w-4 rounded-t-[3px]
                            bg-gradient-to-t from-[#8100D5] to-[#E000FF]
                            transition duration-300 hover:brightness-125
                          "
                        />
                      </div>

                      <span className="mt-2 text-[10px] text-[var(--app-muted)]">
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
        <footer className="mt-7 pb-3 text-center text-xs text-[var(--app-muted)]">
          © {year} . All Rights Reserved.
        </footer>
      </div>
    </MainLayout>
  );
}

export default Dashboard;
