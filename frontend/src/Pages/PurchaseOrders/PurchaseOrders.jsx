import DataTable from "../../components/common/DataTable.jsx";
import { confirmDelete } from "../../components/ConfirmDeleteModal/ConfirmDeleteModal.jsx";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUpDown,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  Hash,
  Plus,
  Search,
  ShoppingCart,
  Trash2,
} from "lucide-react";

import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../components/Navbar/Navbar.jsx";

import { showError, showInfo, showSuccess } from "../../components/Toast.jsx";

const STORAGE_KEY = "purchaseOrders";

// Read Purchase Orders
const readOrders = () => {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
};

// Voucher Number
const getVoucher = (order) =>
  order.voucherNo || order.voucherNumber || order.purchaseOrderNo || "—";

// Supplier Name
const getSupplier = (order) => {
  if (typeof order.supplier === "string") {
    return order.supplier;
  }

  return (
    order.supplierName ||
    order.supplier?.name ||
    order.supplier?.supplierName ||
    "—"
  );
};

// Payment Mode
const getPaymentMode = (order) =>
  order.paymentMode || order.modeOfPayment || order.paymentTerms || "—";

// Date Format
const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-GB");
};

// Escape HTML
const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });

// Main Component
export default function PurchaseOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState(readOrders);

  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [expandedId, setExpandedId] = useState(null);

  // Generate Next Voucher Number
  const getNextVoucher = () => {
    const numbers = orders.map((order) => {
      const match = String(getVoucher(order)).match(/^PU-(\d+)$/i);

      return match ? Number(match[1]) : 0;
    });

    const nextNumber = Math.max(0, ...numbers) + 1;

    return `PU-${String(nextNumber).padStart(3, "0")}`;
  };

  // Search and Date Filter
  const filteredOrders = useMemo(() => {
    const term = search.trim().toLowerCase();

    return orders.filter((order) => {
      const dateValue =
        order.date || order.purchaseDate || order.createdDate || "";

      const date = dateValue ? new Date(dateValue) : null;

      const dateString =
        date && !Number.isNaN(date.getTime())
          ? `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
              2,
              "0",
            )}-${String(date.getDate()).padStart(2, "0")}`
          : String(dateValue).slice(0, 10);

      const productNames = Array.isArray(order.products)
        ? order.products
            .map((product) =>
              typeof product === "string"
                ? product
                : product.productName ||
                  product.name ||
                  product.product?.name ||
                  "",
            )
            .join(" ")
        : "";

      const searchableText = [
        getSupplier(order),
        getVoucher(order),
        getPaymentMode(order),
        order.createdBy,
        order.phone,
        order.mobileNo,
        productNames,
      ]
        .join(" ")
        .toLowerCase();

      return (
        searchableText.includes(term) &&
        (!fromDate || dateString >= fromDate) &&
        (!toDate || dateString <= toDate)
      );
    });
  }, [orders, search, fromDate, toDate]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / rowsPerPage),
  );

  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * rowsPerPage;

  const pageOrders = filteredOrders.slice(startIndex, startIndex + rowsPerPage);

  // Save Orders
  const persistOrders = (nextOrders) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextOrders));

      setOrders(nextOrders);
    } catch {
      showError("Unable to save purchase orders.");
    }
  };

  // Delete Order
  const handleDelete = async (order) => {
    const confirmed = await confirmDelete(`Delete ${getVoucher(order)}?`);

    if (!confirmed) return;

    const nextOrders = orders.filter((item) => item !== order);

    persistOrders(nextOrders);

    setCurrentPage((page) =>
      Math.min(
        page,
        Math.max(
          1,
          Math.ceil(
            filteredOrders.filter((item) => item !== order).length /
              rowsPerPage,
          ),
        ),
      ),
    );

    setExpandedId(null);

    showSuccess("Purchase order deleted successfully!");
  };

  // Mark Inward
  const markInward = (order) => {
    const nextOrders = orders.map((item) =>
      item === order
        ? {
            ...item,
            inwardStatus: "Inwarded",
            isInwarded: true,
            inwardDate: new Date().toISOString(),
          }
        : item,
    );

    persistOrders(nextOrders);

    showSuccess("Purchase order marked as inwarded!");
  };

  // Download Excel Compatible CSV
  const downloadExcel = () => {
    if (filteredOrders.length === 0) {
      showInfo("No purchase orders available to export.");
      return;
    }

    const headers = [
      "Supplier Name",
      "Voucher No",
      "Mode of Payment",
      "Date",
      "Created Date",
      "Created By",
      "Inward Status",
    ];

    const rows = filteredOrders.map((order) => [
      getSupplier(order),
      getVoucher(order),
      getPaymentMode(order),
      order.date || order.purchaseDate || "",
      order.createdDate || "",
      order.createdBy || "",
      order.inwardStatus || (order.isInwarded ? "Inwarded" : "Pending Inward"),
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
          .join(","),
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "Purchase-Orders.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);

    showSuccess("Purchase orders exported!");
  };

  // PDF Preview / Download using Print
  const openPdf = (order, download = false) => {
    const products = Array.isArray(order.products) ? order.products : [];

    const productRows = products
      .map((item, index) => {
        const name =
          typeof item === "string"
            ? item
            : item.productName || item.name || item.product?.name || "Product";

        const quantity =
          typeof item === "string" ? "" : item.quantity || item.qty || "";

        const rate =
          typeof item === "string" ? "" : item.rate || item.price || "";

        const amount =
          typeof item === "string" ? "" : item.amount || item.total || "";

        return `
          <tr>
            <td>${index + 1}</td>
            <td>${escapeHtml(name)}</td>
            <td>${escapeHtml(quantity)}</td>
            <td>${escapeHtml(rate)}</td>
            <td>${escapeHtml(amount)}</td>
          </tr>
        `;
      })
      .join("");

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>${escapeHtml(getVoucher(order))}</title>

        <style>
          * {
            box-sizing: border-box;
          }

          body {
            font-family: Arial, sans-serif;
            padding: 32px;
            color: #222;
          }

          h1 {
            color: #6500c9;
            margin-bottom: 5px;
          }

          h2 {
            margin-top: 10px;
          }

          .details {
            margin-top: 25px;
            line-height: 1.8;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 24px;
          }

          td, th {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
          }

          th {
            background: #6500c9;
            color: white;
          }

          @media print {
            body {
              padding: 10px;
            }
          }
        </style>
      </head>

      <body>
        <h1>Purchase Order</h1>

        <h2>${escapeHtml(getVoucher(order))}</h2>

        <div class="details">
          <p>
            <b>Supplier:</b>
            ${escapeHtml(getSupplier(order))}
          </p>

          <p>
            <b>Date:</b>
            ${escapeHtml(formatDate(order.date || order.purchaseDate))}
          </p>

          <p>
            <b>Payment Mode:</b>
            ${escapeHtml(getPaymentMode(order))}
          </p>

          <p>
            <b>Created By:</b>
            ${escapeHtml(order.createdBy || "—")}
          </p>
        </div>

        <DataTable>
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Rate</th>
              <th>Amount</th>
            </tr>
          </thead>

          <tbody>
            ${
              productRows ||
              "<tr><td colspan='5'>No product details available</td></tr>"
            }
          </tbody>
        </DataTable>

        <p>
          <b>Inward Status:</b>
          ${escapeHtml(
            order.inwardStatus ||
              (order.isInwarded ? "Inwarded" : "Pending Inward"),
          )}
        </p>
      </body>
      </html>
    `;

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      showError("Please allow pop-ups to view the PDF.");
      return;
    }

    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();

    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();
    };

    if (download) {
      showInfo("Print dialog opened. Select Save as PDF to download.");
    }
  };

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[var(--app-bg)] text-[var(--app-heading)]">
      <Sidebar activeMenu="Purchase Orders" />

      <Navbar />

      <main className="ml-0 min-h-screen w-full min-w-0 flex-1 box-border px-4 pb-8 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">
        {/* HEADER */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Left Heading */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="bg-[var(--primary)] text-white p-2.5">
              <FileText size={22} />
            </div>

            <h1 className="whitespace-nowrap text-2xl font-semibold">
              All Purchase Orders
            </h1>
          </div>

          {/* Right Side Actions */}
          <div className="flex flex-wrap items-center justify-end gap-3">
            {/* SEARCH */}
            <div className="relative w-full sm:w-[240px] lg:w-[230px]">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--app-muted)]"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="    Search name, phone or product"
                className="global-input w-full pl-10"
              />
            </div>

            {/* SET VOUCHER */}
            <button
              type="button"
              onClick={() => showInfo(`Next Voucher No.: ${getNextVoucher()}`)}
              className="global-btn flex shrink-0 items-center justify-center gap-2 whitespace-nowrap"
            >
              <Hash size={18} />
              Set Voucher No.
            </button>

            {/* CREATE PURCHASE ORDER */}
            <button
              type="button"
              onClick={() =>
                navigate("/add-purchase-order", {
                  state: {
                    voucherNo: getNextVoucher(),
                  },
                })
              }
              className="global-btn flex shrink-0 items-center justify-center gap-2 whitespace-nowrap"
            >
              <Plus size={18} />
              Create Purchase Order
            </button>
          </div>
        </div>

        {/* FILTERS */}
        <div className="mb-5 flex flex-col items-stretch justify-end gap-3 sm:flex-row sm:items-center">
          <label className="flex items-center gap-2 text-sm font-medium">
            From:
            <input
              type="date"
              value={fromDate}
              onChange={(event) => {
                setFromDate(event.target.value);
                setCurrentPage(1);
              }}
              className="global-input sm:w-[190px]"
            />
          </label>

          <label className="flex items-center gap-2 text-sm font-medium">
            To:
            <input
              type="date"
              value={toDate}
              onChange={(event) => {
                setToDate(event.target.value);
                setCurrentPage(1);
              }}
              className="global-input sm:w-[190px]"
            />
          </label>

          <button
            type="button"
            onClick={downloadExcel}
            className="global-btn flex items-center justify-center gap-2"
          >
            <FileSpreadsheet size={18} />
            Download Excel
          </button>
        </div>

        {/* TABLE */}
        <div className="global-card w-full overflow-hidden">
          <div className="w-full overflow-x-auto">
            <DataTable className="global-table min-w-[1120px] text-left">
              <thead>
                <tr className="bg-[var(--primary)] text-white">
                  <th>Supplier Name</th>
                  <th>Voucher No</th>
                  <th>Mode of Payment</th>
                  <th>Date</th>
                  <th>Created Date</th>
                  <th>Created By</th>
                  <th>Inward Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {pageOrders.length > 0 ? (
                  pageOrders.map((order, index) => {
                    const inwarded =
                      order.isInwarded ||
                      String(order.inwardStatus).toLowerCase() === "inwarded";

                    const rowId =
                      order.id ?? `${getVoucher(order)}-${startIndex + index}`;

                    return (
                      <tr
                        key={rowId}
                        className="hover:bg-[var(--app-surface-soft)]"
                      >
                        <td className="max-w-[180px] whitespace-normal font-medium">
                          {getSupplier(order)}
                        </td>

                        <td className="font-semibold text-[var(--primary)]">
                          {getVoucher(order)}
                        </td>

                        <td>{getPaymentMode(order)}</td>

                        <td>{formatDate(order.date || order.purchaseDate)}</td>

                        <td>{formatDate(order.createdDate)}</td>

                        <td>{order.createdBy || "—"}</td>

                        <td>
                          <span
                            className={`inline-flex whitespace-nowrap border px-3 py-1 text-xs font-semibold ${
                              inwarded
                                ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                                : "border-amber-300 bg-amber-50 text-amber-700"
                            }`}
                          >
                            {inwarded ? "✓ Inwarded" : "⌛ Pending Inward"}
                          </span>
                        </td>

                        <td>
                          <div className="flex items-center justify-center gap-2">
                            {/* VIEW PDF */}
                            <button
                              type="button"
                              title="View PDF"
                              onClick={() => openPdf(order)}
                              className="flex h-10 items-center gap-2 bg-[#a77b3c] px-3 text-xs font-bold text-white hover:opacity-90"
                            >
                              <FileText size={15} />
                              VIEW PDF
                            </button>

                            {/* DOWNLOAD PDF */}
                            <button
                              type="button"
                              title="Download PDF"
                              onClick={() => openPdf(order, true)}
                              className="flex h-10 items-center gap-2 bg-blue-600 px-3 text-xs font-bold text-white hover:bg-blue-700"
                            >
                              <Download size={15} />
                              DOWNLOAD
                            </button>

                            {/* INWARD ACTION */}
                            {inwarded ? (
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedId(
                                    expandedId === rowId ? null : rowId,
                                  )
                                }
                                className="flex h-10 items-center gap-2 bg-emerald-600 px-3 text-xs font-bold text-white hover:bg-emerald-700"
                              >
                                <Eye size={15} />
                                VIEW INWARD DETAILS
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => markInward(order)}
                                className="flex h-10 items-center gap-2 bg-amber-500 px-3 text-xs font-bold text-white hover:bg-amber-600"
                              >
                                <CalendarDays size={15} />
                                MARK AS INWARD
                              </button>
                            )}

                            {/* DELETE */}
                            <button
                              type="button"
                              title="Delete"
                              onClick={() => handleDelete(order)}
                              className="flex h-10 w-10 items-center justify-center bg-rose-600 text-white hover:bg-rose-700"
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={8} className="py-14 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <ShoppingCart
                          size={38}
                          className="text-[var(--app-muted)]"
                        />

                        <p className="font-semibold">
                          No purchase orders found
                        </p>

                        <p className="text-sm text-[var(--app-muted)]">
                          {search || fromDate || toDate
                            ? "Try changing your search or date filter."
                            : "Purchase orders will appear here after you create them."}
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </DataTable>
          </div>

          {/* INWARD DETAILS */}
          {pageOrders.map((order, index) => {
            const rowId =
              order.id ?? `${getVoucher(order)}-${startIndex + index}`;

            if (expandedId !== rowId) {
              return null;
            }

            return (
              <div
                key={`details-${rowId}`}
                className="border-t border-[var(--app-border)] bg-[var(--app-surface-soft)] p-4"
              >
                <h3 className="mb-3 font-semibold">
                  Inward Details — {getVoucher(order)}
                </h3>

                <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                  <p>
                    <b>Supplier:</b> {getSupplier(order)}
                  </p>

                  <p>
                    <b>Inward Status:</b> {order.inwardStatus || "Inwarded"}
                  </p>

                  <p>
                    <b>Inward Date:</b> {formatDate(order.inwardDate)}
                  </p>

                  <p>
                    <b>Notes:</b> {order.inwardNotes || "—"}
                  </p>
                </div>
              </div>
            );
          })}

          {/* PAGINATION */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--app-border)] px-5 py-4">
            {/* ROWS PER PAGE */}
            <div className="flex items-center gap-2 text-sm">
              <span>Rows per page:</span>

              <select
                value={rowsPerPage}
                onChange={(event) => {
                  setRowsPerPage(Number(event.target.value));

                  setCurrentPage(1);
                }}
                className="border-0 bg-transparent font-medium outline-none"
              >
                {[5, 10, 25, 50, 100].map((number) => (
                  <option key={number} value={number}>
                    {number}
                  </option>
                ))}
              </select>

              <ChevronsUpDown size={13} />
            </div>

            {/* TOTAL RECORDS */}
            <span className="whitespace-nowrap text-sm">
              {filteredOrders.length === 0
                ? "0-0 of 0"
                : `${startIndex + 1}-${Math.min(
                    startIndex + rowsPerPage,
                    filteredOrders.length,
                  )} of ${filteredOrders.length}`}
            </span>

            {/* PAGE BUTTONS */}
            <div className="flex items-center gap-2">
              {/* FIRST */}
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setCurrentPage(1)}
                className="p-1.5 disabled:opacity-30"
                title="First page"
              >
                <ChevronsLeft size={20} />
              </button>

              {/* PREVIOUS */}
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                className="p-1.5 disabled:opacity-30"
                title="Previous page"
              >
                <ChevronLeft size={20} />
              </button>

              <span className="whitespace-nowrap text-sm">
                Page {safePage} of {totalPages}
              </span>

              {/* NEXT */}
              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                className="p-1.5 disabled:opacity-30"
                title="Next page"
              >
                <ChevronRight size={20} />
              </button>

              {/* LAST */}
              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => setCurrentPage(totalPages)}
                className="p-1.5 disabled:opacity-30"
                title="Last page"
              >
                <ChevronsRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
