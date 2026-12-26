import Button from "../../../components/Button.jsx";
import PageHeading from "../../../components/common/PageHeading.jsx";
import RHFForm from "../../../components/common/RHFForm.jsx";

import { useState } from "react";
import { useDispatch } from "react-redux";
import { addRecord } from "../../../features/crm/crmSlice";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Globe,
  Save,
} from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";
import {
  showSuccess,
  showError,
} from "../../../components/Toast.jsx";

export default function AddCustomer() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [mobileOpen, setMobileOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    source: "",
    email: "",
    address: "",
  });

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save Customer
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      showError("Please enter customer name and phone number!");
      return;
    }

    try {
      const newCustomer = {
        ...formData,
        id: Date.now(),
        createdBy: "Sanat Verma",
      };

      dispatch(addRecord("customers", newCustomer, true));

      showSuccess("Customer added successfully!");
      navigate("/customers");
    } catch (error) {
      console.error("Customer save error:", error);
      showError("Unable to save customer!");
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
        <PageHeading
          title="Add New Customer"
          description="Create and manage customer information"
          leading={
            <button
              type="button"
              onClick={() => navigate("/customers")}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--primary)] text-white shadow-[var(--global-shadow)] transition hover:bg-[var(--primary-hover)]"
              title="Back to Customers"
            >
              <ArrowLeft size={20} />
            </button>
          }
        />
        {/* FORM CARD */}
        <div >

          <RHFForm onSubmit={handleSubmit}>

            {/* FORM GRID */}
            <div className="grid grid-cols-1 gap-x-7 gap-y-6 min-[651px]:grid-cols-2">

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
            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[var(--app-border)] pt-6 sm:flex-row sm:justify-start">

              <Button type="submit" size="md" className="min-h-12 px-7 py-3 text-sm font-bold">
                <Save size={18} />
                Save Customer
              </Button>

            </div>

          </RHFForm>
        </div>

      </main>
    </div>
  );
}
