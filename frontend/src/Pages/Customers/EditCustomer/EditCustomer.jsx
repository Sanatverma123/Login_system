
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  User,
  Phone,
  Mail,
  Globe,
  MapPin,
  Save,
  ArrowLeft,
} from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";
import { showSuccess, showError } from "../../../components/Toast.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";

function EditCustomer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    source: "",
    address: "",
  });

  const [mobileOpen, setMobileOpen] = useState(false);

  // Load Customer Data
  useEffect(() => {
    try {
      const customers = JSON.parse(
        localStorage.getItem("customers") || "[]"
      );

      const customer = customers.find(
        (item) => String(item.id) === String(id)
      );

      if (!customer) {
        showError("Customer not found!");
        navigate("/customers");
        return;
      }

      setFormData({
        name: customer.name || "",
        phone: customer.phone || "",
        email: customer.email || "",
        source: customer.source || "",
        address: customer.address || "",
      });
    } catch (error) {
      console.error("Customer loading error:", error);
      showError("Unable to load customer!");
      navigate("/customers");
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

  // Update Customer
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      showError("Customer name and phone are required!");
      return;
    }

    try {
      const customers = JSON.parse(
        localStorage.getItem("customers") || "[]"
      );

      const customerExists = customers.some(
        (customer) => String(customer.id) === String(id)
      );

      if (!customerExists) {
        showError("Customer not found!");
        navigate("/customers");
        return;
      }

      const updatedCustomers = customers.map((customer) =>
        String(customer.id) === String(id)
          ? { ...customer, ...formData }
          : customer
      );

      localStorage.setItem(
        "customers",
        JSON.stringify(updatedCustomers)
      );

      showSuccess("Customer updated successfully!");
      navigate("/customers");
    } catch (error) {
      console.error("Customer update error:", error);
      showError("Unable to update customer!");
    }
  };

  // Theme Classes
  const inputWrapper = `flex w-full min-h-12 items-center gap-3 border px-4 transition-all duration-300 focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-500/10 ${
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
    darkMode ? "text-purple-100" : "text-[#30243e]"
  }`;

  const iconClass = `shrink-0 ${
    darkMode ? "text-purple-400" : "text-purple-700"
  }`;

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${
        darkMode
          ? "bg-[#080516] text-[#f3e8ff]"
          : "bg-[#faf4fc] text-[#21152f]"
      }`}
    >
      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Customers"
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
            onClick={() => navigate("/customers")}
            className="flex h-10 w-10 shrink-0 items-center justify-center bg-gradient-to-r from-[#6500C9] to-[#A000FF] text-white transition hover:brightness-110"
            title="Back to Customers"
          >
            <ArrowLeft size={20} />
          </button>

          <div className={`h-10 w-0.5 ${
            darkMode ? "bg-purple-500/50" : "bg-purple-200"
          }`} />

          <div>
            <h1 className={`text-xl font-extrabold sm:text-2xl ${
              darkMode ? "text-white" : "text-[#251044]"
            }`}>
              Edit Customer
            </h1>

            <p className={`mt-1 text-xs sm:text-sm ${
              darkMode ? "text-purple-300" : "text-gray-500"
            }`}>
              Update customer information below.
            </p>
          </div>

        </div>

        {/* FORM CARD */}
        <div className={`w-full border p-4 shadow-sm transition-colors duration-300 sm:p-6 lg:p-8 ${
          darkMode
            ? "border-purple-500/20 bg-[#130d20]"
            : "border-purple-100 bg-white"
        }`}>

          <form onSubmit={handleSubmit}>

            {/* FORM GRID */}
            <div className="grid grid-cols-1 gap-5 min-[651px]:grid-cols-2 sm:gap-6">

              {/* CUSTOMER NAME */}
              <div className="flex min-w-0 flex-col gap-2">
                <label className={labelClass}>
                  Customer Name *
                </label>

                <div className={inputWrapper}>
                  <User size={18} className={iconClass} />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter customer name"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* PHONE NUMBER */}
              <div className="flex min-w-0 flex-col gap-2">
                <label className={labelClass}>
                  Phone Number *
                </label>

                <div className={inputWrapper}>
                  <Phone size={18} className={iconClass} />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex min-w-0 flex-col gap-2">
                <label className={labelClass}>
                  Email Address
                </label>

                <div className={inputWrapper}>
                  <Mail size={18} className={iconClass} />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* CUSTOMER SOURCE */}
              <div className="flex min-w-0 flex-col gap-2">
                <label className={labelClass}>
                  Customer Source
                </label>

                <div className={inputWrapper}>
                  <Globe size={18} className={iconClass} />

                  <select
                    name="source"
                    value={formData.source}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select Source</option>
                    <option value="Website">Website</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Referral">Referral</option>
                    <option value="IndiaMart">IndiaMart</option>
                    <option value="Just Dial">Just Dial</option>
                    <option value="Interested">Interested</option>
                    <option value="New lead">New lead</option>
                    <option value="Regular Client">Regular Client</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* ADDRESS */}
              <div className="flex min-w-0 flex-col gap-2 min-[651px]:col-span-2">
                <label className={labelClass}>
                  Address
                </label>

                <div className={`${inputWrapper} items-start pt-3`}>
                  <MapPin size={18} className={`mt-1 ${iconClass}`} />

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter complete customer address"
                    rows={4}
                    className={`${inputClass} min-h-[110px] resize-y`}
                  />
                </div>
              </div>

            </div>

            {/* FORM ACTIONS */}
            <div className={`mt-7 flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-start ${
              darkMode
                ? "border-purple-500/20"
                : "border-purple-100"
            }`}>

             

              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-gradient-to-r from-[#6500C9] via-[#7e22ce] to-[#A000FF] px-7 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110"
              >
                <Save size={18} />
                Save Changes
              </button>

            </div>

          </form>
        </div>

      </main>
    </div>
  );
}

export default EditCustomer;
