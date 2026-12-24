
import { useEffect, useState } from "react";

import {
  Sun,
  Moon,
  UserCircle,
  Menu,
} from "lucide-react";

import { useTheme } from "../../Pages/context/ThemeContext.jsx";

function Navbar({ onMenuClick }) {
  const [user, setUser] = useState({});
  const { darkMode, toggleTheme } = useTheme();

  useEffect(() => {
    const loadUser = () => {
      try {
        const savedUser =
          localStorage.getItem("loggedInUser") ||
          sessionStorage.getItem("loggedInUser");

        setUser(savedUser ? JSON.parse(savedUser) : {});
      } catch {
        setUser({});
      }
    };

    loadUser();

    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
    };
  }, []);

  const username =
    user.name ||
    user.username ||
    user.fullName ||
    "User";

  const email = user.email || "";

  return (
    <header
      className="
        fixed top-0 right-0 left-[250px] z-30
        flex h-[76px] items-center justify-between gap-4
        border-b border-[var(--app-border)]
        bg-[var(--app-bg)]
        px-[25px]
        text-[var(--app-heading)]
        shadow-[var(--global-shadow)]
        transition-all duration-300
        max-lg:left-0 max-lg:h-[68px] max-lg:px-[15px]
      "
    >
      {/* USER DETAILS */}
      <div className="flex min-w-0 items-center gap-3">

        {/* MOBILE MENU */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="
            flex h-9 w-9 shrink-0 items-center justify-center
            rounded-[var(--global-radius)]
            text-[var(--primary)]
            transition-colors
            hover:bg-[var(--app-surface-soft)]
            lg:hidden
          "
        >
          <Menu size={23} />
        </button>

        {/* USER ICON */}
        <div
          className="
            flex h-[42px] w-[42px] shrink-0
            items-center justify-center
            rounded-[var(--global-radius)]
            bg-[var(--primary)] text-white
            max-[500px]:h-9 max-[500px]:w-9
          "
        >
          <UserCircle size={25} />
        </div>

        {/* USER NAME AND EMAIL */}
        <div className="min-w-0">

          <h3
            className="
              m-0 truncate text-[15px] font-bold
              text-[var(--app-heading)]
              max-[500px]:text-[13px]
            "
          >
            {username}
          </h3>

          <p
            className="
              mb-0 mt-1 truncate text-xs
              text-[var(--app-muted)]
              max-[500px]:max-w-[120px]
              max-[500px]:text-[10px]
            "
          >
            {email}
          </p>

        </div>
      </div>

      {/* THEME TOGGLE */}
      <button
        type="button"
        onClick={toggleTheme}
        title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        aria-label={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        className="
          flex h-[42px] shrink-0 items-center justify-center
          gap-[9px] rounded-[var(--global-radius)]
          bg-[var(--primary)] px-[15px]
          text-[13px] font-semibold text-white
          transition-all duration-300
          hover:bg-[var(--primary-hover)]
          max-[500px]:h-10 max-[500px]:w-10
          max-[500px]:px-0
        "
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}

        <span className="max-[500px]:hidden">
          {darkMode ? "Light Mode" : "Dark Mode"}
        </span>
      </button>
    </header>
  );
}

export default Navbar;
