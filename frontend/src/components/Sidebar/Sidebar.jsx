
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { showSuccess } from "../Toast";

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
  Sun,
  Moon,
} from "lucide-react";

import logo from "../../img/Logo.png";
import "./Sidebar.css";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "Customers", icon: Users, path: "/customers" },
  { name: "Products", icon: Package, path: "/products" },
  { name: "Suppliers", icon: Store, path: "/suppliers" },
  { name: "Tasks", icon: ClipboardList, path: "/tasks" },
  { name: "Employees", icon: UserRound, path: "/employees" },
  { name: "Performa Invoice", icon: FileText, path: "/performa-invoice" },
  { name: "Quotation", icon: FileText, path: "/quotation" },
  { name: "Purchase Orders", icon: ShoppingCart, path: "/purchase-orders" },
  { name: "WhatsApp", icon: MessageCircle, path: "/whatsapp" },
];

function Sidebar({
  activeMenu = "Dashboard",
  mobileOpen = false,
  onClose,
}) {
  const navigate = useNavigate();

  // THEME STATE
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("appTheme") !== "light"
  );

  // APPLY THEME
  useEffect(() => {
    const theme = darkMode ? "dark" : "light";

    // Set theme attribute for all pages
    document.documentElement.setAttribute("data-theme", theme);

    // Maintain dark class for existing CSS
    document.documentElement.classList.toggle("dark", darkMode);

    // Save selected theme
    localStorage.setItem("appTheme", theme);
  }, [darkMode]);

  // TOGGLE THEME
  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    showSuccess("Logged out successfully!");
    navigate("/login");
  };

  return (
    <>
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={onClose} />
      )}

      <aside
        className={`app-sidebar ${
          mobileOpen ? "sidebar-open" : ""
        }`}
      >
        {/* LOGO */}
        <div className="sidebar-logo-section">
          <div className="sidebar-logo-box">
            <img src={logo} alt="Logo" />
          </div>

          <button
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="sidebar-navigation">

          {/* THEME TOGGLE */}
          <button
            className="sidebar-theme-toggle"
            onClick={toggleTheme}
            title={
              darkMode
                ? "Switch to Light Mode"
                : "Switch to Dark Mode"
            }
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}

            <span>
              {darkMode ? "Light Mode" : "Dark Mode"}
            </span>
          </button>

          {/* MENU ITEMS */}
          <div className="sidebar-menu-list">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activeMenu === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    navigate(item.path);
                    onClose?.();
                  }}
                  className={`sidebar-menu-item ${
                    active ? "sidebar-menu-active" : ""
                  }`}
                >
                  <Icon
                    size={19}
                    className="sidebar-menu-icon"
                  />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* PROFILE */}
        <div className="sidebar-profile-section">
          <div className="sidebar-profile-card">
            <div className="sidebar-avatar">A</div>

            <div className="sidebar-user-details">
              <p className="sidebar-user-name">Admin</p>
              <p className="sidebar-user-email">
                admin@example.com
              </p>
            </div>

            <button
              onClick={handleLogout}
              title="Logout"
              className="sidebar-logout-btn"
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
