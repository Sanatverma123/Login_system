
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { User, Phone, Mail, Globe, MapPin, Save, ArrowLeft } from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar";
import { showSuccess, showError } from "../../../components/Toast";
import "./EditCustomer.css";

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

  useEffect(() => {
    const customers = JSON.parse(localStorage.getItem("customers")) || [];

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
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      showError("Customer name and phone are required!");
      return;
    }

    const customers = JSON.parse(localStorage.getItem("customers")) || [];

    const updatedCustomers = customers.map((customer) =>
      String(customer.id) === String(id)
        ? { ...customer, ...formData }
        : customer
    );

    localStorage.setItem("customers", JSON.stringify(updatedCustomers));

    showSuccess("Customer updated successfully!");
    navigate("/customers");
  };

  return (
    <div className="edit-customer-layout">
      <Sidebar activeMenu="Customers" />

      <main className="edit-customer-main">
        <div className="edit-customer-header">
          <button
            type="button"
            className="edit-customer-back"
            onClick={() => navigate("/customers")}
          >
            <ArrowLeft size={18} />
          </button>
           <div className="add-customer-header-divider"></div>

          <h1>Edit Customer</h1>
          <p>Update customer information below.</p>
        </div>
         

        <div className="edit-customer-card">
          <form onSubmit={handleSubmit}>
            <div className="edit-customer-form-grid">
              <div className="edit-customer-field">
                <label>Customer Name *</label>
                <div className="edit-customer-input-wrapper">
                  <User size={18} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter customer name"
                    required
                  />
                </div>
              </div>

              <div className="edit-customer-field">
                <label>Phone Number *</label>
                <div className="edit-customer-input-wrapper">
                  <Phone size={18} />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    required
                  />
                </div>
              </div>

              <div className="edit-customer-field">
                <label>Email Address</label>
                <div className="edit-customer-input-wrapper">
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

              <div className="edit-customer-field">
                <label>Customer Source</label>
                <div className="edit-customer-input-wrapper">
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

              <div className="edit-customer-field full-width">
                <label>Address</label>
                <div className="edit-customer-input-wrapper textarea-wrapper">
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

            <div className="edit-customer-form-actions">
              <button
                type="button"
                className="edit-customer-cancel"
                onClick={() => navigate("/customers")}
              >
                Cancel
              </button>

              <button type="submit" className="edit-customer-save">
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
