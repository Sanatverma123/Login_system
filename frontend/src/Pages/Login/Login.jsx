import RHFForm from "../../components/common/RHFForm.jsx";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { showSuccess, showError } from "../../components/Toast";
import Button from "../../components/Button";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const ADMIN_EMAIL = localStorage.getItem("adminEmail") || "admin@gmail.com";
  const ADMIN_PASSWORD = localStorage.getItem("adminPassword") || "Admin@123";

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = formData.email.trim().toLowerCase();
    const password = formData.password;

    if (!email || !password) {
      showError("Please enter email and password!");
      return;
    }

    let userData = null;

    // ADMIN LOGIN
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      userData = {
        id: "admin",
        name: localStorage.getItem("adminName") || "Admin",
        username: localStorage.getItem("adminName") || "Admin",
        email: ADMIN_EMAIL,
        role: "superAdmin",
      };
    } else {
      // EMPLOYEE LOGIN
      let employees = [];

      try {
        employees = JSON.parse(localStorage.getItem("employees") || "[]");
      } catch {
        employees = [];
      }

      const employee = employees.find(
        (item) =>
          item.email?.trim().toLowerCase() === email &&
          item.password === password
      );

      if (employee) {
        userData = {
          id: employee.id,
          name: employee.name || "Employee",
          username: employee.name || "Employee",
          email: employee.email,
          role: "executive",
        };
      }
    }

    if (!userData) {
      showError("Invalid email or password!");
      return;
    }

    // Clear previous login
    localStorage.removeItem("loggedInUser");
    sessionStorage.removeItem("loggedInUser");

    // Save current login
    const storage = formData.remember ? localStorage : sessionStorage;
    storage.setItem("loggedInUser", JSON.stringify(userData));

    showSuccess(
      userData.role === "superAdmin"
        ? "SuperAdmin login successful!"
        : "Executive login successful!"
    );

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen w-full bg-[#f5f0ff] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto flex min-h-[calc(100vh-32px)] w-full max-w-[1200px] overflow-hidden border border-purple-100 bg-white shadow-2xl sm:min-h-[calc(100vh-48px)] lg:min-h-[calc(100vh-64px)]">

        {/* LEFT PANEL */}
        <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-700 via-violet-700 to-purple-900 p-10 text-white lg:flex xl:p-14">
          <div className="absolute -right-28 -top-28 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center bg-white/15">
              <ShieldCheck size={27} />
            </div>

            <span className="text-2xl font-bold tracking-wide">
              LoginSystem
            </span>
          </div>

          <div className="relative z-10 max-w-[450px]">
            <div className="mb-7 inline-flex items-center gap-2 border border-white/20 bg-white/10 px-4 py-2 text-sm">
              <Sparkles size={16} />
              Welcome to your workspace
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-tight xl:text-5xl">
              Start Your Journey
            </h1>

            <p className="max-w-[390px] text-base leading-8 text-purple-100">
              Access your account, manage your profile and enjoy a secure
              experience.
            </p>
          </div>

          <p className="relative z-10 text-xs text-purple-200">
            © 2026 LoginSystem. All rights reserved.
          </p>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex w-full items-center justify-center bg-white px-5 py-10 sm:px-10 lg:w-1/2 lg:px-12 xl:px-20">
          <div className="w-full max-w-[430px]">

            {/* MOBILE LOGO */}
            <div className="mb-10 flex items-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center bg-gradient-to-br from-indigo-700 to-purple-800 text-white">
                <ShieldCheck size={24} />
              </div>

              <span className="text-xl font-bold text-slate-900">
                LoginSystem
              </span>
            </div>

            {/* HEADING */}
            <div className="mb-9">
              <p className="mb-3 text-xs font-bold tracking-[3px] text-purple-700">
                WELCOME BACK
              </p>

              <h2 className="mb-3 text-4xl font-bold text-slate-900">
                Sign in
              </h2>

              <p className="text-sm leading-6 text-slate-500">
                Welcome back! Please enter your details.
              </p>
            </div>

            {/* FORM */}
            <RHFForm onSubmit={handleSubmit} className="space-y-6">

              {/* EMAIL */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email address
                </label>

                <div className="flex h-12 items-center gap-3 border border-slate-300 bg-white px-4 transition focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-100">
                  <Mail size={19} className="shrink-0 text-purple-600" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className="h-full w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>

                <div className="flex h-12 items-center gap-3 border border-slate-300 bg-white px-4 transition focus-within:border-purple-600 focus-within:ring-2 focus-within:ring-purple-100">
                  <Lock size={19} className="shrink-0 text-purple-600" />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="h-full w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="shrink-0 text-slate-400 transition hover:text-purple-700"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* REMEMBER */}
              <div className="flex items-center justify-between">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleChange}
                    className="h-4 w-4 accent-purple-700"
                  />
                  Remember me
                </label>
              </div>

              {/* LOGIN BUTTON */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                className="h-12 rounded-none bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-800 text-sm font-bold tracking-wider text-white shadow-lg hover:brightness-110 sm:h-14"
              >
                LOG IN
              </Button>
            </RHFForm>

            {/* SECURITY */}
            <div className="mt-8 flex items-center justify-center gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500">
              <ShieldCheck size={16} className="text-purple-600" />
              Your information is protected and secure.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
