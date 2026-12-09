
import { useEffect, useState } from "react";
import { Sun, Moon, Check } from "lucide-react";

import Sidebar from "../../components/Sidebar/Sidebar";
import "./ThemeSettings.css";

function ThemeSettings() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("appTheme") || "dark";

    setTheme(savedTheme);
    document.documentElement.classList.toggle(
      "dark",
      savedTheme === "dark"
    );
  }, []);

  const changeTheme = (selectedTheme) => {
    setTheme(selectedTheme);

    document.documentElement.classList.toggle(
      "dark",
      selectedTheme === "dark"
    );

    localStorage.setItem("appTheme", selectedTheme);
  };

  return (
    <div className="theme-settings-page">
      <Sidebar
        activeMenu="Theme Settings"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="theme-settings-main">
        <header className="theme-settings-header">
          <button
            className="theme-mobile-menu"
            onClick={() => setSidebarOpen(true)}
          >
            ☰
          </button>

          <div>
            <h1>Theme Settings</h1>
            <p>Customize your dashboard appearance.</p>
          </div>
        </header>

        <section className="theme-settings-content">
          <div className="theme-settings-heading">
            <h2>Choose Appearance</h2>
            <p>Select your preferred application theme.</p>
          </div>

          <div className="theme-options">
            <button
              className={`theme-option ${
                theme === "light" ? "selected" : ""
              }`}
              onClick={() => changeTheme("light")}
            >
              <div className="theme-preview light-preview">
                <div className="preview-sidebar" />
                <div className="preview-content">
                  <div />
                  <div />
                  <div />
                </div>
              </div>

              <div className="theme-option-details">
                <span className="theme-option-icon">
                  <Sun size={21} />
                </span>

                <div>
                  <h3>Light Mode</h3>
                  <p>Clean and bright appearance</p>
                </div>

                {theme === "light" && (
                  <Check className="theme-check" size={21} />
                )}
              </div>
            </button>

            <button
              className={`theme-option ${
                theme === "dark" ? "selected" : ""
              }`}
              onClick={() => changeTheme("dark")}
            >
              <div className="theme-preview dark-preview">
                <div className="preview-sidebar" />
                <div className="preview-content">
                  <div />
                  <div />
                  <div />
                </div>
              </div>

              <div className="theme-option-details">
                <span className="theme-option-icon">
                  <Moon size={21} />
                </span>

                <div>
                  <h3>Dark Mode</h3>
                  <p>Comfortable dark appearance</p>
                </div>

                {theme === "dark" && (
                  <Check className="theme-check" size={21} />
                )}
              </div>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ThemeSettings;
