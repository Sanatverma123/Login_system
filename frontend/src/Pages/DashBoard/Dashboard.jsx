import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  ClipboardList,
  FileText,
  Bell,
  Users,
  ShoppingCart,
} from "lucide-react";
import MainLayout from "../../components/Layout/MainLayout";

const readRows = (...keys) => {
  for (const key of keys) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(value)) return value;
    } catch {}
  }
  return [];
};
const getDate = (row) => {
  const raw =
    row?.date ||
    row?.createdAt ||
    row?.created_at ||
    row?.invoiceDate ||
    row?.quotationDate ||
    row?.alertDate ||
    row?.dueDate;
  if (!raw) return null;
  const date = new Date(raw);
  return Number.isNaN(date.getTime()) ? null : date;
};
const isInRange = (date, range, now) => {
  if (!date) return false;
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  if (range === "Today") return date >= start && date <= now;
  if (range === "This Week") {
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    return date >= start && date <= now;
  }
  if (range === "This Month") {
    start.setDate(1);
    return date >= start && date <= now;
  }
  if (range === "This Year") {
    start.setMonth(0, 1);
    return date >= start && date <= now;
  }
  return true;
};

export default function Dashboard() {
  const [range, setRange] = useState("This Month");
  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    const update = () => setRefresh((v) => v + 1);
    window.addEventListener("storage", update);
    window.addEventListener("focus", update);
    const timer = window.setInterval(update, 5000);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("focus", update);
      window.clearInterval(timer);
    };
  }, []);

  const now = new Date();
  const data = useMemo(
    () => ({
      quotations: readRows("quotations", "quotation", "quotes"),
      invoices: readRows("performaInvoices", "performaInvoice", "invoices"),
      orders: readRows("purchaseOrders", "purchase-orders", "purchase_orders"),
      reminders: readRows("reminders"),
      customers: readRows("customers"),
      tasks: readRows("tasks"),
    }),
    [refresh],
  );
  const count = (rows) =>
    rows.filter((row) => isInRange(getDate(row), range, now)).length;
  const stats = [
    {
      title: `${range} Quotations`,
      value: count(data.quotations),
      icon: ClipboardList,
    },
    { title: `${range} Invoices`, value: count(data.invoices), icon: FileText },
    {
      title: `${range} Purchase Orders`,
      value: count(data.orders),
      icon: ShoppingCart,
    },
    { title: `${range} Tasks`, value: count(data.tasks), icon: ClipboardList },
    { title: `${range} Reminders`, value: count(data.reminders), icon: Bell },
    { title: "Total Customers", value: data.customers.length, icon: Users },
  ];
  const chartRows = [
    ["Quotations", data.quotations],
    ["Invoices", data.invoices],
    ["Purchase Orders", data.orders],
  ].map(([label, rows]) => ({ label, value: count(rows) }));
  const maxValue = Math.max(1, ...chartRows.map((row) => row.value));

  return (
    <MainLayout activeMenu="Dashboard">
      <div className="min-h-screen bg-[var(--app-bg)] p-3 text-[var(--app-heading)] transition-colors sm:p-5 xl:p-7">
        <header className="relative overflow-hidden bg-[var(--primary)] px-5 py-6 shadow-[var(--global-shadow)] sm:px-7">
          <h2 className="text-xl font-bold text-white">
            Welcome to your Dashboard 👋
          </h2>
          <p className="mt-2 text-sm text-purple-100">
            Your business activity at a glance
          </p>
        </header>
        <div className="my-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold">Dashboard Overview</h2>
            <p className="mt-1 text-sm text-[var(--app-muted)]">
              Filter KPIs and charts by date range.
            </p>
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold">
            <CalendarDays size={18} className="text-[var(--primary)]" />
            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
              className="global-input min-w-[160px]"
            >
              {["Today", "This Week", "This Month", "This Year"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map(({ title, value, icon: Icon }) => (
            <article
              key={title}
              className="dashbord-card !text-white relative min-h-[110px] overflow-hidden p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center border border-[var(--app-border)] bg-[var(--app-surface-soft)] text-[var(--primary)]">
                  <Icon size={23} />
                </div>
                <div>
                  <p className="text-sm text-[var(--app-muted)]">{title}</p>
                  <p className="mt-1 text-2xl font-bold">{value}</p>
                </div>
              </div>
            </article>
          ))}
        </section>
        <section className="global-card mt-7 p-4 shadow-[var(--global-shadow)] sm:p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold">Activity Summary</h3>
            <p className="mt-1 text-xs text-[var(--app-muted)]">
              {range} records across your business
            </p>
          </div>
          <div className="space-y-6">
            {chartRows.map((row) => (
              <div key={row.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span>{row.label}</span>
                  <strong>{row.value}</strong>
                </div>
                <div className="h-3 overflow-hidden bg-[var(--app-surface-soft)]">
                  <div
                    className="h-full bg-[var(--primary)] transition-all"
                    style={{ width: `${(row.value / maxValue) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
        <footer className="mt-7 pb-3 text-center text-xs text-[var(--app-muted)]">
          © {now.getFullYear()} . All Rights Reserved.
        </footer>
      </div>
    </MainLayout>
  );
}
