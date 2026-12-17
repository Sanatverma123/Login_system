
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Save,
  Menu,
} from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";
import {
  showSuccess,
  showError,
} from "../../../components/Toast.jsx";

// Separate section components
import SelectCustomer from "./SelectCustomer.jsx";
import SelectProducts from "./SelectProducts.jsx";
import DeliveryTerms from "./DeliveryTerms.jsx";

function NewPerforma() {
  const navigate = useNavigate();
  const editorRef = useRef(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);

  const [formData, setFormData] = useState({
    customerId: "",
    customerName: "",
    date: new Date().toISOString().split("T")[0],
    paymentMode: "NEFT",
    salesPerson: "",
    dispatchedThrough: "",
    destination: "",
    termsOfDelivery: "",
    taxType: "",
    localFreightAmount: "0",
  });

  const [selectedProducts, setSelectedProducts] = useState([]);
  const [productToAdd, setProductToAdd] = useState("");

  // LOAD LOCAL STORAGE DATA
  useEffect(() => {
    try {
      const savedCustomers = JSON.parse(
        localStorage.getItem("customers") || "[]"
      );

      const savedProducts = JSON.parse(
        localStorage.getItem("products") || "[]"
      );

      const loggedInUser = JSON.parse(
        localStorage.getItem("loggedInUser") || "{}"
      );

      setCustomers(
        Array.isArray(savedCustomers) ? savedCustomers : []
      );

      setProducts(
        Array.isArray(savedProducts) ? savedProducts : []
      );

      setFormData((prev) => ({
        ...prev,
        salesPerson:
          loggedInUser.name ||
          loggedInUser.fullName ||
          "",
      }));
    } catch (error) {
      console.error("LocalStorage loading error:", error);
      showError("Unable to load customer or product data!");
    }
  }, []);

  // HANDLE FORM INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // GET CUSTOMER NAME
  const getCustomerName = (customer) => {
    return (
      customer.name ||
      customer.customerName ||
      customer.partyName ||
      ""
    );
  };

  // GET PRODUCT NAME
  const getProductName = (product) => {
    return String(product.description || product.name || "")
      .replace(/<[^>]*>/g, "")
      .trim();
  };

  // SELECT CUSTOMER
  const handleCustomerChange = (e) => {
    const customerId = e.target.value;

    const customer = customers.find(
      (item) => String(item.id) === customerId
    );

    setFormData((prev) => ({
      ...prev,
      customerId,
      customerName: customer
        ? getCustomerName(customer)
        : "",
    }));
  };

  // ADD PRODUCT
  const handleAddProduct = () => {
    if (!productToAdd) {
      showError("Please select a product!");
      return;
    }

    const product = products.find(
      (item) => String(item.id) === productToAdd
    );

    if (!product) return;

    const alreadyAdded = selectedProducts.some(
      (item) =>
        String(item.productId) === String(product.id)
    );

    if (alreadyAdded) {
      showError("Product already added!");
      return;
    }

    setSelectedProducts((prev) => [
      ...prev,
      {
        productId: product.id,
        productName: getProductName(product),
        hsn: product.hsn || "",
        quantity: 1,
        rate: Number(product.rate) || 0,
        uom: product.uom || "Nos",
      },
    ]);

    setProductToAdd("");
  };

  // UPDATE PRODUCT ROW
  const updateProduct = (productId, field, value) => {
    setSelectedProducts((prev) =>
      prev.map((item) =>
        String(item.productId) === String(productId)
          ? {
              ...item,
              [field]: value,
            }
          : item
      )
    );
  };

  // REMOVE PRODUCT
  const removeProduct = (productId) => {
    setSelectedProducts((prev) =>
      prev.filter(
        (item) =>
          String(item.productId) !== String(productId)
      )
    );
  };

  // CALCULATE TOTAL
  const subtotal = selectedProducts.reduce(
    (sum, item) =>
      sum +
      (Number(item.quantity) || 0) *
        (Number(item.rate) || 0),
    0
  );

  const freight =
    Number(formData.localFreightAmount) || 0;

  const totalAmount = subtotal + freight;

  // EDITOR COMMAND
  const editorCommand = (command, value = null) => {
    editorRef.current?.focus();

    document.execCommand(command, false, value);

    if (editorRef.current) {
      setFormData((prev) => ({
        ...prev,
        termsOfDelivery: editorRef.current.innerHTML,
      }));
    }
  };

  // INSERT LINK
  const insertLink = () => {
    const url = window.prompt("Enter link URL:");

    if (url) {
      editorCommand("createLink", url);
    }
  };

  // SAVE INVOICE
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.customerId) {
      showError("Please select a customer!");
      return;
    }

    if (selectedProducts.length === 0) {
      showError("Please add at least one product!");
      return;
    }

    try {
      const existingInvoices = JSON.parse(
        localStorage.getItem("performaInvoices") || "[]"
      );

      if (!Array.isArray(existingInvoices)) {
        throw new Error("Invalid invoice data");
      }

      const invoiceNumber = `PI-${Date.now()}`;

      const newInvoice = {
        id: Date.now(),
        invoiceNumber,
        customerId: formData.customerId,
        customerName: formData.customerName,
        products: selectedProducts,
        date: formData.date,
        paymentMode: formData.paymentMode,
        salesPerson: formData.salesPerson,
        dispatchedThrough: formData.dispatchedThrough,
        destination: formData.destination,
        termsOfDelivery:
          editorRef.current?.innerHTML ||
          formData.termsOfDelivery,
        taxType: formData.taxType,
        localFreightAmount: freight,
        subtotal,
        amount: totalAmount,
        status: "Draft",
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        "performaInvoices",
        JSON.stringify([
          ...existingInvoices,
          newInvoice,
        ])
      );

      showSuccess("Performa Invoice created successfully!");
      navigate("/performa-invoice");
    } catch (error) {
      console.error("Invoice save error:", error);
      showError("Unable to create invoice!");
    }
  };

  // CURRENCY FORMAT
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);
  };

  return (
    <div
      className="flex min-h-screen w-full overflow-x-hidden"
      style={{
        background: "var(--app-bg)",
        color: "var(--app-heading)",
      }}
    >
      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Performa Invoice"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* NAVBAR */}
      <Navbar onMenuClick={() => setSidebarOpen(true)} />

      {/* MAIN CONTENT */}
      <main className="ml-0 min-h-screen w-full min-w-0 flex-1 px-4 pb-10 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">

        {/* HEADER */}
        <div
          className="mb-7 flex items-center gap-3 border-b pb-5"
          style={{ borderColor: "var(--app-border)" }}
        >
          <button
            type="button"
            onClick={() => navigate("/performa-invoice")}
           className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--global-radius)] bg-[var(--primary)] text-white shadow-[var(--global-shadow)] transition hover:bg-[var(--primary-hover)]"
        
            title="Back"
          >
            <ArrowLeft size={21} />
          </button>

          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold">
              Create Performa Invoice
            </h1>

            <p
              className="mt-1 text-sm"
              style={{ color: "var(--app-muted)" }}
            >
              Create a new invoice for your customer.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="global-btn flex items-center justify-center p-2 lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* SELECT CUSTOMER */}
          <SelectCustomer
            customers={customers}
            formData={formData}
            handleCustomerChange={handleCustomerChange}
            getCustomerName={getCustomerName}
          />

          {/* SELECT PRODUCTS */}
          <SelectProducts
            products={products}
            selectedProducts={selectedProducts}
            productToAdd={productToAdd}
            setProductToAdd={setProductToAdd}
            getProductName={getProductName}
            handleAddProduct={handleAddProduct}
            updateProduct={updateProduct}
            removeProduct={removeProduct}
            formatCurrency={formatCurrency}
          />

          {/* DATE / PAYMENT / SALES PERSON */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Date <span className="text-red-500">*</span>
              </label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="global-input"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Mode/Terms of Payment
              </label>

              <select
                name="paymentMode"
                value={formData.paymentMode}
                onChange={handleChange}
                className="global-input"
              >
                <option value="NEFT">NEFT</option>
                <option value="RTGS">RTGS</option>
                <option value="IMPS">IMPS</option>
                <option value="UPI">UPI</option>
                <option value="Cash">Cash</option>
                <option value="Cheque">Cheque</option>
                <option value="Credit">Credit</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Sales Person
              </label>

              <input
                type="text"
                name="salesPerson"
                value={formData.salesPerson}
                onChange={handleChange}
                placeholder="Enter sales person"
                className="global-input"
              />
            </div>
          </div>

          {/* DISPATCH / DESTINATION */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Dispatched Through
              </label>

              <input
                type="text"
                name="dispatchedThrough"
                value={formData.dispatchedThrough}
                onChange={handleChange}
                placeholder="Enter dispatch details"
                className="global-input"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Destination
              </label>

              <input
                type="text"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                placeholder="Enter destination"
                className="global-input"
              />
            </div>
          </div>

          {/* TERMS OF DELIVERY */}
          <DeliveryTerms
            editorRef={editorRef}
            formData={formData}
            setFormData={setFormData}
            editorCommand={editorCommand}
            insertLink={insertLink}
          />

          {/* TAX / FREIGHT */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Tax Type
              </label>

              <select
                name="taxType"
                value={formData.taxType}
                onChange={handleChange}
                className="global-input"
              >
                <option value="">Select Tax Type</option>
                <option value="GST">GST</option>
                <option value="IGST">IGST</option>
                <option value="CGST + SGST">CGST + SGST</option>
                <option value="No Tax">No Tax</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Local Freight Amount
              </label>

              <input
                type="number"
                min="0"
                step="any"
                name="localFreightAmount"
                value={formData.localFreightAmount}
                onChange={handleChange}
                placeholder="Enter freight amount"
                className="global-input"
              />
            </div>
          </div>

          {/* TOTAL */}
          <div className="global-card flex flex-col items-start justify-between gap-3 p-5 sm:flex-row sm:items-center">

            <div>
              <p
                className="text-sm"
                style={{ color: "var(--app-muted)" }}
              >
                Products Subtotal
              </p>

              <h3 className="mt-1 text-lg font-bold">
                {formatCurrency(subtotal)}
              </h3>
            </div>

            <div>
              <p
                className="text-sm"
                style={{ color: "var(--app-muted)" }}
              >
                Freight
              </p>

              <h3 className="mt-1 text-lg font-bold">
                {formatCurrency(freight)}
              </h3>
            </div>

            <div>
              <p
                className="text-sm"
                style={{ color: "var(--app-muted)" }}
              >
                Total Amount
              </p>

              <h3
                className="mt-1 text-2xl font-bold"
                style={{ color: "var(--primary)" }}
              >
                {formatCurrency(totalAmount)}
              </h3>
            </div>
          </div>

          {/* SUBMIT */}
          <div
            className="flex flex-col gap-3 border-t pt-5 sm:flex-row"
            style={{ borderColor: "var(--app-border)" }}
          >
            <button
              type="submit"
              className="global-btn flex items-center justify-center gap-2 px-7"
            >
              <Save size={18} />
              Create PI
            </button>
          </div>

        </form>
      </main>
    </div>
  );
}

export default NewPerforma;
