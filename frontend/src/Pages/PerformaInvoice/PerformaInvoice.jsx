
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FileText,
  Plus,
  Search,
  Download,
  Trash2,
  Menu,
} from "lucide-react";

import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../components/Navbar/Navbar.jsx";

import {
  showSuccess,
  showError,
} from "../../components/Toast.jsx";

function PerformaInvoice() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [invoices, setInvoices] = useState([]);
  const [search, setSearch] = useState("");

  // LOAD INVOICES
  useEffect(() => {
    try {
      const savedInvoices = JSON.parse(
        localStorage.getItem("performaInvoices") || "[]"
      );

      setInvoices(
        Array.isArray(savedInvoices) ? savedInvoices : []
      );
    } catch (error) {
      console.error("Unable to load invoices:", error);
      setInvoices([]);
      showError("Unable to load invoices!");
    }
  }, []);

  // GET PRODUCT NAMES
  const getProducts = (invoice) => {
    const products = invoice.products || invoice.items || [];

    if (Array.isArray(products)) {
      return products
        .map((item) =>
          typeof item === "string"
            ? item
            : item.productName ||
              item.name ||
              item.product ||
              ""
        )
        .filter(Boolean)
        .join(", ");
    }

    return String(products || "");
  };

  // SEARCH INVOICES
  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) => {
      const searchText = search.toLowerCase();

      const searchableData = [
        invoice.invoiceNumber,
        invoice.invoiceNo,
        invoice.customerName,
        invoice.customer,
        invoice.salesPerson,
        invoice.destination,
        getProducts(invoice),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableData.includes(searchText);
    });
  }, [invoices, search]);

  // OPEN PDF PAGE
  const handleDownload = (invoice) => {
    navigate(
      `/performa-invoice/pdf?id=${encodeURIComponent(invoice.id ?? "")}`,
      {
        state: { invoice },
      }
    );
  };

  // DELETE INVOICE
  const handleDelete = (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this invoice?"
      )
    ) {
      return;
    }

    try {
      const updatedInvoices = invoices.filter(
        (invoice) => String(invoice.id) !== String(id)
      );

      localStorage.setItem(
        "performaInvoices",
        JSON.stringify(updatedInvoices)
      );

      setInvoices(updatedInvoices);
      showSuccess("Invoice deleted successfully!");
    } catch (error) {
      console.error("Delete invoice error:", error);
      showError("Unable to delete invoice!");
    }
  };

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[var(--app-bg)] text-[var(--app-heading)]">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Performa Invoice"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* NAVBAR */}
      <Navbar onMenuClick={() => setSidebarOpen(true)} />

      {/* MAIN CONTENT */}
      <main className="ml-0 min-h-screen w-full min-w-0 flex-1 box-border px-4 pb-10 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">

        {/* PAGE HEADER */}
        <div className="mb-6 flex flex-wrap items-center gap-3 border-b border-[var(--app-border)] pb-5">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[var(--app-surface-soft)] text-[var(--primary)]">
            <FileText size={25} />
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold text-[var(--app-heading)]">
              Performa Invoice
            </h1>

            <p className="mt-1 text-sm text-[var(--app-muted)]">
              Manage your performa invoices.
            </p>
          </div>

          {/* MOBILE MENU */}
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="global-btn flex items-center justify-center p-2 lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>

          {/* SEARCH */}
          <div className="relative w-full sm:w-[280px]">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--app-muted)]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search invoice..."
              className="global-input pl-10"
            />
          </div>

          {/* NEW INVOICE */}
          <button
            type="button"
            onClick={() => navigate("/add-performa-invoice")}
            className="global-btn flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            New Invoice
          </button>
        </div>

        {/* INVOICE TABLE */}
        <div className="global-card w-full overflow-hidden">

         
          {/* TABLE */}
          <div className="w-full overflow-x-auto">
            <table className="global-table min-w-[1050px] text-left">

              <thead>
                <tr className="bg-[var(--primary)] text-white">
                  <th className="text-xs font-semibold uppercase">
                    Invoice No.
                  </th>

                  <th className="text-xs font-semibold uppercase">
                    Customer
                  </th>

                  <th className="text-xs font-semibold uppercase">
                    Products
                  </th>

                  <th className="text-xs font-semibold uppercase">
                    Date
                  </th>

                  <th className="text-xs font-semibold uppercase">
                    Mode / Terms of Payment
                  </th>

                  <th className="text-center text-xs font-semibold uppercase">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredInvoices.length > 0 ? (
                  filteredInvoices.map((invoice, index) => (
                    <tr key={invoice.id ?? index}>

                      <td className="font-semibold text-[var(--app-heading)]">
                        {invoice.invoiceNumber ||
                          invoice.invoiceNo ||
                          `PI-${invoice.id ?? index + 1}`}
                      </td>

                      <td className="text-[var(--app-heading)]">
                        {invoice.customerName ||
                          invoice.customer ||
                          "—"}
                      </td>

                      <td className="max-w-[250px] whitespace-normal text-[var(--app-text)]">
                        {getProducts(invoice) || "—"}
                      </td>

                      <td className="text-[var(--app-text)]">
                        {invoice.date ||
                          invoice.invoiceDate ||
                          "—"}
                      </td>

                      <td className="text-[var(--app-text)]">
                        {invoice.paymentMode ||
                          invoice.modeOfPayment ||
                          invoice.paymentTerms ||
                          "—"}
                      </td>

                      {/* ACTIONS */}
                      <td>
                        <div className="flex items-center justify-center gap-2">

                          <button
                            type="button"
                            title="Download Invoice PDF"
                            onClick={() => handleDownload(invoice)}
                            className="flex h-9 w-9 items-center justify-center border border-[var(--app-border)] bg-[var(--app-surface-soft)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white"
                          >
                            <Download size={17} />
                          </button>

                          <button
                            type="button"
                            title="Delete Invoice"
                            onClick={() => handleDelete(invoice.id)}
                            className="flex h-9 w-9 items-center justify-center border border-red-500/20 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white"
                          >
                            <Trash2 size={17} />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-14 text-center">

                      <div className="flex flex-col items-center justify-center gap-3">

                        <FileText
                          size={38}
                          className="text-[var(--app-muted)]"
                        />

                        <p className="font-semibold text-[var(--app-heading)]">
                          No invoices found
                        </p>

                        <p className="text-sm text-[var(--app-muted)]">
                          {search
                            ? "Try another search."
                            : "Create your first performa invoice."}
                        </p>

                        {!search && (
                          <button
                            type="button"
                            onClick={() =>
                              navigate("/add-performa-invoice")
                            }
                            className="global-btn mt-2 flex items-center gap-2"
                          >
                            <Plus size={17} />
                            Create Invoice
                          </button>
                        )}

                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* TABLE FOOTER */}
          <div className="border-t border-[var(--app-border)] px-5 py-4 text-sm text-[var(--app-muted)]">
            Showing {filteredInvoices.length} of {invoices.length} invoices
          </div>

        </div>
      </main>
    </div>
  );
}

export default PerformaInvoice;
