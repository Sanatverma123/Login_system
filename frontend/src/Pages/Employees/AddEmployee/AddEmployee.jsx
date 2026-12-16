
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
} from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";
import { showSuccess, showError } from "../../../components/Toast.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";

export default function AddEmployee() {
  const navigate = useNavigate();
  const { darkMode } = useTheme();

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

  // Theme Classes
  const inputWrapper = `flex min-h-12 w-full items-center gap-3 border px-4 transition-all duration-300 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-500/10 ${
    darkMode
      ? "border-purple-500/30 bg-[#10091d]"
      : "border-purple-200 bg-[#faf8ff]"
  }`;

  const inputClass = `w-full min-w-0 border-0 bg-transparent py-3 text-sm outline-none ${
    darkMode
      ? "text-purple-50 placeholder:text-gray-500"
      : "text-[#281344] placeholder:text-gray-400"
  }`;

  const labelClass = `text-sm font-semibold ${
    darkMode ? "text-purple-100" : "text-[#38234f]"
  }`;

  const iconClass = `shrink-0 ${
    darkMode ? "text-purple-400" : "text-purple-700"
  }`;

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${
        darkMode
          ? "bg-[#0b0615] text-[#f3eaff]"
          : "bg-[#f7f2fe] text-[#281344]"
      }`}
    >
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
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-gradient-to-r from-[#4c1d95] via-[#7e22ce] to-[#9333ea] text-white transition hover:brightness-110"
            title="Back to Employees"
          >
            <ArrowLeft size={20} />
          </button>

          {/* DIVIDER */}
          <div
            className={`h-11 w-0.5 shrink-0 ${
              darkMode ? "bg-purple-500/50" : "bg-purple-200"
            }`}
          />

          {/* HEADING */}
          <div>
            <h1
              className={`text-xl font-extrabold tracking-tight sm:text-2xl ${
                darkMode ? "text-white" : "text-[#251044]"
              }`}
            >
              Add New Employee
            </h1>

            <p
              className={`mt-1 text-xs sm:text-sm ${
                darkMode ? "text-purple-300" : "text-gray-500"
              }`}
            >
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
                    className="shrink-0 text-xs font-bold text-purple-600 hover:text-purple-800"
                  >
                    {showPassword ? "Hide" : "Show"}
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
            <div
              className={`mt-8 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-start ${
                darkMode
                  ? "border-purple-500/20"
                  : "border-purple-100"
              }`}
            >
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-gradient-to-r from-[#6500C9] via-[#7e22ce] to-[#A000FF] px-7 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110"
              >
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
