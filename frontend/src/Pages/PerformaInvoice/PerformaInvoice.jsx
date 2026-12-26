import DataTable from "../../components/common/DataTable.jsx";
import { confirmDelete } from "../../components/ConfirmDeleteModal/ConfirmDeleteModal.jsx";
import { getCurrentUser, ROLE } from "../../utils/permissions.js";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FileText,
  Plus,
  Download,
  Trash2,
  Menu,
} from "lucide-react";

import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../components/Navbar/Navbar.jsx";
import Tope from "./Tope.jsx";

import {
  showSuccess,
  showError,
} from "../../components/Toast.jsx";

function PerformaInvoice() {
  const isSuperAdmin = getCurrentUser()?.role === ROLE.SUPER_ADMIN;
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [invoices, setInvoices] = useState([]);
  const [search, setSearch] = useState("");

  // GENERATE INVOICE NUMBER
  const generateInvoiceNumber = (number) => {
    return `PI-${String(number).padStart(3, "0")}`;
  };

  // GET NEXT INVOICE NUMBER
  const getNextInvoiceNumber = (invoiceList) => {
    const existingNumbers = invoiceList
      .map((invoice) => {
        const number =
          invoice.invoiceNumber || invoice.invoiceNo || "";

        const match = String(number).match(/^PI-(\d+)$/i);

        return match ? Number(match[1]) : 0;
      });

    const highestNumber = Math.max(0, ...existingNumbers);

    return generateInvoiceNumber(highestNumber + 1);
  };

  // LOAD INVOICES
  useEffect(() => {
    try {
      const savedInvoices = JSON.parse(
        localStorage.getItem("performaInvoices") || "[]"
      );

      if (!Array.isArray(savedInvoices)) {
        setInvoices([]);
        return;
      }

      // Assign numbers only to invoices without a number
      let nextNumber = Math.max(
        0,
        ...savedInvoices.map((invoice) => {
          const number =
            invoice.invoiceNumber || invoice.invoiceNo || "";

          const match = String(number).match(/^PI-(\d+)$/i);

          return match ? Number(match[1]) : 0;
        })
      );

      const updatedInvoices = savedInvoices.map((invoice) => {
        const existingNumber =
          invoice.invoiceNumber || invoice.invoiceNo;

        if (existingNumber) {
          return {
            ...invoice,
            invoiceNumber: existingNumber,
          };
        }

        nextNumber += 1;

        return {
          ...invoice,
          invoiceNumber: generateInvoiceNumber(nextNumber),
        };
      });

      localStorage.setItem(
        "performaInvoices",
        JSON.stringify(updatedInvoices)
      );

      setInvoices(updatedInvoices);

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
            : item.productName || item.name || item.product || ""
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
  const handleDelete = async (id) => {
    if (!await confirmDelete("Are you sure you want to delete this invoice?")) {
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

  // DOWNLOAD EXCEL
  const handleDownloadExcel = () => {
    showError("Excel download function is not connected yet.");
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

        {/* TOP COMPONENT */}
        <Tope
          onSearch={(value) => setSearch(value)}
          onDownloadExcel={handleDownloadExcel}
          totalInvoices={invoices.length}
        />

        {/* PAGE HEADER */}
        <div className="mb-6 flex flex-wrap items-center gap-3 border-b border-[var(--app-border)] pb-5">

        </div>

        {/* INVOICE TABLE */}
        <div className="global-card w-full overflow-hidden">

          <div className="w-full overflow-x-auto">

            <DataTable className="global-table min-w-[1050px] text-left">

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

                      {/* INVOICE NUMBER */}
                      <td className="font-semibold text-[var(--app-heading)]">
                        {invoice.invoiceNumber || invoice.invoiceNo || "—"}
                      </td>

                      {/* CUSTOMER */}
                      <td className="text-[var(--app-heading)]">
                        {invoice.customerName || invoice.customer || "—"}
                      </td>

                      {/* PRODUCTS */}
                      <td className="max-w-[250px] whitespace-normal text-[var(--app-text)]">
                        {getProducts(invoice) || "—"}
                      </td>

                      {/* DATE */}
                      <td className="text-[var(--app-text)]">
                        {invoice.date || invoice.invoiceDate || "—"}
                      </td>

                      {/* PAYMENT */}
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

                          {isSuperAdmin && <button
                            type="button"
                            title="Delete Invoice"
                            onClick={() => handleDelete(invoice.id)}
                            className="flex h-9 w-9 items-center justify-center border border-red-500/20 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white"
                          >
                            <Trash2 size={17} />
                          </button>}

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
                            onClick={() => navigate("/add-invoice")}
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

            </DataTable>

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
