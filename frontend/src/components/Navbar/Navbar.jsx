import { useEffect, useState } from "react";
import { Sun, Moon, UserCircle } from "lucide-react";
import { useTheme } from "../../Pages/context/ThemeContext.jsx";
import "./Navbar.css";

function Navbar() {
  const [user, setUser] = useState({});
  const { darkMode, toggleTheme } = useTheme();

  useEffect(() => {
    try {
      setUser(JSON.parse(localStorage.getItem("loggedInUser") || "{}"));
    } catch {
      setUser({});
    }
  }, []);

  const username = user.name || user.username || user.fullName || "Admin";
  const email = user.email || "admin@gmail.com";

  return (
    <header className="app-navbar">
      <div className="navbar-user">
        <div className="navbar-user-icon">
          <UserCircle size={25} />
        </div>

        <div className="navbar-user-details">
          <h3>{username}</h3>
          <p>{email}</p>
        </div>
      </div>

      <div className="navbar-actions">
        <button
          type="button"
          className="navbar-theme-toggle"
          onClick={toggleTheme}
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;