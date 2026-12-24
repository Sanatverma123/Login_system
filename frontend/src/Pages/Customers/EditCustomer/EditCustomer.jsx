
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

import {
  showSuccess,
  showError,
} from "../../../components/Toast.jsx";

function EditCustomer() {
  const { id } = useParams();
  const navigate = useNavigate();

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

  // Global Input Styles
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

  return (
    <div className="min-h-screen w-full bg-[var(--app-bg)] text-[var(--app-heading)] transition-colors duration-300">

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

          {/* BACK BUTTON */}
          <button
            type="button"
            onClick={() => navigate("/customers")}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--global-radius)] bg-[var(--primary)] text-white shadow-[var(--global-shadow)] transition hover:bg-[var(--primary-hover)]"
            title="Back to Customers"
          >
            <ArrowLeft size={20} />
          </button>

          {/* DIVIDER */}
          <div className="h-10 w-0.5 shrink-0 bg-[var(--app-border)]" />

          {/* HEADING */}
          <div>
            <h1 className="text-xl font-extrabold text-[var(--app-heading)] sm:text-2xl">
              Edit Customer
            </h1>

            <p className="mt-1 text-xs text-[var(--app-muted)] sm:text-sm">
              Update customer information below.
            </p>
          </div>

        </div>

        {/* FORM CARD */}
        <div>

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
                  <MapPin
                    size={18}
                    className={`mt-1 ${iconClass}`}
                  />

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
            <div className="mt-7 flex flex-col-reverse gap-3 border-t border-[var(--app-border)] pt-6 sm:flex-row sm:justify-start">

              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--global-radius)] bg-[var(--primary)] px-7 py-3 text-sm font-bold text-white shadow-[var(--global-shadow)] transition hover:bg-[var(--primary-hover)]"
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
