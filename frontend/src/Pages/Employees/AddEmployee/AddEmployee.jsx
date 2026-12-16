
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Lock,
  Save,
  Eye,
  EyeOff,
} from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";

import {
  showSuccess,
  showError,
} from "../../../components/Toast.jsx";

export default function AddEmployee() {
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    password: "",
  });

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save Employee
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.mobile.trim() ||
      !formData.address.trim() ||
      !formData.password.trim()
    ) {
      showError("Please fill all fields!");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      showError("Please enter a valid email address!");
      return;
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      showError("Mobile number must be 10 digits!");
      return;
    }

    if (formData.password.trim().length < 6) {
      showError("Password must be at least 6 characters!");
      return;
    }

    try {
      const existingEmployees = JSON.parse(
        localStorage.getItem("employees") || "[]"
      );

      const emailExists = existingEmployees.some(
        (employee) =>
          employee.email?.toLowerCase() ===
          formData.email.trim().toLowerCase()
      );

      if (emailExists) {
        showError("This email already exists!");
        return;
      }

      const newEmployee = {
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile.trim(),
        address: formData.address.trim(),
        id: Date.now(),
      };

      localStorage.setItem(
        "employees",
        JSON.stringify([newEmployee, ...existingEmployees])
      );

      showSuccess("Employee added successfully!");
      navigate("/employees");
    } catch (error) {
      console.error("Employee save error:", error);
      showError("Unable to save employee!");
    }
  };

  // GLOBAL INPUT STYLES
  const inputWrapper = `
    flex min-h-12 w-full items-center gap-3
    rounded-[var(--global-radius)]
    border border-[var(--app-border)]
    bg-[var(--app-input)]
    px-4
    transition-all duration-300
    focus-within:border-[var(--primary)]
    focus-within:ring-2
    focus-within:ring-[var(--primary)]/10
  `;

  const inputClass = `
    w-full min-w-0 border-0 bg-transparent py-3
    text-sm text-[var(--app-heading)]
    outline-none
    placeholder:text-[var(--app-muted)]
  `;

  const labelClass = `
    text-sm font-semibold text-[var(--app-heading)]
  `;

  const iconClass = `
    shrink-0 text-[var(--primary)]
  `;

  const buttonClass = `
    inline-flex min-h-12 items-center justify-center gap-2
    rounded-[var(--global-radius)]
    bg-[var(--primary)]
    px-7 py-3
    text-sm font-bold text-white
    shadow-[var(--global-shadow)]
    transition duration-300
    hover:bg-[var(--primary-hover)]
  `;

  return (
    <div className="min-h-screen w-full bg-[var(--app-bg)] text-[var(--app-heading)] transition-colors duration-300">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Employees"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* NAVBAR */}
      <Navbar onMenuClick={() => setMobileOpen(true)} />

      {/* MAIN CONTENT */}
      <main className="min-h-screen w-full min-w-0 box-border px-4 pb-8 pt-[104px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">

        {/* HEADER */}
        <div className="mb-7 flex items-center gap-3 sm:gap-5">

          {/* BACK BUTTON */}
          <button
            type="button"
            onClick={() => navigate("/employees")}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--global-radius)] bg-[var(--primary)] text-white shadow-[var(--global-shadow)] transition hover:bg-[var(--primary-hover)]"
            title="Back to Employees"
          >
            <ArrowLeft size={20} />
          </button>

          {/* DIVIDER */}
          <div className="h-11 w-0.5 shrink-0 bg-[var(--app-border)]" />

          {/* HEADING */}
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[var(--app-heading)] sm:text-2xl">
              Add New Employee
            </h1>

            <p className="mt-1 text-xs text-[var(--app-muted)] sm:text-sm">
              Create and manage employee information
            </p>
          </div>

        </div>

        {/* FORM CARD */}
        <div>

          <form onSubmit={handleSubmit}>

            {/* FORM GRID */}
            <div className="grid grid-cols-1 gap-x-7 gap-y-6 min-[651px]:grid-cols-2">

              {/* EMPLOYEE NAME */}
              <div className="flex min-w-0 flex-col gap-2">
                <label className={labelClass}>
                  Employee Name *
                </label>

                <div className={inputWrapper}>
                  <User size={18} className={iconClass} />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter employee name"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* PHONE NUMBER */}
              <div className="flex min-w-0 flex-col gap-2">
                <label className={labelClass}>
                  Mobile Number *
                </label>

                <div className={inputWrapper}>
                  <Phone size={18} className={iconClass} />

                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="Enter 10 digit mobile number"
                    maxLength={10}
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex min-w-0 flex-col gap-2">
                <label className={labelClass}>
                  Email Address *
                </label>

                <div className={inputWrapper}>
                  <Mail size={18} className={iconClass} />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="flex min-w-0 flex-col gap-2">
                <label className={labelClass}>
                  Password *
                </label>

                <div className={inputWrapper}>
                  <Lock size={18} className={iconClass} />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    required
                    className={inputClass}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="shrink-0 text-[var(--primary)] transition hover:text-[var(--primary-hover)]"
                    title={showPassword ? "Hide Password" : "Show Password"}
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* ADDRESS */}
              <div className="flex min-w-0 flex-col gap-2 min-[651px]:col-span-2">
                <label className={labelClass}>
                  Address *
                </label>

                <div className={`${inputWrapper} items-start pt-3`}>
                  <MapPin
                    size={18}
                    className={`mt-1 ${iconClass}`}
                  />

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter complete employee address"
                    rows={4}
                    required
                    className={`${inputClass} min-h-[110px] resize-y`}
                  />
                </div>
              </div>

            </div>

            {/* FORM ACTIONS */}
            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[var(--app-border)] pt-6 sm:flex-row sm:justify-start">

              <button type="submit" className={buttonClass}>
                <Save size={18} />
                Save Employee
              </button>

            </div>

          </form>
        </div>

      </main>
    </div>
  );
}
