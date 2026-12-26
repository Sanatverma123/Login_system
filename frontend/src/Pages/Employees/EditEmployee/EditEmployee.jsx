import RHFForm from "../../../components/common/RHFForm.jsx";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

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

export default function EditEmployee() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
  });

  const [password, setPassword] = useState("");

  // Get Employee Data
  useEffect(() => {
    try {
      const employees = JSON.parse(
        localStorage.getItem("employees") || "[]"
      );

      const employee = employees.find(
        (item) => String(item.id) === String(id)
      );

      if (!employee) {
        showError("Employee not found!");
        navigate("/employees");
        return;
      }

      setFormData({
        name: employee.name || "",
        email: employee.email || "",
        mobile: employee.mobile || employee.mobileNumber || employee.phone || "",
        address: employee.address || "",
      });
    } catch (error) {
      console.error("Employee fetch error:", error);
      showError("Unable to load employee!");
      navigate("/employees");
    }
  }, [id, navigate]);

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update Employee Details
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.mobile.trim() ||
      !formData.address.trim()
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
      const employees = JSON.parse(
        localStorage.getItem("employees") || "[]"
      );

      const employeeIndex = employees.findIndex(
        (item) => String(item.id) === String(id)
      );

      if (employeeIndex === -1) {
        showError("Employee not found!");
        return;
      }

      const emailExists = employees.some(
        (employee, index) =>
          index !== employeeIndex &&
          employee.email?.toLowerCase() ===
            formData.email.trim().toLowerCase()
      );

      if (emailExists) {
        showError("This email already exists!");
        return;
      }

      employees[employeeIndex] = {
        ...employees[employeeIndex],
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
        mobile: formData.mobile.trim(),
        address: formData.address.trim(),
      };

      localStorage.setItem("employees", JSON.stringify(employees));

      showSuccess("Employee details updated successfully!");
      navigate("/employees");
    } catch (error) {
      console.error("Employee update error:", error);
      showError("Unable to update employee!");
    }
  };

  // Update Password Separately
  const handlePasswordUpdate = (e) => {
    e.preventDefault();

    if (!password.trim()) {
      showError("Please enter a new password!");
      return;
    }

    if (password.trim().length < 6) {
      showError("Password must be at least 6 characters!");
      return;
    }

    try {
      const employees = JSON.parse(
        localStorage.getItem("employees") || "[]"
      );

      const employeeIndex = employees.findIndex(
        (item) => String(item.id) === String(id)
      );

      if (employeeIndex === -1) {
        showError("Employee not found!");
        return;
      }

      employees[employeeIndex] = {
        ...employees[employeeIndex],
        password: password,
      };

      localStorage.setItem("employees", JSON.stringify(employees));

      setPassword("");
      setShowPassword(false);

      showSuccess("Password updated successfully!");
    } catch (error) {
      console.error("Password update error:", error);
      showError("Unable to update password!");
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

          <button
            type="button"
            onClick={() => navigate("/employees")}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--global-radius)] bg-[var(--primary)] text-white shadow-[var(--global-shadow)] transition hover:bg-[var(--primary-hover)]"
            title="Back to Employees"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="h-11 w-0.5 shrink-0 bg-[var(--app-border)]" />

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[var(--app-heading)] sm:text-2xl">
              Edit Employee
            </h1>

            <p className="mt-1 text-xs text-[var(--app-muted)] sm:text-sm">
              Update employee information
            </p>
          </div>

        </div>

        {/* EMPLOYEE DETAILS CARD */}
        <div>

          <RHFForm onSubmit={handleSubmit}>

            <div className="mb-6">
              <h2 className="text-lg font-bold text-[var(--app-heading)]">
                Employee Information
              </h2>

              <p className="mt-1 text-xs text-[var(--app-muted)]">
                Edit the employee details below.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-7 gap-y-6 min-[651px]:grid-cols-2">

              {/* NAME */}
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

              {/* MOBILE */}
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

            {/* SAVE DETAILS BUTTON */}
            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[var(--app-border)] pt-6 sm:flex-row sm:justify-start">

              <button type="submit" className={buttonClass}>
                <Save size={18} />
                Save Changes
              </button>

            </div>
          </RHFForm>

          {/* PASSWORD SECTION */}
          <div className="mt-8 border-t border-[var(--app-border)] pt-7">

            <h2 className="text-lg font-bold text-[var(--app-heading)]">
              Change Password
            </h2>

            <p className="mb-5 mt-1 text-xs text-[var(--app-muted)]">
              Enter a new password to update employee login details.
            </p>

            <RHFForm onSubmit={handlePasswordUpdate}>

              <div className="flex min-w-0 flex-col gap-2">
                <label className={labelClass}>
                  New Password *
                </label>

                <div className={inputWrapper}>
                  <Lock size={18} className={iconClass} />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter new password"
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

              <button type="submit" className={`${buttonClass} mt-6`}>
                <Lock size={18} />
                Update Password
              </button>

            </RHFForm>
          </div>

        </div>

      </main>
    </div>
  );
}
