
import { useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import Navbar from "../Navbar/Navbar";

function MainLayout({ children, activeMenu = "Dashboard" }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen w-full overflow-x-hidden lg:pl-[250px]">
      <Sidebar
        activeMenu={activeMenu}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="min-h-screen w-full min-w-0">
        <Navbar onMenuClick={() => setMobileOpen(true)} />

        <main className="min-h-screen w-full min-w-0 box-border pt-[76px] max-lg:pt-[68px]">
          {children}
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
