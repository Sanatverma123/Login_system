import DataTable from "../../components/common/DataTable.jsx";
import { confirmDelete } from "../../components/ConfirmDeleteModal/ConfirmDeleteModal.jsx";

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ChevronsLeft,
  ChevronsRight,
  ChevronLeft,
  ChevronRight,
  Search,
  Hash,
  Plus,
  FileSpreadsheet,
  FileText,
  Download,
  Trash2,
  ChevronsUpDown,
} from "lucide-react";

import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../components/Navbar/Navbar.jsx";

import {
  showSuccess,
  showError,
  showInfo,
} from "../../components/Toast.jsx";

import { downloadQuotationPDF } from "./QuotationPDF.jsx";

export default function Quotation() {
  const navigate = useNavigate();

  const [quotations, setQuotations] = useState([]);
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // LOAD QUOTATIONS
  useEffect(() => {
    const loadData = () => {
      try {
        const data = JSON.parse(
          localStorage.getItem("quotations") || "[]"
        );

        setQuotations(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Load quotation error:", error);
        setQuotations([]);
      }
    };

    loadData();

    window.addEventListener("storage", loadData);

    return () => {
      window.removeEventListener("storage", loadData);
    };
  }, []);

  // SAVE DATA
  const saveData = (data) => {
    localStorage.setItem("quotations", JSON.stringify(data));
    setQuotations(data);
  };

  // NEXT QUOTATION NUMBER
  const getNextNumber = () => {
    const numbers = quotations.map((item) => {
      const match = String(
        item.quotationNo || item.quotationNumber || ""
      ).match(/^QTN-(\d+)$/i);

      return match ? Number(match[1]) : 0;
    });

    return `QTN-${String(
      Math.max(106, ...numbers) + 1
    ).padStart(3, "0")}`;
  };

  // DATE FORMAT
  const getDate = (value) => {
    if (!value) return "";

    const stringValue = String(value);

    if (/^\d{4}-\d{2}-\d{2}/.test(stringValue)) {
      return stringValue.slice(0, 10);
    }

    const match = stringValue.match(
      /^(\d{2})\/(\d{2})\/(\d{4})$/
    );

    if (match) {
      return `${match[3]}-${match[2]}-${match[1]}`;
    }

    return "";
  };

  const formatDate = (value) => {
    const date = getDate(value);

    if (!date) return value || "-";

    const [year, month, day] = date.split("-");

    return `${day}/${month}/${year}`;
  };

  // SEARCH AND DATE FILTER
  const filteredData = useMemo(() => {
    return quotations.filter((item) => {
      const customer =
        item.customerName ||
        item.customer?.name ||
        "";

      const phone =
        item.mobileNo ||
        item.phone ||
        item.customer?.phone ||
        "";

      const quotationNo =
        item.quotationNo ||
        item.quotationNumber ||
        "";

      const productNames = Array.isArray(item.products)
        ? item.products
            .map((product) =>
              typeof product === "string"
                ? product
                : product.name || product.productName || ""
            )
            .join(" ")
        : "";

      const text = search.trim().toLowerCase();

      const matchesSearch =
        String(customer).toLowerCase().includes(text) ||
        String(phone).toLowerCase().includes(text) ||
        String(quotationNo).toLowerCase().includes(text) ||
        productNames.toLowerCase().includes(text);

      const date = getDate(item.createdDate || item.date);

      return (
        matchesSearch &&
        (!fromDate || date >= fromDate) &&
        (!toDate || date <= toDate)
      );
    });
  }, [quotations, search, fromDate, toDate]);

  // PAGINATION
  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / rowsPerPage)
  );

  const safePage = Math.min(currentPage, totalPages);

  const pageData = filteredData.slice(
    (safePage - 1) * rowsPerPage,
    safePage * rowsPerPage
  );

  // DELETE QUOTATION
  const handleDelete = async (quotation) => {
    if (!quotation) return;

    const quotationNo =
      quotation.quotationNo ||
      quotation.quotationNumber ||
      "this quotation";

    const confirmed = await confirmDelete(
      `Are you sure you want to delete ${quotationNo}?`
    );

    if (!confirmed) return;

    try {
      const storedData = JSON.parse(
        localStorage.getItem("quotations") || "[]"
      );

      if (!Array.isArray(storedData)) {
        showError("Quotation data is invalid!");
        return;
      }

      const quotationIndex = storedData.findIndex((item) => {
        if (
          quotation.id !== undefined &&
          quotation.id !== null &&
          item.id !== undefined &&
          item.id !== null
        ) {
          return String(item.id) === String(quotation.id);
        }

        return (
          String(
            item.quotationNo || item.quotationNumber || ""
          ) ===
            String(
              quotation.quotationNo ||
                quotation.quotationNumber ||
                ""
            ) &&
          String(
            item.customerName || item.customer?.name || ""
          ) ===
            String(
              quotation.customerName ||
                quotation.customer?.name ||
                ""
            ) &&
          String(item.createdDate || item.date || "") ===
            String(quotation.createdDate || quotation.date || "")
        );
      });

      if (quotationIndex === -1) {
        showError("Quotation not found!");
        return;
      }

      const updated = storedData.filter(
        (_, index) => index !== quotationIndex
      );

      saveData(updated);

      const nextPages = Math.max(
        1,
        Math.ceil(
          Math.max(0, filteredData.length - 1) / rowsPerPage
        )
      );

      setCurrentPage((page) => Math.min(page, nextPages));

      showSuccess("Quotation deleted successfully!");
    } catch (error) {
      console.error("Delete quotation error:", error);
      showError("Unable to delete quotation!");
    }
  };

  // CREATE QUOTATION
  const handleCreate = () => {
    navigate("/add-quotation", {
      state: {
        quotationNo: getNextNumber(),
      },
    });
  };

  // NEXT QUOTATION NUMBER
  const handleQuotationNumber = () => {
    showInfo(`Next Quotation Number: ${getNextNumber()}`);
  };

  // DOWNLOAD EXCEL / CSV
  const handleExcel = () => {
    try {
      const headers = [
        "Customer Name",
        "Quotation No",
        "Mobile No",
        "Sales Person",
        "Created Date",
      ];

      const rows = filteredData.map((item) => [
        item.customerName || item.customer?.name || "",
        item.quotationNo || item.quotationNumber || "",
        item.mobileNo || item.phone || "",
        item.salesPerson || "",
        item.createdDate || item.date || "",
      ]);

      const csv = [headers, ...rows]
        .map((row) =>
          row
            .map(
              (value) =>
                `"${String(value).replace(/"/g, '""')}"`
            )
            .join(",")
        )
        .join("\n");

      const blob = new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "Quotations.csv";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);

      showSuccess("Quotation file downloaded!");
    } catch (error) {
      console.error("Excel download error:", error);
      showError("Unable to download quotation file!");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--app-bg)]">
      <Sidebar />
      <Navbar />

      <main className="pt-24 px-4 sm:px-6 pb-6 lg:ml-[250px]">

        {/* PAGE HEADER */}
        <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">

          <div className="flex shrink-0 items-center gap-3">
            <div className="bg-[var(--primary)] text-white p-2.5">
              <FileText size={22} />
            </div>

            <div>
              <h1 className="text-2xl font-semibold text-[var(--app-heading)]">
                All Quotations
              </h1>
              <p className="text-sm text-[var(--app-muted)]">
                Manage and download your quotations
              </p>
            </div>
          </div>

          {/* RIGHT SIDE ACTIONS */}
          <div className="flex flex-wrap items-center justify-start xl:justify-end gap-3">

            {/* SEARCH */}
            <div className="relative w-full sm:w-[240px]">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--app-muted)]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="    Search quotation..."
                className="global-input pl-10 w-full"
              />
            </div>

            {/* QUOTATION NUMBER */}
            <button
              type="button"
              onClick={handleQuotationNumber}
              className="global-btn flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Hash size={18} />
              Quotation No.
            </button>

            {/* CREATE QUOTATION */}
            <button
              type="button"
              onClick={handleCreate}
              className="global-btn flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Plus size={19} />
              Create Quotation
            </button>
          </div>
        </div>

        {/* DATE FILTER AND DOWNLOAD */}
        <div className="mb-5 flex flex-col lg:flex-row lg:items-center lg:justify-end gap-3">

          <div className="flex flex-col sm:flex-row gap-3">

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium whitespace-nowrap text-[var(--app-heading)]">
                From:
              </label>

              <input
                type="date"
                value={fromDate}
                onChange={(e) => {
                  setFromDate(e.target.value);
                  setCurrentPage(1);
                }}
                className="global-input w-full sm:w-[170px]"
              />
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-medium whitespace-nowrap text-[var(--app-heading)]">
                To:
              </label>

              <input
                type="date"
                value={toDate}
                onChange={(e) => {
                  setToDate(e.target.value);
                  setCurrentPage(1);
                }}
                className="global-input w-full sm:w-[170px]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleExcel}
            className="global-btn flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <FileSpreadsheet size={18} />
            Download Excel
          </button>
        </div>

        {/* QUOTATION TABLE */}
        <div className="global-card overflow-hidden">

          <div className="overflow-x-auto">
            <DataTable className="global-table min-w-[950px] w-full">

              <thead>
                <tr className="bg-[var(--primary)] text-white">
                  <th className="text-left">Customer Name</th>
                  <th className="text-left">Quotation No.</th>
                  <th className="text-left">Mobile No.</th>
                  <th className="text-left">Sales Person</th>
                  <th className="text-left">Created Date</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {pageData.length > 0 ? (
                  pageData.map((item, index) => (
                    <tr
                      key={
                        item.id ??
                        item.quotationNo ??
                        item.quotationNumber ??
                        index
                      }
                      className="hover:bg-[var(--app-surface-soft)]"
                    >
                      <td className="font-medium">
                        {item.customerName ||
                          item.customer?.name ||
                          "-"}
                      </td>

                      <td className="font-semibold text-[var(--primary)]">
                        {item.quotationNo ||
                          item.quotationNumber ||
                          "-"}
                      </td>

                      <td>
                        {item.mobileNo ||
                          item.phone ||
                          item.customer?.phone ||
                          "-"}
                      </td>

                      <td>{item.salesPerson || "-"}</td>

                      <td>
                        {formatDate(
                          item.createdDate || item.date
                        )}
                      </td>

                      <td>
                        <div className="flex justify-center items-center gap-2">

                          {/* DELETE */}
                          <button
                            type="button"
                            onClick={() => handleDelete(item)}
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-2.5 flex items-center justify-center gap-2 whitespace-nowrap transition"
                            title="Delete Quotation"
                          >
                            <Trash2 size={16} />
                            <span>DELETE</span>
                          </button>

                          {/* DOWNLOAD PDF */}
                          <button
                            type="button"
                            onClick={() => {
                              try {
                                downloadQuotationPDF(item, formatDate);
                              } catch (error) {
                                console.error("PDF download error:", error);
                                showError("Unable to download PDF!");
                              }
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2.5 flex items-center justify-center gap-2 whitespace-nowrap transition"
                            title="Download Quotation PDF"
                          >
                            <Download size={16} />
                            <span>DOWNLOAD</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-12">
                      <FileText
                        size={35}
                        className="mx-auto mb-3 text-[var(--app-muted)]"
                      />

                      <p className="font-semibold text-[var(--app-heading)]">
                        No Quotations Found
                      </p>

                      <p className="text-sm text-[var(--app-muted)] mt-1">
                        Create a quotation to see it here.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </DataTable>
          </div>

          {/* PAGINATION */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-t border-[var(--app-border)]">

            <p className="text-sm text-[var(--app-muted)]">
              Total Quotations:{" "}
              <span className="font-semibold text-[var(--app-heading)]">
                {filteredData.length}
              </span>
            </p>

            <div className="flex flex-wrap items-center justify-end gap-5">

              {/* ROWS PER PAGE */}
              <div className="flex items-center gap-2 text-sm text-[var(--app-heading)]">
                <span>Rows per page:</span>

                <select
                  value={rowsPerPage}
                  onChange={(e) => {
                    setRowsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="border-0 bg-transparent outline-none font-medium cursor-pointer"
                >
                  {[5, 10, 25, 50, 100].map((number) => (
                    <option key={number} value={number}>
                      {number}
                    </option>
                  ))}
                </select>

                <ChevronsUpDown size={13} />
              </div>

              {/* RECORD COUNT */}
              <span className="text-sm whitespace-nowrap text-[var(--app-heading)]">
                {filteredData.length === 0
                  ? "0-0 of 0"
                  : `${(safePage - 1) * rowsPerPage + 1}-${Math.min(
                      safePage * rowsPerPage,
                      filteredData.length
                    )} of ${filteredData.length}`}
              </span>

              {/* PAGE BUTTONS */}
              <div className="flex items-center gap-1">

                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage(1)}
                  className="p-2 hover:bg-[var(--app-surface-soft)] disabled:opacity-30 disabled:cursor-not-allowed"
                  title="First Page"
                >
                  <ChevronsLeft size={19} />
                </button>

                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() =>
                    setCurrentPage((page) => Math.max(1, page - 1))
                  }
                  className="p-2 hover:bg-[var(--app-surface-soft)] disabled:opacity-30 disabled:cursor-not-allowed"
                  title="Previous Page"
                >
                  <ChevronLeft size={19} />
                </button>

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() =>
                    setCurrentPage((page) =>
                      Math.min(totalPages, page + 1)
                    )
                  }
                  className="p-2 hover:bg-[var(--app-surface-soft)] disabled:opacity-30 disabled:cursor-not-allowed"
                  title="Next Page"
                >
                  <ChevronRight size={19} />
                </button>

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => setCurrentPage(totalPages)}
                  className="p-2 hover:bg-[var(--app-surface-soft)] disabled:opacity-30 disabled:cursor-not-allowed"
                  title="Last Page"
                >
                  <ChevronsRight size={19} />
                </button>

              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
