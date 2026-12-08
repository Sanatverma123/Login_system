
import { useNavigate } from "react-router-dom";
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

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  return (
    <>
      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-[250px]
        bg-gradient-to-b from-[#100921] via-[#0D071A] to-[#080516]
        border-r border-purple-500/20 flex flex-col
        transition-transform duration-300
        ${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >

        {/* LOGO SECTION */}
        <div className="relative h-[110px] shrink-0 flex items-center justify-center px-5 border-b border-purple-500/20">

          <div className="w-full h-[78px] bg-[#080516] border border-purple-500/30 p-2 flex items-center justify-center shadow-lg shadow-purple-950/40">

            <img
              src={logo}
              alt="Sanat Verma Logo"
              className="max-w-full max-h-full object-contain"
            />

          </div>

          <button
            onClick={onClose}
            className="absolute right-3 top-3 lg:hidden text-purple-300 hover:text-white"
          >
            <X size={22} />
          </button>

        </div>

        {/* MENU ITEMS */}
        <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-2">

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
                className={`group w-full flex items-center gap-3 px-4 py-3  text-sm font-semibold transition-all duration-300
                ${
                  active
                    ? "bg-gradient-to-r from-[#6500D9] via-[#8500ED] to-[#A000FF] text-white shadow-lg shadow-purple-900/50 border border-purple-400/30"
                    : "text-purple-200 hover:bg-purple-500/15 hover:text-white"
                }`}
              >

                <Icon
                  size={19}
                  className={`shrink-0 ${
                    active
                      ? "text-white"
                      : "text-purple-400 group-hover:text-fuchsia-300"
                  }`}
                />

                <span>{item.name}</span>

              </button>
            );
          })}

        </nav>

        {/* PROFILE SECTION */}
        <div className="shrink-0 p-3 border-t border-purple-500/20">

          <div className="bg-gradient-to-r from-[#1B1030] to-[#24103D] border border-purple-500/30 rounded-xl p-2 flex items-center gap-2 shadow-lg">

            {/* PROFILE AVATAR */}
            <div className="w-9 h-9 shrink-0 rounded-full bg-gradient-to-br from-[#8000FF] to-[#D000FF] text-white flex items-center justify-center font-bold shadow-md shadow-purple-900/50">
              A
            </div>

            {/* USER DETAILS */}
            <div className="flex-1 min-w-0">

              <p className="text-sm font-bold text-white">
               Admin 
              </p>

              <p className="text-[10px] text-purple-300 truncate">
                admin@example.com
              </p>

            </div>

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              title="Logout"
              className="w-8 h-8 shrink-0 rounded-full bg-gradient-to-r from-red-600 to-rose-500 text-white flex items-center justify-center hover:from-red-700 hover:to-rose-600 transition shadow-md"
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
