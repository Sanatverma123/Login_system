import RHFForm from "../common/RHFForm.jsx";
import { useEffect, useMemo, useState } from "react";
import { Bell, Sun, Moon, UserCircle, Menu, ChevronDown, User, LockKeyhole, LogOut, X, CalendarClock, CheckCircle2, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../Pages/context/ThemeContext.jsx";
import { showError, showSuccess } from "../Toast.jsx";

function readUser() {
  try {
    const raw = localStorage.getItem("loggedInUser") || sessionStorage.getItem("loggedInUser");
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function Navbar({ onMenuClick }) {
  const [user, setUser] = useState(readUser);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [modal, setModal] = useState("");
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState("");
  const [profileForm, setProfileForm] = useState({ name: "", email: "" });
  const [passwordForm, setPasswordForm] = useState({ current: "", next: "", confirm: "" });
  const [tasks, setTasks] = useState([]);
  const [reminders, setReminders] = useState([]);
  const { darkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const loadData = () => {
    setUser(readUser());
    try { setTasks(JSON.parse(localStorage.getItem("tasks") || "[]")); }
    catch { setTasks([]); }
    try { setReminders(JSON.parse(localStorage.getItem("reminders") || "[]")); }
    catch { setReminders([]); }
  };

  useEffect(() => {
    const onShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setGlobalSearchOpen((open) => !open);
        setProfileOpen(false);
        setNotificationOpen(false);
      }
      if (event.key === "Escape") setGlobalSearchOpen(false);
    };
    window.addEventListener("keydown", onShortcut);
    return () => window.removeEventListener("keydown", onShortcut);
  }, []);

  const searchSections = [
    { key: "customers", label: "Customers", route: "/customers", fields: ["name", "customerName", "email", "phone", "company", "gstNumber"] },
    { key: "products", label: "Products", route: "/products", fields: ["name", "productName", "hsn", "description", "uom"] },
    { key: "tasks", label: "Tasks", route: "/tasks", fields: ["customer", "status", "type", "note", "alertDate"] },
    { key: "performaInvoices", label: "Invoices", route: "/performa-invoice", fields: ["invoiceNo", "invoiceNumber", "customer", "customerName", "date", "status"] },
    { key: "quotations", label: "Quotations", route: "/quotation", fields: ["quotationNo", "number", "customer", "customerName", "date", "status"] },
    { key: "purchaseOrders", label: "Purchase Orders", route: "/purchase-orders", fields: ["orderNo", "poNumber", "supplier", "customer", "date", "status"] },
  ];
  const globalResults = globalQuery.trim() ? searchSections.flatMap((section) => {
    let rows = [];
    try { rows = JSON.parse(localStorage.getItem(section.key) || "[]"); } catch { rows = []; }
    if (!Array.isArray(rows)) rows = [];
    return rows.filter((row) => section.fields.some((field) => String(row?.[field] ?? "").toLowerCase().includes(globalQuery.trim().toLowerCase())))
      .slice(0, 5).map((row, index) => ({
        section: section.label, route: section.route, id: row.id ?? index,
        title: row.name || row.customer || row.customerName || row.invoiceNo || row.invoiceNumber || row.quotationNo || row.orderNo || row.productName || row.title || `${section.label} #${index + 1}`,
        detail: row.email || row.phone || row.status || row.date || row.alertDate || row.type || "",
      }));
  }) : [];

  useEffect(() => {
    loadData();
    const onStorage = () => loadData();
    window.addEventListener("storage", onStorage);
    const interval = window.setInterval(loadData, 30000);
    return () => { window.removeEventListener("storage", onStorage); window.clearInterval(interval); };
  }, []);

  const username = user.name || user.username || user.fullName || "User";
  const email = user.email || "";
  const dueTasks = useMemo(() => {
    const today = new Date();
    today.setHours(23, 59, 59, 999);
    const combined = [...tasks, ...reminders.map((item) => ({ ...item, isReminder: true }))];
    return combined.filter((task) => {
      const status = String(task.status || "").toLowerCase();
      if (["completed", "done", "closed"].includes(status)) return false;
      const dateValue = task.alertDate || task.dueDate || task.reminderDate;
      if (!dateValue) return false;
      const date = new Date(dateValue);
      return !Number.isNaN(date.getTime()) && date <= today;
    });
  }, [tasks, reminders]);

  const openProfile = () => {
    setProfileForm({ name: username, email });
    setProfileOpen(false);
    setModal("profile");
  };

  const saveProfile = (event) => {
    event.preventDefault();
    const name = profileForm.name.trim();
    const nextEmail = profileForm.email.trim();
    if (!name || !nextEmail) return showError("Name and email are required.");
    const updated = { ...user, name, username: name, email: nextEmail };
    const storage = localStorage.getItem("loggedInUser") ? localStorage : sessionStorage;
    storage.setItem("loggedInUser", JSON.stringify(updated));
    if (updated.role === "superAdmin") {
      localStorage.setItem("adminName", name);
      localStorage.setItem("adminEmail", nextEmail);
    } else {
      const employees = JSON.parse(localStorage.getItem("employees") || "[]");
      const nextEmployees = employees.map((employee) => String(employee.id) === String(updated.id) ? { ...employee, name, email: nextEmail } : employee);
      localStorage.setItem("employees", JSON.stringify(nextEmployees));
    }
    setUser(updated);
    setModal("");
    showSuccess("Profile updated successfully.");
  };

  const savePassword = (event) => {
    event.preventDefault();
    if (!passwordForm.current || !passwordForm.next || !passwordForm.confirm) return showError("Please fill all password fields.");
    if (passwordForm.next.length < 6) return showError("New password must contain at least 6 characters.");
    if (passwordForm.next !== passwordForm.confirm) return showError("New password and confirm password do not match.");

    if (user.role === "superAdmin") {
      const currentPassword = localStorage.getItem("adminPassword") || "Admin@123";
      if (passwordForm.current !== currentPassword) return showError("Current password is incorrect.");
      localStorage.setItem("adminPassword", passwordForm.next);
    } else {
      const employees = JSON.parse(localStorage.getItem("employees") || "[]");
      const index = employees.findIndex((employee) => String(employee.id) === String(user.id) && employee.password === passwordForm.current);
      if (index < 0) return showError("Current password is incorrect.");
      employees[index] = { ...employees[index], password: passwordForm.next };
      localStorage.setItem("employees", JSON.stringify(employees));
    }
    setPasswordForm({ current: "", next: "", confirm: "" });
    setModal("");
    showSuccess("Password changed successfully.");
  };

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    sessionStorage.removeItem("loggedInUser");
    showSuccess("Logged out successfully.");
    navigate("/login");
  };

  const closeModal = () => setModal("");

  return (
    <>
      {globalSearchOpen && <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 px-3 pt-[12vh]" onMouseDown={(event) => { if (event.target === event.currentTarget) setGlobalSearchOpen(false); }}>
        <section className="w-full max-w-2xl border border-[var(--app-border)] bg-[var(--app-bg)] text-[var(--app-heading)] shadow-2xl">
          <div className="flex items-center gap-3 border-b border-[var(--app-border)] px-4">
            <Search size={20} className="text-[var(--primary)]"/>
            <input autoFocus value={globalQuery} onChange={(event) => setGlobalQuery(event.target.value)} placeholder="Search customers, products, tasks, invoices..." className="h-14 min-w-0 flex-1 bg-transparent text-sm outline-none" />
            <button onClick={() => { setGlobalSearchOpen(false); setGlobalQuery(""); }} className="border border-[var(--app-border)] px-2 py-1 text-xs">ESC</button>
          </div>
          <div className="max-h-[55vh] overflow-y-auto p-2">
            {!globalQuery.trim() ? <p className="px-3 py-5 text-sm text-[var(--app-muted)]">Start typing to search across your app.</p> :
              globalResults.length ? globalResults.map((result, index) => <button key={`${result.section}-${result.id}-${index}`} onClick={() => { setGlobalSearchOpen(false); setGlobalQuery(""); navigate(result.route); }} className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left hover:bg-[var(--app-surface-soft)]">
                <span className="min-w-0"><span className="block truncate text-sm font-semibold">{result.title}</span><span className="block text-xs text-[var(--app-muted)]">{result.section}{result.detail ? ` · ${result.detail}` : ""}</span></span>
                <span className="shrink-0 text-xs text-[var(--primary)]">Open →</span>
              </button>) : <p className="px-3 py-5 text-sm text-[var(--app-muted)]">No matching records found.</p>}
          </div>
          <div className="border-t border-[var(--app-border)] px-4 py-2 text-[11px] text-[var(--app-muted)]">Search includes Customers, Products, Tasks, Invoices, Quotations and Purchase Orders.</div>
        </section>
      </div>}
      <header className="fixed top-0 right-0 left-[250px] z-30 flex h-[76px] items-center justify-between gap-4 border-b border-[var(--app-border)] bg-[var(--app-bg)] px-[25px] text-[var(--app-heading)] shadow-[var(--global-shadow)] transition-all duration-300 max-lg:left-0 max-lg:h-[68px] max-lg:px-[15px]">
        <div className="flex min-w-0 items-center gap-3">
          <button type="button" onClick={onMenuClick} aria-label="Open sidebar" className="flex h-9 w-9 shrink-0 items-center justify-center text-[var(--primary)] hover:bg-[var(--app-surface-soft)] lg:hidden"><Menu size={23} /></button>
          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center bg-[var(--primary)] text-white max-[500px]:h-9 max-[500px]:w-9"><UserCircle size={25} /></div>
          <div className="min-w-0">
            <h3 className="m-0 truncate text-[15px] font-bold max-[500px]:text-[13px]">{username}</h3>
            <p className="mb-0 mt-1 truncate text-xs text-[var(--app-muted)] max-[500px]:max-w-[100px] max-[500px]:text-[10px]">{email}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button type="button" onClick={() => setGlobalSearchOpen(true)} className="hidden h-10 min-w-[210px] items-center gap-2 border border-[var(--app-border)] px-3 text-sm text-[var(--app-muted)] hover:bg-[var(--app-surface-soft)] sm:flex" aria-label="Global search">
            <Search size={17} /><span className="flex-1 text-left">Search anything...</span><kbd className="border border-[var(--app-border)] px-1.5 py-0.5 text-[10px]">Ctrl K</kbd>
          </button>
          <button type="button" onClick={() => setGlobalSearchOpen(true)} className="flex h-10 w-10 items-center justify-center border border-[var(--app-border)] sm:hidden" aria-label="Search"><Search size={19}/></button>
          <div className="relative">
            <button type="button" onClick={() => { setNotificationOpen((v) => !v); setProfileOpen(false); }} aria-label="Notifications" className="relative flex h-10 w-10 items-center justify-center border border-[var(--app-border)] text-[var(--app-heading)] hover:bg-[var(--app-surface-soft)]">
              <Bell size={20} />
              {dueTasks.length > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">{dueTasks.length > 99 ? "99+" : dueTasks.length}</span>}
            </button>
            {notificationOpen && <div className="absolute right-0 top-12 z-50 w-[min(340px,calc(100vw-30px))] border border-[var(--app-border)] bg-[var(--app-bg)] text-[var(--app-heading)] shadow-xl">
              <div className="flex items-center justify-between border-b border-[var(--app-border)] p-4"><div><p className="font-bold">Notifications</p><p className="text-xs text-[var(--app-muted)]">Due tasks and reminders</p></div><button onClick={() => setNotificationOpen(false)} aria-label="Close notifications"><X size={18} /></button></div>
              <div className="max-h-72 overflow-y-auto">
                {dueTasks.length ? dueTasks.map((task) => <div key={task.id} className="flex gap-3 border-b border-[var(--app-border)] p-3"><CalendarClock size={18} className="mt-0.5 shrink-0 text-amber-500" /><div className="min-w-0"><p className="truncate text-sm font-semibold">{task.customer || task.title || task.note || "Reminder"}</p><p className="text-xs text-[var(--app-muted)]">Due: {task.alertDate || task.dueDate || task.reminderDate}{task.alertTime ? ` at ${task.alertTime}` : ""}</p></div></div>) : <div className="p-6 text-center"><CheckCircle2 size={25} className="mx-auto mb-2 text-green-500" /><p className="text-sm text-[var(--app-muted)]">No due tasks or reminders.</p></div>}
              </div>
              <button onClick={() => { setNotificationOpen(false); navigate("/tasks"); }} className="w-full p-3 text-sm font-semibold text-[var(--primary)] hover:bg-[var(--app-surface-soft)]">View all tasks</button>
            </div>}
          </div>

          <div className="relative">
            <button type="button" onClick={() => { setProfileOpen((v) => !v); setNotificationOpen(false); }} className="flex h-10 items-center gap-2 border border-[var(--app-border)] px-3 text-sm font-semibold hover:bg-[var(--app-surface-soft)]"><UserCircle size={19} /><span className="max-[500px]:hidden">{user.role === "superAdmin" ? "Admin" : username}</span><ChevronDown size={15} /></button>
            {profileOpen && <div className="absolute right-0 top-12 z-50 w-52 border border-[var(--app-border)] bg-[var(--app-bg)] py-1 text-[var(--app-heading)] shadow-xl">
              <button onClick={openProfile} className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm hover:bg-[var(--app-surface-soft)]"><User size={17} /> My Profile</button>
              <button onClick={() => { setProfileOpen(false); setPasswordForm({ current: "", next: "", confirm: "" }); setModal("password"); }} className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm hover:bg-[var(--app-surface-soft)]"><LockKeyhole size={17} /> Change Password</button>
              <button onClick={logout} className="flex w-full items-center gap-3 border-t border-[var(--app-border)] px-4 py-3 text-left text-sm text-red-600 hover:bg-red-500/10"><LogOut size={17} /> Logout</button>
            </div>}
          </div>

          <button type="button" onClick={toggleTheme} title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"} aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"} className="flex h-[42px] shrink-0 items-center justify-center gap-[9px] bg-[var(--primary)] px-[15px] text-[13px] font-semibold text-white transition-all duration-300 hover:bg-[var(--primary-hover)] max-[500px]:h-10 max-[500px]:w-10 max-[500px]:px-0">{darkMode ? <Sun size={20} /> : <Moon size={20} />}<span className="max-[500px]:hidden">{darkMode ? "Light Mode" : "Dark Mode"}</span></button>
        </div>
      </header>

      {modal && <div className="fixed inset-0 z-[10001] flex items-center justify-center bg-black/55 p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
        <div className="w-full max-w-md border border-[var(--app-border)] bg-[var(--app-bg)] text-[var(--app-heading)] shadow-2xl">
          <div className="flex items-center justify-between border-b border-[var(--app-border)] p-5"><h2 className="text-lg font-bold">{modal === "profile" ? "My Profile" : "Change Password"}</h2><button onClick={closeModal} aria-label="Close"><X size={20} /></button></div>
          {modal === "profile" ? <RHFForm onSubmit={saveProfile} className="space-y-4 p-5"><div><label className="mb-1 block text-sm font-medium">Full Name</label><input name="name" className="global-input w-full" value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} required /></div><div><label className="mb-1 block text-sm font-medium">Email Address</label><input name="email" type="email" className="global-input w-full" value={profileForm.email} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} required /></div><div className="flex justify-end gap-2 pt-2"><button type="button" onClick={closeModal} className="global-btn">Cancel</button><button type="submit" className="global-btn">Save Profile</button></div></RHFForm> : <RHFForm onSubmit={savePassword} className="space-y-4 p-5">{[{ key: "current", label: "Current Password" }, { key: "next", label: "New Password" }, { key: "confirm", label: "Confirm New Password" }].map((field) => <div key={field.key}><label className="mb-1 block text-sm font-medium">{field.label}</label><input name={field.key} type="password" autoComplete="new-password" className="global-input w-full" value={passwordForm[field.key]} onChange={(e) => setPasswordForm({ ...passwordForm, [field.key]: e.target.value })} required /></div>)}<div className="flex justify-end gap-2 pt-2"><button type="button" onClick={closeModal} className="global-btn">Cancel</button><button type="submit" className="global-btn">Update Password</button></div></RHFForm>}
        </div>
      </div>}
    </>
  );
}

export default Navbar;
