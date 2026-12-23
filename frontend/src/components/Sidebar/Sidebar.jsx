
import { useLocation, useNavigate } from "react-router-dom";
import { showSuccess } from "../Toast";
import { useTheme } from "../../Pages/context/ThemeContext.jsx";

import {
  LayoutDashboard,
  Users,
  Package,
  Store,
  ClipboardList,
  UserRound,
  FileText,
  ShoppingCart,
  MessageCircle,
  LogOut,
  X,
} from "lucide-react";

import logo from "../../img/Logo.png";
import { getCurrentUser, ROLE } from "../../utils/permissions.js";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Customers", icon: Users, path: "/customers" },
  { name: "Products", icon: Package, path: "/products" },
  { name: "Suppliers", icon: Store, path: "/suppliers" },
  { name: "Tasks", icon: ClipboardList, path: "/tasks" },
  { name: "Employees", icon: UserRound, path: "/employees", adminOnly: true },
  { name: "Performa Invoice", icon: FileText, path: "/performa-invoice" },
  { name: "Quotation", icon: FileText, path: "/quotation" },
  { name: "Purchase Orders", icon: ShoppingCart, path: "/purchase-orders" },
  { name: "WhatsApp", icon: MessageCircle, path: "/whatsapp" },
];

function getLoggedInUser() {
  return getCurrentUser() || {};
}

function Sidebar({
  activeMenu = "Dashboard",
  mobileOpen = false,
  onClose,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { darkMode } = useTheme();

  // Active menu is always derived from the current route.
  // This also keeps Add/Edit pages highlighted under their parent menu.
  const routeActiveMenu = (() => {
    const path = location.pathname.endsWith("/") ? location.pathname.slice(0, -1) || "/dashboard" : location.pathname;
    if (path === "/dashboard") return "Dashboard";
    if (path.startsWith("/customers") || path === "/add-customer") return "Customers";
    if (path.startsWith("/products") || path === "/add-product") return "Products";
    if (path.startsWith("/suppliers") || path === "/add-supplier") return "Suppliers";
    if (path.startsWith("/tasks") || path === "/add-task") return "Tasks";
    if (path.startsWith("/employees") || path === "/add-employee") return "Employees";
    if (path.startsWith("/performa-invoice") || path === "/add-invoice") return "Performa Invoice";
    if (path.startsWith("/quotation") || path === "/add-quotation") return "Quotation";
    if (path.startsWith("/purchase-orders") || path === "/add-purchase-order") return "Purchase Orders";
    if (path.startsWith("/whatsapp")) return "WhatsApp";
    if (path === "/theme-settings") return "Dashboard";
    return activeMenu;
  })();

  const user = getLoggedInUser();
  const isAdmin = user.role === ROLE.SUPER_ADMIN;

  const visibleMenuItems = menuItems.filter((item) => {
    if (item.adminOnly && !isAdmin) return false;
    return true;
  });

  const userName = user.name || user.username || "User";
  const userEmail = user.email || "";
  const userInitial = userName.charAt(0).toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    sessionStorage.removeItem("loggedInUser");

    showSuccess("Logged out successfully!");
    navigate("/login");
  };

  const closeSidebar = () => {
    onClose?.();
  };

  return (
    <>
      {mobileOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50
          flex h-screen w-[250px] flex-col
          border-r border-[var(--app-border)]
          bg-[var(--app-bg)] text-[var(--app-heading)]
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* LOGO */}
        <div
          className="
            relative flex h-[110px] min-h-[110px]
            items-center justify-center
            border-b border-[var(--app-border)]
            px-5 py-[15px]
          "
        >
          <div
            className="
              flex h-[78px] w-full items-center justify-center
              border border-[var(--app-border)]
              bg-[#080516] p-2
              shadow-[var(--global-shadow)]
            "
          >
            <img
              src={logo}
              alt="Logo"
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close sidebar"
            className="absolute right-3 top-3 text-[var(--app-muted)] hover:text-[var(--primary)] lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="min-h-0 flex-1 overflow-y-auto px-2 py-3">
          <div className="flex flex-col gap-[7px]">
            {visibleMenuItems.map((item) => {
              const Icon = item.icon;
              const active = routeActiveMenu === item.name;

              return (
                <button
                  type="button"
                  key={item.name}
                  onClick={() => {
                    navigate(item.path);
                    closeSidebar();
                  }}
                  className={`
                    flex min-h-[44px] w-full items-center gap-3
                    rounded-[var(--global-radius)]
                    border px-[15px] py-[11px]
                    text-left text-[13px] font-semibold
                    transition-all duration-300
                    ${
                      active
                        ? "border-transparent bg-[var(--primary)] text-white shadow-[var(--global-shadow)]"
                        : "border-transparent bg-transparent text-[var(--app-heading)] hover:bg-[var(--app-surface-soft)]"
                    }
                  `}
                >
                  <Icon
                    size={19}
                    className={`shrink-0 ${
                      active ? "text-white" : "text-[var(--app-muted)]"
                    }`}
                  />

                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* PROFILE */}
        <div
          className="
            shrink-0 border-t border-[var(--app-border)]
            bg-[var(--app-surface)] p-3
          "
        >
          <div
            className="
              flex items-center gap-[9px]
              rounded-[var(--global-radius)]
              border border-[var(--app-border)]
              bg-[var(--app-surface-soft)] p-[9px]
            "
          >
            <div
              className="
                flex h-9 w-9 shrink-0 items-center justify-center
                rounded-full bg-[var(--primary)]
                text-sm font-bold text-white
              "
            >
              {userInitial}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-bold text-[var(--app-heading)]">
                {userName}
              </p>

              <p className="overflow-hidden text-ellipsis whitespace-nowrap text-[10px] text-[var(--app-muted)]">
                {userEmail}
              </p>

              <p className="text-[9px] font-semibold uppercase tracking-wider text-[var(--primary)]">
                {user.role || "User"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              className="
                flex h-8 w-8 shrink-0 items-center justify-center
                rounded-[var(--global-radius)]
                bg-[var(--primary)] text-white
                transition-all duration-300
                hover:bg-[var(--primary-hover)]
              "
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
