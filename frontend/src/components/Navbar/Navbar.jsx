
import { useEffect, useState } from "react";
import { Sun, Moon, UserCircle } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [user, setUser] = useState({});
  const [darkMode, setDarkMode] = useState(() => {
    return (
      localStorage.getItem("theme") === "dark" ||
      document.documentElement.classList.contains("dark")
    );
  });

  useEffect(() => {
    try {
      const savedUser = JSON.parse(
        localStorage.getItem("loggedInUser") || "{}"
      );
      setUser(savedUser);
    } catch {
      setUser({});
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !darkMode;

    setDarkMode(newTheme);

    document.documentElement.classList.toggle("dark", newTheme);
    document.documentElement.setAttribute(
      "data-theme",
      newTheme ? "dark" : "light"
    );

    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  const username =
    user.name || user.username || user.fullName || "Admin";

  const email = user.email || "admin@gmail.com";

  return (
    <header className="app-navbar">
      {/* LEFT SIDE */}
      <div className="navbar-user">
        <div className="navbar-user-icon">
          <UserCircle size={25} />
        </div>

        <div className="navbar-user-details">
          <h3>{username}</h3>
          <p>{email}</p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="navbar-actions">
        <button
          type="button"
          className="navbar-theme-toggle"
          onClick={toggleTheme}
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle dark and light theme"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
