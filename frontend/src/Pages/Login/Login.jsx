import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { showSuccess, showError } from "../../components/Toast";
import { Eye, EyeOff, Mail, Lock, ShieldCheck, Sparkles } from "lucide-react";

import Button from "../../components/Button";
import "../../index.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "Admin@123";

const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.email || !formData.password) {
    showError("Please enter email and password!");
    return;
  }

  if (
    formData.email.trim().toLowerCase() !== ADMIN_EMAIL ||
    formData.password !== ADMIN_PASSWORD
  ) {
    showError("Invalid email or password!");
    return;
  }

  if (formData.remember) {
    localStorage.setItem("loggedInUser", ADMIN_EMAIL);
  } else {
    sessionStorage.setItem("loggedInUser", ADMIN_EMAIL);
  }

  showSuccess("Login successful! Welcome back.");
  navigate("/dashboard");
};

  return (
    <div className="login-page">
      <div className="login-card">
        {/* LEFT PANEL */}
        <div className="login-left">
          <div className="login-left-content">
            <div className="login-welcome-badge">
              <Sparkles size={16} />
              Welcome to your workspace
            </div>

            <h1>Start Your Journey</h1>

            <p>
              Access your account, manage your profile and enjoy a secure
              experience.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="login-right">
          <div className="login-content">
            {/* MOBILE LOGO */}
            <div className="login-mobile-logo">
              <div className="w-10 h-10 bg-indigo-600 text-white flex items-center justify-center">
                <ShieldCheck size={23} />
              </div>

              <span className="text-xl font-bold text-slate-900">
                LoginSystem
              </span>
            </div>

            {/* HEADING */}
            <div className="login-heading">
              <p className="welcome">WELCOME BACK</p>

              <h2>Sign in</h2>

              <p>Welcome back! Please enter your details.</p>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="login-form">
              {/* EMAIL */}
              <div className="login-field">
                <label>Email address</label>

                <div className="login-input-wrapper">
                  <Mail size={19} />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="login-input"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="login-field">
                <label>Password</label>

                <div className="login-input-wrapper">
                  <Lock size={19} />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="login-input"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="login-password-toggle"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* REMEMBER */}
              <label className="login-remember">
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                />
                Remember me
              </label>

              {/* BUTTON */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                className="h-12 sm:h-14 rounded-none"
              >
                LOG IN
              </Button>
            </form>

            {/* SECURITY */}
            <div className="login-security">
              <ShieldCheck size={15} />
              Your information is protected and secure.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
