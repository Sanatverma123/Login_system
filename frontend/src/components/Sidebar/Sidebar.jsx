
import { useNavigate } from "react-router-dom";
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
  try {
    const savedUser =
      localStorage.getItem("loggedInUser") ||
      sessionStorage.getItem("loggedInUser");

    return savedUser ? JSON.parse(savedUser) : {};
  } catch {
    return {};
  }
}

function Sidebar({
  activeMenu = "Dashboard",
  mobileOpen = false,
  onClose,
}) {
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  const user = getLoggedInUser();
  const isAdmin = user.role === "admin";

  const visibleMenuItems = menuItems.filter(
    (item) => !item.adminOnly || isAdmin
  );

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
          border-r transition-transform duration-300 ease-in-out
          ${
            darkMode
              ? "border-purple-500/20 bg-[#080516] text-purple-100"
              : "border-[#e2d5f5] bg-gradient-to-b from-[#f3edff] to-white text-[#382052]"
          }
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* LOGO */}
        <div
          className={`
            relative flex h-[110px] min-h-[110px] items-center justify-center
            border-b px-5 py-[15px]
            ${darkMode ? "border-purple-500/20" : "border-[#e2d5f5]"}
          `}
        >
          <div
            className={`
              flex h-[78px] w-full items-center justify-center
              border bg-[#080516] p-2
              shadow-[0_5px_20px_rgba(80,0,150,0.20)]
              ${darkMode ? "border-purple-500/20" : "border-[#e2d5f5]"}
            `}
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
            className="absolute right-3 top-3 text-[#8050ad] hover:text-purple-700 dark:text-purple-400 dark:hover:text-white lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav
          className={`
            min-h-0 flex-1 overflow-y-auto px-2 py-3
            [&::-webkit-scrollbar]:w-[5px]
            [&::-webkit-scrollbar-thumb]:rounded-full
            ${
              darkMode
                ? "[&::-webkit-scrollbar-thumb]:bg-purple-400/30"
                : "[&::-webkit-scrollbar-thumb]:bg-purple-500/35"
            }
          `}
        >
          <div className="flex flex-col gap-[7px]">
            {visibleMenuItems.map((item) => {
              const Icon = item.icon;
              const active = activeMenu === item.name;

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
                    border px-[15px] py-[11px]
                    text-left text-[13px] font-semibold
                    transition-all duration-300
                    ${
                      active
                        ? "border-purple-300/30 bg-gradient-to-r from-[#6500d9] via-[#8500ed] to-[#a000ff] text-white shadow-[0_5px_15px_rgba(100,0,180,0.25)]"
                        : darkMode
                          ? "border-transparent bg-transparent text-purple-100 hover:bg-purple-500/15"
                          : "border-transparent bg-transparent text-[#382052] hover:bg-[#f0e7ff]"
                    }
                  `}
                >
                  <Icon
                    size={19}
                    className={`shrink-0 ${
                      active
                        ? "text-white"
                        : darkMode
                          ? "text-[#a78bfa]"
                          : "text-[#8050ad]"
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
          className={`
            shrink-0 border-t p-3
            ${
              darkMode
                ? "border-purple-500/20 bg-[#080516]"
                : "border-[#e2d5f5] bg-white"
            }
          `}
        >
          <div
            className={`
              flex items-center gap-[9px] border p-[9px]
              ${
                darkMode
                  ? "border-purple-500/30 bg-[#1b1030]"
                  : "border-[#dfcef5] bg-[#f3edff]"
              }
            `}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8000ff] to-[#d000ff] text-sm font-bold text-white">
              {userInitial}
            </div>

            <div className="min-w-0 flex-1">
              <p
                className={`truncate text-[13px] font-bold ${
                  darkMode ? "text-purple-100" : "text-[#382052]"
                }`}
              >
                {userName}
              </p>

              <p
                className={`overflow-hidden text-ellipsis whitespace-nowrap text-[10px] ${
                  darkMode ? "text-purple-400" : "text-[#8050ad]"
                }`}
              >
                {userEmail}
              </p>

              <p
                className={`text-[9px] font-semibold uppercase tracking-wider ${
                  darkMode ? "text-purple-300" : "text-purple-700"
                }`}
              >
                {user.role || "User"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              className="flex h-8 w-8 shrink-0 items-center justify-center bg-gradient-to-r from-[#a455ff] to-[#bc48f7] text-white transition-all duration-300 hover:from-[#a11ee2] hover:to-[#f50035]"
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
