
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Globe,
  Save,
  Menu,
  X,
} from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import { showSuccess, showError } from "../../../components/Toast.jsx";
import "./AddCustomer.css";

export default function AddCustomer() {
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    source: "",
    email: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      showError("Please enter customer name and phone number!");
      return;
    }

    const existingCustomers =
      JSON.parse(localStorage.getItem("customers")) || [];

    const newCustomer = {
      ...formData,
      id: Date.now(),
      createdBy: "Sanat Verma",
    };

    localStorage.setItem(
      "customers",
      JSON.stringify([newCustomer, ...existingCustomers])
    );

    showSuccess("Customer added successfully!");
    navigate("/customers");
  };

  return (
    <div className="customers-page">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Customers"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* MAIN CONTENT */}
      <main className="customers-main add-customer-main">

        {/* HEADER */}
        <div className="add-customer-header">

          <div className="add-customer-heading">

            <button
              className="customers-mobile-menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div>
              <h1>Add New Customer</h1>
              <p>Create and manage customer information</p>
            </div>

          </div>

          <button
            className="add-customer-back"
            onClick={() => navigate("/customers")}
          >
            <ArrowLeft size={18} />
            Back to Customers
          </button>

        </div>

        {/* FORM CARD */}
        <div className="add-customer-card">

          <div className="add-customer-card-header">
            <h2>Customer Information</h2>
            <p>Enter the details of your new customer below.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="add-customer-form-grid">

              {/* NAME */}
              <div className="add-customer-field">
                <label>Customer Name *</label>

                <div className="add-customer-input-wrapper">
                  <User size={18} />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter customer name"
                  />
                </div>
              </div>

              {/* PHONE */}
              <div className="add-customer-field">
                <label>Phone Number *</label>

                <div className="add-customer-input-wrapper">
                  <Phone size={18} />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div className="add-customer-field">
                <label>Email Address</label>

                <div className="add-customer-input-wrapper">
                  <Mail size={18} />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                  />
                </div>
              </div>

              {/* SOURCE */}
              <div className="add-customer-field">
                <label>Customer Source</label>

                <div className="add-customer-input-wrapper">
                  <Globe size={18} />

                  <select
                    name="source"
                    value={formData.source}
                    onChange={handleChange}
                  >
                    <option value="">Select Source</option>
                    <option value="Website">Website</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Referral">Referral</option>
                    <option value="IndiaMart">IndiaMart</option>
                    <option value="Just Dial">Just Dial</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* ADDRESS */}
              <div className="add-customer-field full-width">
                <label>Address</label>

                <div className="add-customer-input-wrapper textarea-wrapper">
                  <MapPin size={18} />

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter complete customer address"
                    rows="4"
                  />
                </div>
              </div>

            </div>

            {/* FORM ACTIONS */}
            <div className="add-customer-form-actions">

              <button
                type="button"
                className="add-customer-cancel"
                onClick={() => navigate("/customers")}
              >
                Cancel
              </button>

              <button
                type="submit"
                className=" add-customer-save"
              >
                <Save size={18} />
                Save Customer
              </button>

            </div>

          </form>

        </div>
      </main>
    </div>
  );
}
