import RHFForm from "../../../components/common/RHFForm.jsx";

import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Save,
} from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";

import {
  showError,
  showSuccess,
} from "../../../components/Toast.jsx";

const STORAGE_KEY = "purchaseOrders";
const SUPPLIER_KEY = "suppliers";
const PRODUCT_KEY = "products";

// Read localStorage
const readStorage = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");

    if (Array.isArray(data)) return data;

    const collectionKeys = [
      key,
      "data",
      "items",
      "records",
      "list",
      "suppliers",
      "products",
      "supplierList",
      "productList",
    ];

    for (const collectionKey of collectionKeys) {
      if (Array.isArray(data?.[collectionKey])) {
        return data[collectionKey];
      }
    }

    if (
      data &&
      typeof data === "object" &&
      (data.partyNames || data.productName || data.name || data.description)
    ) {
      return [data];
    }

    return [];
  } catch {
    return [];
  }
};

// Supplier name
const getSupplierName = (item) =>
  item.name ||
  item.supplierName ||
  item.partyName ||
  item.companyName ||
  item.businessName ||
  "";

// Supplier phone
const getSupplierPhone = (item) =>
  item.phone ||
  item.mobileNo ||
  item.phoneNumber ||
  item.mobile ||
  item.phoneNumbers?.[0] ||
  "";

// Supplier list
const getSupplierList = () => {
  const raw = readStorage(SUPPLIER_KEY);

  return raw.flatMap((item) => {
    if (Array.isArray(item.partyNames)) {
      return item.partyNames
        .map((name, index) => ({
          name:
            typeof name === "string"
              ? name
              : name?.name || name?.partyName || "",

          phone:
            item.phoneNumbers?.[index] ||
            item.phoneNumbers?.[0] ||
            item.phone ||
            "",
          gstNumber: item.gstNumber || item.gstNo || "",
          shipToAddress:
            item.shipToAddress || item.address || "",
          billFrom: item.billFrom || "",
        }))
        .filter((supplier) => supplier.name);
    }

    const name = getSupplierName(item);

    if (!name) return [];

    return [
      {
        ...item,
        name,
        phone: getSupplierPhone(item),
        gstNumber: item.gstNumber || item.gstNo || "",
        shipToAddress:
          item.shipToAddress || item.address || item.supplierAddress || "",
      },
    ];
  });
};

// Product helpers
const getProductName = (product) => {
  const savedName =
    product?.productName ||
    product?.name ||
    product?.itemName ||
    product?.title ||
    product?.product?.name ||
    product?.product?.productName;

  if (savedName) return String(savedName);

  // Older product records may only have a rich-text description.
  const descriptionText = String(product?.description || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

  return descriptionText || `Product ${product?.id || ""}`.trim();
};

const getProductRate = (product) =>
  Number(
    product.purchaseRate ??
      product.purchase_price ??
      product.purchasePrice ??
      product.rate ??
      product.price ??
      product.salesRate ??
      product.product?.rate ??
      0
  );

const getProductHsn = (product) =>
  product.hsn ||
  product.hsnCode ||
  product.HSN ||
  product.product?.hsn ||
  product.product?.hsnCode ||
  "";

const getProductUnit = (product) =>
  product.uom ||
  product.unit ||
  product.unitOfMeasure ||
  product.product?.uom ||
  product.product?.unit ||
  "";

// Voucher number
const getNextVoucher = () => {
  const orders = readStorage(STORAGE_KEY);

  const numbers = orders.map((order) => {
    const value =
      order.voucherNo ||
      order.voucherNumber ||
      order.purchaseOrderNo ||
      "";

    const match = String(value).match(/^PU-(\d+)$/i);

    return match ? Number(match[1]) : 0;
  });

  return `PU-${String(Math.max(0, ...numbers) + 1).padStart(3, "0")}`;
};

// Empty product
const emptyProduct = () => ({
  productIndex: "",
  productId: "",
  productName: "",
  hsn: "",
  uom: "",
  quantity: 1,
  rate: 0,
  amount: 0,
});

// Logged in user
const getLoggedInUser = () => {
  try {
    return JSON.parse(
      localStorage.getItem("loggedInUser") || "null"
    );
  } catch {
    return null;
  }
};

export default function AddPurchase() {
  const navigate = useNavigate();
  const location = useLocation();

  // Load localStorage data
  const [suppliers] = useState(() => getSupplierList());
  const [products] = useState(() => readStorage(PRODUCT_KEY));

  const [voucherNo, setVoucherNo] = useState(
    location.state?.voucherNo || getNextVoucher()
  );

  const [supplierIndex, setSupplierIndex] = useState("");
  const [supplier, setSupplier] = useState("");
  const [phone, setPhone] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [supplierAddress, setSupplierAddress] = useState("");

  const [paymentMode, setPaymentMode] = useState("Cash");

  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const [notes, setNotes] = useState("");

  const [productRows, setProductRows] = useState([
    emptyProduct(),
  ]);

  const [saving, setSaving] = useState(false);

  // Select supplier
  const handleSupplierChange = (value) => {
    setSupplierIndex(value);

    if (value === "") {
      setSupplier("");
      setPhone("");
      setGstNumber("");
      setSupplierAddress("");
      return;
    }

    const selected = suppliers[Number(value)];

    if (!selected) return;

    setSupplier(selected.name || "");
    setPhone(selected.phone || "");
    setGstNumber(selected.gstNumber || "");

    setSupplierAddress(
      selected.shipToAddress ||
        selected.billFrom ||
        selected.address ||
        ""
    );
  };

  // Update product
  const updateProduct = (index, field, value) => {
    setProductRows((previous) =>
      previous.map((item, i) => {
        if (i !== index) return item;

        const updated = {
          ...item,
          [field]: value,
        };

        if (field === "productIndex") {
          const selected =
            value === "" ? null : products[Number(value)];

          if (selected) {
            updated.productId = selected.id ?? "";
            updated.productName = getProductName(selected);
            updated.hsn = getProductHsn(selected);
            updated.uom = getProductUnit(selected);
            updated.rate = getProductRate(selected);
          } else {
            updated.productId = "";
            updated.productName = "";
            updated.hsn = "";
            updated.uom = "";
            updated.rate = 0;
          }
        }

        updated.amount =
          Number(updated.quantity || 0) *
          Number(updated.rate || 0);

        return updated;
      })
    );
  };

  // Add product
  const addProduct = () => {
    setProductRows((previous) => [
      ...previous,
      emptyProduct(),
    ]);
  };

  // Remove product
  const removeProduct = (index) => {
    setProductRows((previous) =>
      previous.length === 1
        ? [emptyProduct()]
        : previous.filter((_, i) => i !== index)
    );
  };

  // Total amount
  const totalAmount = productRows.reduce(
    (total, item) =>
      total + Number(item.amount || 0),
    0
  );

  // Save purchase order
  const handleSave = (event) => {
    event.preventDefault();

    if (!supplier) {
      showError("Please select a supplier.");
      return;
    }

    if (!date) {
      showError("Please select purchase date.");
      return;
    }

    const validProducts = productRows.filter(
      (item) => item.productName.trim()
    );

    if (validProducts.length === 0) {
      showError("Please select at least one product.");
      return;
    }

    if (
      validProducts.some(
        (item) =>
          Number(item.quantity) <= 0 ||
          Number(item.rate) < 0
      )
    ) {
      showError("Please enter valid quantity and rate.");
      return;
    }

    setSaving(true);

    try {
      const existingOrders = readStorage(STORAGE_KEY);

      const duplicate = existingOrders.some((order) => {
        const existingVoucher =
          order.voucherNo ||
          order.voucherNumber ||
          order.purchaseOrderNo ||
          "";

        return (
          String(existingVoucher).toLowerCase() ===
          voucherNo.trim().toLowerCase()
        );
      });

      const finalVoucher = duplicate
        ? getNextVoucher()
        : voucherNo.trim();

      const loggedInUser = getLoggedInUser();

      const newOrder = {
        id: Date.now(),

        voucherNo: finalVoucher,
        voucherNumber: finalVoucher,

        supplierId:
          supplierIndex === "" ? "" : suppliers[Number(supplierIndex)]?.id ?? "",
        supplier,
        supplierName: supplier,
        phone,
        gstNumber,
        supplierAddress,

        paymentMode,
        modeOfPayment: paymentMode,

        date,
        purchaseDate: date,
        createdDate: new Date().toISOString(),

        createdBy:
          loggedInUser?.name ||
          loggedInUser?.fullName ||
          loggedInUser?.email ||
          "Admin",

        products: validProducts.map((item) => ({
          productId: item.productId,
          productName: item.productName,
          name: item.productName,
          hsn: item.hsn,
          uom: item.uom,
          quantity: Number(item.quantity),
          qty: Number(item.quantity),
          rate: Number(item.rate),
          amount:
            Number(item.quantity) *
            Number(item.rate),
        })),

        totalAmount,

        inwardStatus: "Pending Inward",
        isInwarded: false,
        inwardDate: "",
        inwardNotes: notes,
      };

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...existingOrders, newOrder])
      );

      showSuccess("Purchase order created successfully!");

      navigate("/purchase-orders");
    } catch (error) {
      console.error(error);
      showError("Unable to save purchase order.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[var(--app-bg)] text-[var(--app-heading)]">

      <Sidebar activeMenu="Purchase Orders" />
      <Navbar />

      <main className="ml-0 min-h-screen w-full min-w-0 flex-1 px-4 pb-8 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">

        {/* HEADER */}
        <div className="mb-6 flex items-center gap-3">

          <button
            type="button"
            onClick={() => navigate("/purchase-orders")}
            className="global-btn flex items-center justify-center"
            title="Back"
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h1 className="text-2xl font-semibold">
              Create Purchase Order
            </h1>

            <p className="text-sm text-[var(--app-muted)]">
              Add new purchase order details
            </p>
          </div>

        </div>

        <RHFForm onSubmit={handleSave} className="space-y-5">

          {/* PURCHASE DETAILS */}
          <section className="global-card p-5">

            <h2 className="mb-5 text-lg font-semibold">
              Purchase Order Details
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Voucher No. *
                </label>

                <input
                  type="text"
                  name="voucherNo"
                  value={voucherNo}
                  onChange={(e) => setVoucherNo(e.target.value)}
                  className="global-input w-full"
                  required
                />
              </div>

              {/* SUPPLIER */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Supplier Name *
                </label>

                <select
                  name="supplierIndex"
                  value={supplierIndex}
                  onChange={(e) =>
                    handleSupplierChange(e.target.value)
                  }
                  className="global-input w-full"
                  required
                >
                  <option value="">Select Supplier</option>

                  {suppliers.map((item, index) => (
                    <option
                      key={item.id || index}
                      value={index}
                    >
                      {item.name}
                    </option>
                  ))}
                </select>

                {suppliers.length === 0 && (
                  <p className="mt-1 text-xs text-rose-600">
                    No suppliers found. Add suppliers first.
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Mobile Number
                </label>

                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="global-input w-full"
                  placeholder="Supplier mobile number"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  GST Number
                </label>

                <input
                  type="text"
                  value={gstNumber}
                  readOnly
                  className="global-input w-full"
                  placeholder="GST Number"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Supplier Address
                </label>

                <input
                  type="text"
                  value={supplierAddress}
                  readOnly
                  className="global-input w-full"
                  placeholder="Supplier address"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Purchase Date *
                </label>

                <input
                  type="date"
                  name="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="global-input w-full"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Mode of Payment *
                </label>

                <select
                  name="paymentMode"
                  value={paymentMode}
                  onChange={(e) => setPaymentMode(e.target.value)}
                  className="global-input w-full"
                  required
                >
                  <option value="Cash">Cash</option>
                  <option value="Online">Online</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Cheque">Cheque</option>
                  <option value="Credit">Credit</option>
                  <option value="UPI">UPI</option>
                </select>
              </div>

            </div>
          </section>

          {/* PRODUCT DETAILS */}
          <section className="global-card p-5">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

              <h2 className="text-lg font-semibold">
                Product Details
              </h2>

              <button
                type="button"
                onClick={addProduct}
                className="global-btn flex items-center gap-2"
              >
                <Plus size={17} />
                Add Product
              </button>

            </div>

            <div className="w-full overflow-x-auto">

              <table className="global-table min-w-[900px] text-left">

                <thead>
                  <tr className="bg-[var(--primary)] text-white">
                    <th>S.No.</th>
                    <th>Product Name</th>
                    <th>HSN</th>
                    <th>Unit</th>
                    <th>Quantity</th>
                    <th>Rate</th>
                    <th>Amount</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>

                <tbody>

                  {productRows.map((item, index) => (

                    <tr key={index}>

                      <td>{index + 1}</td>

                      {/* PRODUCT DROPDOWN */}
                      <td>
                        <select
                          name={`productRows.${index}.productIndex`}
                          value={item.productIndex}
                          onChange={(e) =>
                            updateProduct(
                              index,
                              "productIndex",
                              e.target.value
                            )
                          }
                          className="global-input min-w-[180px] w-full"
                        >
                          <option value="">Select Product</option>

                          {products.map((product, productIndex) => {
                            const name = getProductName(product);

                            if (!name) return null;

                            return (
                              <option
                                key={product.id || productIndex}
                                value={productIndex}
                              >
                                {name}
                              </option>
                            );
                          })}

                        </select>
                      </td>

                      <td>
                        <input
                          type="text"
                          value={item.hsn}
                          readOnly
                          className="global-input w-24"
                          placeholder="HSN"
                        />
                      </td>

                      <td>
                        <input
                          type="text"
                          value={item.uom}
                          readOnly
                          className="global-input w-20"
                          placeholder="Unit"
                        />
                      </td>

                      <td>
                        <input
                          type="number"
                          name={`productRows.${index}.quantity`}
                          min="1"
                          required
                          value={item.quantity}
                          onChange={(e) =>
                            updateProduct(
                              index,
                              "quantity",
                              e.target.value
                            )
                          }
                          className="global-input w-24"
                        />
                      </td>

                      <td>
                        <input
                          type="number"
                          name={`productRows.${index}.rate`}
                          min="0"
                          step="0.01"
                          required
                          value={item.rate}
                          onChange={(e) =>
                            updateProduct(
                              index,
                              "rate",
                              e.target.value
                            )
                          }
                          className="global-input w-28"
                        />
                      </td>

                      <td className="whitespace-nowrap font-semibold">
                        ₹{Number(item.amount || 0).toFixed(2)}
                      </td>

                      <td>
                        <div className="flex justify-center">

                          <button
                            type="button"
                            onClick={() => removeProduct(index)}
                            title="Remove Product"
                            className="flex h-9 w-9 items-center justify-center bg-rose-600 text-white hover:bg-rose-700"
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            {products.length === 0 && (
              <p className="mt-3 text-sm text-rose-600">
                No products found. Add products first.
              </p>
            )}

            {/* TOTAL */}
            <div className="mt-5 flex justify-end">

              <div className="min-w-[220px] border border-[var(--app-border)] p-4">

                <p className="text-sm text-[var(--app-muted)]">
                  Total Amount
                </p>

                <h3 className="mt-1 text-2xl font-bold text-[var(--primary)]">
                  ₹{totalAmount.toFixed(2)}
                </h3>

              </div>

            </div>

          </section>

          {/* NOTES */}
          <section className="global-card p-5">

            <label className="mb-2 block text-sm font-medium">
              Notes / Inward Instructions
            </label>

            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Enter additional notes..."
              className="global-input w-full"
            />

          </section>

          {/* SAVE */}
          <div className="flex flex-wrap justify-start gap-3">

            <button
              type="submit"
              disabled={saving}
              className="global-btn flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={17} />

              {saving ? "Saving..." : "Save Purchase Order"}
            </button>

          </div>

        </RHFForm>

      </main>

    </div>
  );
}
