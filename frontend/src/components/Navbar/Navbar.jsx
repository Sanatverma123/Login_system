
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

  // USER NAME
  const username =
    user.name ||
    user.username ||
    user.fullName ||
    "User";

  // USER EMAIL
  const email = user.email || "";

  return (
    <header
      className={`
        fixed top-0 right-0 left-[250px] z-30
        flex h-[76px] items-center justify-between gap-4
        border-b px-[25px]
        shadow-[0_4px_15px_rgba(50,20,90,0.05)]
        transition-colors duration-300
        max-lg:left-0 max-lg:h-[68px] max-lg:px-[15px]
        ${
          darkMode
            ? "border-purple-500/20 bg-[#130d22] text-purple-100"
            : "border-[#e5d9f5] bg-[#fbf1ff] text-[#2e145c]"
        }
      `}
    >
      {/* USER DETAILS */}
      <div className="flex min-w-0 items-center gap-3">

        {/* MOBILE MENU */}
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className={`
            flex h-9 w-9 shrink-0 items-center justify-center
            transition-colors lg:hidden
            ${
              darkMode
                ? "text-purple-300 hover:bg-purple-500/15"
                : "text-[#7025c7] hover:bg-purple-100"
            }
          `}
        >
          <Menu size={23} />
        </button>

        {/* USER ICON */}
        <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center bg-gradient-to-br from-[#6500d9] to-[#a000ff] text-white max-[500px]:h-9 max-[500px]:w-9">
          <UserCircle size={25} />
        </div>

        {/* USER NAME AND EMAIL */}
        <div className="min-w-0">

          <h3
            className={`
              m-0 truncate text-[15px] font-bold
              max-[500px]:text-[13px]
              ${darkMode ? "text-purple-100" : "text-[#2e145c]"}
            `}
          >
            {username}
          </h3>

          <p
            className={`
              mb-0 mt-1 truncate text-xs
              max-[500px]:max-w-[120px] max-[500px]:text-[10px]
              ${darkMode ? "text-purple-300" : "text-[#81758f]"}
            `}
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
          flex h-[42px] shrink-0 items-center justify-center gap-[9px]
          bg-gradient-to-r from-[#6500d9] to-[#a000ff]
          px-[15px] text-[13px] font-semibold text-white
          transition-all duration-300
          hover:from-[#7900f5] hover:to-[#b000ed]
          max-[500px]:h-10 max-[500px]:w-10 max-[500px]:px-0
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
