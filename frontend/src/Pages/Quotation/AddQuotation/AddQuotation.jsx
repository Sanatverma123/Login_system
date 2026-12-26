import RHFForm from "../../../components/common/RHFForm.jsx";

import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  UserRound,
  FileText,
  Package,
  Calculator,
  Search,
} from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";

import {
  showSuccess,
  showError,
} from "../../../components/Toast.jsx";

const emptyProduct = {
  productId: "",
  productName: "",
  description: "",
  quantity: 1,
  rate: 0,
  discount: 0,
  gst: 18,
};

export default function AddQuotation() {
  const navigate = useNavigate();
  const location = useLocation();

  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);

  const [quotationNo, setQuotationNo] = useState(
    location.state?.quotationNo || ""
  );

  const [formData, setFormData] = useState({
    customerId: "",
    customerName: "",
    mobileNo: "",
    email: "",
    address: "",
    quotationDate: new Date().toISOString().slice(0, 10),
    validUntil: "",
    salesPerson: "",
    reference: "",
    subject: "",
    notes: "",
    terms: "",
    products: [{ ...emptyProduct }],
  });

  const [errors, setErrors] = useState({});
  const [customerSearch, setCustomerSearch] = useState("");
  const [showCustomers, setShowCustomers] = useState(false);

  useEffect(() => {
    try {
      const savedCustomers = JSON.parse(
        localStorage.getItem("customers") || "[]"
      );

      const savedProducts = JSON.parse(
        localStorage.getItem("products") || "[]"
      );

      const savedQuotations = JSON.parse(
        localStorage.getItem("quotations") || "[]"
      );

      setCustomers(Array.isArray(savedCustomers) ? savedCustomers : []);
      setProducts(Array.isArray(savedProducts) ? savedProducts : []);

      if (!location.state?.quotationNo) {
        const numbers = savedQuotations.map((item) => {
          const match = String(
            item.quotationNo || item.quotationNumber || ""
          ).match(/QTN-(\d+)/);

          return match ? Number(match[1]) : 0;
        });

        setQuotationNo(
          `QTN-${String(Math.max(106, ...numbers) + 1).padStart(3, "0")}`
        );
      }
    } catch (error) {
      console.error("Quotation loading error:", error);
      setCustomers([]);
      setProducts([]);
      showError("Unable to load quotation data!");
    }
  }, [location.state]);

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const name = customer.name || customer.customerName || "";
      const phone = customer.phone || customer.mobileNo || "";

      return (
        name.toLowerCase().includes(customerSearch.toLowerCase()) ||
        String(phone).includes(customerSearch)
      );
    });
  }, [customers, customerSearch]);

  const selectCustomer = (customer) => {
    setFormData((prev) => ({
      ...prev,
      customerId: customer.id,
      customerName:
        customer.name || customer.customerName || "",
      mobileNo:
        customer.phone || customer.mobileNo || "",
      email: customer.email || "",
      address:
        customer.address ||
        customer.billingAddress ||
        customer.shipToAddress ||
        "",
    }));

    setCustomerSearch(
      customer.name || customer.customerName || ""
    );

    setShowCustomers(false);
    setErrors((prev) => ({ ...prev, customerName: "" }));
  };

  const updateProduct = (index, field, value) => {
    setFormData((prev) => {
      const updated = [...prev.products];

      updated[index] = {
        ...updated[index],
        [field]: value,
      };

      return {
        ...prev,
        products: updated,
      };
    });
  };

  const selectProduct = (index, productId) => {
    const product = products.find(
      (item) => String(item.id) === String(productId)
    );

    if (!product) return;

    setFormData((prev) => {
      const updated = [...prev.products];

      updated[index] = {
        ...updated[index],
        productId: product.id,
        productName:
          product.productName ||
          product.name ||
          product.itemName ||
          String(product.description || "").replace(/<[^>]*>/g, " ").trim(),
        description: product.description || "",
        rate: Number(product.purchaseRate ?? product.rate ?? product.price ?? 0),
        gst: Number(product.gst || 18),
      };

      return { ...prev, products: updated };
    });
  };

  const addProduct = () => {
    setFormData((prev) => ({
      ...prev,
      products: [...prev.products, { ...emptyProduct }],
    }));
  };

  const removeProduct = (index) => {
    if (formData.products.length === 1) return;

    setFormData((prev) => ({
      ...prev,
      products: prev.products.filter((_, i) => i !== index),
    }));
  };

  const calculateProduct = (product) => {
    const quantity = Number(product.quantity) || 0;
    const rate = Number(product.rate) || 0;
    const discount = Number(product.discount) || 0;
    const gst = Number(product.gst) || 0;

    const amount = quantity * rate;
    const discountAmount = amount * discount / 100;
    const taxable = amount - discountAmount;
    const gstAmount = taxable * gst / 100;

    return {
      amount,
      discountAmount,
      taxable,
      gstAmount,
      total: taxable + gstAmount,
    };
  };

  const totals = useMemo(() => {
    return formData.products.reduce(
      (result, product) => {
        const calculated = calculateProduct(product);

        result.subtotal += calculated.amount;
        result.discount += calculated.discountAmount;
        result.gst += calculated.gstAmount;
        result.total += calculated.total;

        return result;
      },
      { subtotal: 0, discount: 0, gst: 0, total: 0 }
    );
  }, [formData.products]);

  const formatMoney = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const validateForm = () => {
    const newErrors = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = "Please select a customer.";
    }

    if (!formData.quotationDate) {
      newErrors.quotationDate = "Quotation date is required.";
    }

    if (!formData.products.some((item) => item.productName.trim())) {
      newErrors.products = "Please add at least one product.";
    }

    formData.products.forEach((item, index) => {
      if (
        item.productName.trim() &&
        Number(item.quantity) <= 0
      ) {
        newErrors[`quantity-${index}`] =
          "Quantity must be greater than zero.";
      }

      if (
        item.productName.trim() &&
        Number(item.rate) < 0
      ) {
        newErrors[`rate-${index}`] = "Invalid rate.";
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // SAVE QUOTATION WITH TOAST
  const handleSave = () => {
    if (!validateForm()) {
      showError("Please fill all required fields!");
      return;
    }

    try {
      const saved = JSON.parse(
        localStorage.getItem("quotations") || "[]"
      );

      if (!Array.isArray(saved)) {
        showError("Invalid quotation data!");
        return;
      }

      const quotation = {
        id: Date.now(),
        quotationNo,
        quotationNumber: quotationNo,
        customerId: formData.customerId,
        customerName: formData.customerName,
        mobileNo: formData.mobileNo,
        email: formData.email,
        address: formData.address,
        quotationDate: formData.quotationDate,
        createdDate: formData.quotationDate,
        validUntil: formData.validUntil,
        salesPerson: formData.salesPerson || "Admin",
        reference: formData.reference,
        subject: formData.subject,

        products: formData.products.map((product) => ({
          ...product,
          quantity: Number(product.quantity),
          rate: Number(product.rate),
          discount: Number(product.discount),
          gst: Number(product.gst),
          ...calculateProduct(product),
        })),

        notes: formData.notes,
        terms: formData.terms,
        subtotal: totals.subtotal,
        discount: totals.discount,
        gst: totals.gst,
        total: totals.total,
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        "quotations",
        JSON.stringify([...saved, quotation])
      );

      showSuccess("Quotation saved successfully!");

      setTimeout(() => {
        navigate("/quotation");
      }, 1000);

    } catch (error) {
      console.error("Save quotation error:", error);
      showError("Unable to save quotation!");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--app-bg)]">
      <Sidebar />
      <Navbar />

      <main className="pt-24 pb-8 px-4 sm:px-6 lg:ml-[250px]">
        <RHFForm
          onSubmit={handleSave}
          className="space-y-5"
          rules={{
            date: { required: "Quotation date is required." },
            paymentMode: { required: "Please select a payment mode." },
          }}
        >

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/quotation")}
              className="border border-[var(--app-border)] p-2.5 hover:bg-[var(--app-surface-soft)]"
            >
              <ArrowLeft size={20} />
            </button>

            <div>
              <h1 className="text-2xl font-bold text-[var(--app-heading)]">
                Create Quotation
              </h1>

              <p className="text-sm text-[var(--app-muted)] mt-1">
                Create a new customer quotation
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => navigate("/quotation")}
              className="border border-[var(--app-border)] px-4 h-[42px]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="global-btn flex items-center gap-2"
            >
              <Save size={18} />
              Save Quotation
            </button>
          </div>

        </div>

        {/* QUOTATION INFORMATION */}
        <section className="global-card p-5 mb-5">

          <div className="flex items-center gap-3 mb-5">
            <div className="bg-[var(--app-surface-soft)] text-[var(--primary)] p-2">
              <FileText size={21} />
            </div>

            <div>
              <h2 className="font-bold text-lg">
                Quotation Information
              </h2>

              <p className="text-xs text-[var(--app-muted)]">
                Basic quotation details
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

            <div>
              <label className="block text-sm font-semibold mb-2">
                Quotation Number *
              </label>

              <input
                value={quotationNo}
                readOnly
                className="global-input bg-[var(--app-surface-soft)]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Quotation Date *
              </label>

              <input
                type="date"
                value={formData.quotationDate}
                onChange={(e) =>
                  updateField("quotationDate", e.target.value)
                }
                className="global-input"
              />

              {errors.quotationDate && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.quotationDate}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Valid Until
              </label>

              <input
                type="date"
                value={formData.validUntil}
                min={formData.quotationDate}
                onChange={(e) =>
                  updateField("validUntil", e.target.value)
                }
                className="global-input"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Sales Person
              </label>

              <input
                value={formData.salesPerson}
                onChange={(e) =>
                  updateField("salesPerson", e.target.value)
                }
                placeholder="Enter sales person"
                className="global-input"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Reference
              </label>

              <input
                value={formData.reference}
                onChange={(e) =>
                  updateField("reference", e.target.value)
                }
                placeholder="Enter reference"
                className="global-input"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Subject
              </label>

              <input
                value={formData.subject}
                onChange={(e) =>
                  updateField("subject", e.target.value)
                }
                placeholder="Quotation subject"
                className="global-input"
              />
            </div>

          </div>
        </section>

        {/* CUSTOMER DETAILS */}
        <section className="global-card p-5 mb-5">

          <div className="flex items-center gap-3 mb-5">
            <div className="bg-[var(--app-surface-soft)] text-[var(--primary)] p-2">
              <UserRound size={21} />
            </div>

            <div>
              <h2 className="font-bold text-lg">
                Customer Details
              </h2>

              <p className="text-xs text-[var(--app-muted)]">
                Select customer for this quotation
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div className="relative">
              <label className="block text-sm font-semibold mb-2">
                Customer Name *
              </label>

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-1 top-1/2 -translate-y-1/2 text-[var(--app-muted)]"
                />

                <input
                  value={customerSearch}
                  onFocus={() => setShowCustomers(true)}
                  onChange={(e) => {
                    setCustomerSearch(e.target.value);
                    setShowCustomers(true);
                    updateField("customerName", "");
                    updateField("customerId", "");
                  }}
                  placeholder="     Search customer..."
                  className="global-input pl-10"
                />
              </div>

              {showCustomers && (
                <div className="absolute z-20 top-full left-3 right-0 mt-1 bg-[var(--app-surface)] border border-[var(--app-border)] shadow-lg max-h-52 overflow-y-auto">

                  {filteredCustomers.length ? (
                    filteredCustomers.map((customer, index) => (
                      <button
                        key={customer.id || index}
                        type="button"
                        onClick={() => selectCustomer(customer)}
                        className="w-full text-left p-3 hover:bg-[var(--app-surface-soft)] border-b border-[var(--app-border)]"
                      >
                        <p className="font-semibold">
                          {customer.name || customer.customerName}
                        </p>

                        <p className="text-xs text-[var(--app-muted)]">
                          {customer.phone || customer.mobileNo || ""}
                        </p>
                      </button>
                    ))
                  ) : (
                    <p className="p-3 text-sm text-[var(--app-muted)]">
                      No customer found.
                    </p>
                  )}

                </div>
              )}

              {errors.customerName && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.customerName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Mobile Number
              </label>

              <input
                value={formData.mobileNo}
                onChange={(e) =>
                  updateField("mobileNo", e.target.value)
                }
                className="global-input"
                placeholder="Customer mobile number"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Email Address
              </label>

              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  updateField("email", e.target.value)
                }
                className="global-input"
                placeholder="Customer email"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Address
              </label>

              <textarea
                rows={2}
                value={formData.address}
                onChange={(e) =>
                  updateField("address", e.target.value)
                }
                className="global-input resize-y"
                placeholder="Customer address"
              />
            </div>

          </div>
        </section>

        {/* PRODUCT DETAILS */}
        <section className="global-card p-5 mb-5">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">

            <div className="flex items-center gap-3">
              <div className="bg-[var(--app-surface-soft)] text-[var(--primary)] p-2">
                <Package size={21} />
              </div>

              <div>
                <h2 className="font-bold text-lg">
                  Product Details
                </h2>

                <p className="text-xs text-[var(--app-muted)]">
                  Add products and calculate quotation amount
                </p>
              </div>
            </div>

            <button
              onClick={addProduct}
              className="global-btn flex items-center justify-center gap-2"
            >
              <Plus size={18} />
              Add Product
            </button>

          </div>

          {errors.products && (
            <p className="text-red-500 text-sm mb-3">
              {errors.products}
            </p>
          )}

          <div className="space-y-4">

            {formData.products.map((product, index) => {
              const calculation = calculateProduct(product);

              return (
                <div
                  key={index}
                  className="border border-[var(--app-border)] p-4"
                >

                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-[var(--primary)]">
                      Product #{index + 1}
                    </h3>

                    <button
                      type="button"
                      disabled={formData.products.length === 1}
                      onClick={() => removeProduct(index)}
                      className="text-red-500 p-2 disabled:opacity-30"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

                    <div className="lg:col-span-2">
                      <label className="block text-sm font-semibold mb-2">
                        Select Product
                      </label>

                      <select
                        value={product.productId}
                        onChange={(e) =>
                          selectProduct(index, e.target.value)
                        }
                        className="global-input"
                      >
                        <option value="">
                          Select product
                        </option>

                        {products.map((item, i) => (
                          <option
                            key={item.id || i}
                            value={item.id}
                          >
                            {item.productName ||
                              item.name ||
                              item.itemName ||
                              String(item.description || "").replace(/<[^>]*>/g, " ").trim() ||
                              `Product ${i + 1}`}
                          </option>
                        ))}
                      </select>

                      <input
                        value={product.productName}
                        onChange={(e) =>
                          updateProduct(index, "productName", e.target.value)
                        }
                        placeholder="Or enter product name manually"
                        className="global-input mt-2"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Quantity
                      </label>

                      <input
                        type="number"
                        min="1"
                        value={product.quantity}
                        onChange={(e) =>
                          updateProduct(index, "quantity", e.target.value)
                        }
                        className="global-input"
                      />

                      {errors[`quantity-${index}`] && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors[`quantity-${index}`]}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Rate (₹)
                      </label>

                      <input
                        type="number"
                        min="0"
                        value={product.rate}
                        onChange={(e) =>
                          updateProduct(index, "rate", e.target.value)
                        }
                        className="global-input"
                      />

                      {errors[`rate-${index}`] && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors[`rate-${index}`]}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Discount (%)
                      </label>

                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={product.discount}
                        onChange={(e) =>
                          updateProduct(index, "discount", e.target.value)
                        }
                        className="global-input"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        GST (%)
                      </label>

                      <input
                        type="number"
                        min="0"
                        value={product.gst}
                        onChange={(e) =>
                          updateProduct(index, "gst", e.target.value)
                        }
                        className="global-input"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">
                        Amount
                      </label>

                      <input
                        readOnly
                        value={formatMoney(calculation.total)}
                        className="global-input bg-[var(--app-surface-soft)] font-bold"
                      />
                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        </section>

        {/* NOTES AND TERMS */}
        <section className="global-card p-5 mb-5">

          <div className="flex items-center gap-3 mb-5">
            <div className="bg-[var(--app-surface-soft)] text-[var(--primary)] p-2">
              <FileText size={21} />
            </div>

            <h2 className="font-bold text-lg">
              Notes & Terms
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-semibold mb-2">
                Notes
              </label>

              <textarea
                rows={4}
                value={formData.notes}
                onChange={(e) =>
                  updateField("notes", e.target.value)
                }
                placeholder="Enter additional notes..."
                className="global-input resize-y"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Terms & Conditions
              </label>

              <textarea
                rows={4}
                value={formData.terms}
                onChange={(e) =>
                  updateField("terms", e.target.value)
                }
                placeholder="Enter terms and conditions..."
                className="global-input resize-y"
              />
            </div>

          </div>
        </section>

        {/* TOTAL SUMMARY */}
        <section className="global-card p-5 mb-5">

          <div className="flex items-center gap-3 mb-5">
            <div className="bg-[var(--app-surface-soft)] text-[var(--primary)] p-2">
              <Calculator size={21} />
            </div>

            <h2 className="font-bold text-lg">
              Quotation Summary
            </h2>
          </div>

          <div className="max-w-md ml-auto space-y-3">

            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span className="font-semibold">
                {formatMoney(totals.subtotal)}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span>Discount</span>
              <span className="font-semibold text-red-500">
                - {formatMoney(totals.discount)}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span>GST</span>
              <span className="font-semibold">
                {formatMoney(totals.gst)}
              </span>
            </div>

            <div className="border-t border-[var(--app-border)] pt-4 flex justify-between items-center">
              <span className="font-bold text-lg">
                Grand Total
              </span>

              <span className="font-bold text-2xl text-[var(--primary)]">
                {formatMoney(totals.total)}
              </span>
            </div>

          </div>
        </section>

        {/* BOTTOM BUTTONS */}
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">

          <button
            type="button"
            onClick={() => navigate("/quotation")}
            className="border border-[var(--app-border)] px-6 h-[44px]"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="global-btn flex items-center justify-center gap-2"
          >
            <Save size={18} />
            Save Quotation
          </button>

        </div>

        </RHFForm>
      </main>
    </div>
  );
}
