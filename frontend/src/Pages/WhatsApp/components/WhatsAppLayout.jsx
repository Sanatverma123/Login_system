
import { useLocation } from "react-router-dom";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";

export default function WhatsAppLayout({ children }) {
  const location = useLocation();

  const currentPath = location.pathname.toLowerCase();

  const activeMenu = currentPath.includes("/whatsapp")
    ? "WhatsApp Campaign"
    : "Dashboard";

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Sidebar activeMenu={activeMenu} />

      <Navbar />

      <main className="ml-[250px] pt-[76px] p-6 min-h-screen">
        {children}
      </main>
    </div>
  );
}
