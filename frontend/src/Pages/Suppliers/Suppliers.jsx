import DataTable from "../../components/common/DataTable.jsx";
import { confirmDelete } from "../../components/ConfirmDeleteModal/ConfirmDeleteModal.jsx";
import { getCurrentUser, ROLE } from "../../utils/permissions.js";

import { Fragment, useMemo, useState } from "react";
import {
  Search,
  Download,
  Plus,
  Menu,
  X,
  Package,
  Eye,
  Pencil,
  Trash2,
  ChevronUp,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar.jsx";
import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import { showSuccess } from "../../components/Toast.jsx";

function Suppliers() {
  const isSuperAdmin = getCurrentUser()?.role === ROLE.SUPER_ADMIN;
  const navigate = useNavigate();

  const [expandedSupplier, setExpandedSupplier] = useState(null);
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [suppliers, setSuppliers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("suppliers") || "[]");
    } catch {
      return [];
    }
  });

  // SEARCH SUPPLIERS
  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((supplier) => {
      const searchableData = [
        ...(supplier.partyNames || []),
        ...(supplier.phoneNumbers || []),
        supplier.gstNumber,
        supplier.shipToAddress,
        supplier.billFrom,
      ];

      return searchableData.some((value) =>
        String(value || "")
          .replace(/<[^>]*>/g, " ")
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    });
  }, [suppliers, search]);

  // DELETE SUPPLIER
  const handleDelete = async (id) => {
    if (!await confirmDelete("Are you sure you want to delete this supplier?")) {
      return;
    }

    const updatedSuppliers = suppliers.filter(
      (supplier) => supplier.id !== id
    );

    setSuppliers(updatedSuppliers);
    setExpandedSupplier(null);

    localStorage.setItem("suppliers", JSON.stringify(updatedSuppliers));

    showSuccess("Supplier deleted successfully!");
  };

  // DOWNLOAD CSV REPORT
  const downloadReport = () => {
    if (filteredSuppliers.length === 0) {
      showSuccess("No supplier data available to download.");
      return;
    }

    const headers = [
      "Supplier Name",
      "Phone Numbers",
      "GST Number",
      "Ship To Address",
      "Bill From",
    ];

    const rows = filteredSuppliers.map((supplier) => [
      (supplier.partyNames || []).join(", "),
      (supplier.phoneNumbers || []).join(", "),
      supplier.gstNumber,
      supplier.shipToAddress,
      supplier.billFrom,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Suppliers-report.csv";
    link.click();

    URL.revokeObjectURL(url);

    showSuccess("Supplier report downloaded!");
  };

  // GLOBAL CSS CLASSES
  const cardClass = "global-card overflow-hidden";

  const textClass = "text-[var(--app-heading)]";

  const mutedClass = "text-[var(--app-muted)]";

  const rowClass =
    "transition-colors hover:bg-[var(--app-surface-soft)]";

  const borderClass = "border-[var(--app-border)]";

  const inputClass =
    "global-input h-11 pl-10";

  const iconButton =
    "flex items-center justify-center border border-[var(--app-border)] bg-[var(--app-surface)] p-2 text-[var(--app-heading)] transition hover:bg-[var(--app-surface-soft)]";

  const primaryButton =
    "global-btn inline-flex min-h-11 items-center justify-center gap-2 px-4 text-sm";

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[var(--app-bg)] text-[var(--app-heading)] transition-colors duration-300">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Suppliers"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* NAVBAR */}
      <Navbar onMenuClick={() => setMobileOpen(true)} />

      {/* MAIN CONTENT */}
      <main className="ml-0 min-h-screen w-full min-w-0 flex-1 box-border px-4 pb-7 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-7">

        {/* HEADER */}
        <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          {/* HEADING */}
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-800 text-white shadow-md">
              <Package size={22} />
            </div>

            <div className="min-w-0">
              <h1 className={`m-0 text-2xl font-bold sm:text-[26px] ${textClass}`}>
                All Suppliers
              </h1>

              <p className={`mt-1 text-sm ${mutedClass}`}>
                Manage your supplier information
              </p>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center">

            {/* SEARCH */}
            <div className="relative min-w-0 flex-1">
              <Search
                size={18}
                className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 ${mutedClass}`}
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="    Search suppliers..."
                className={`${inputClass} w-full text-sm sm:w-[230px]`}
              />
            </div>

            {/* DOWNLOAD */}
            <button
              type="button"
              onClick={downloadReport}
              className={`${primaryButton} max-sm:w-full`}
            >
              <Download size={18} />
              Download Reports
            </button>

            {/* ADD SUPPLIER */}
            <button
              type="button"
              onClick={() => navigate("/add-supplier")}
              className={`${primaryButton} max-sm:w-full`}
            >
              <Plus size={19} />
              Add Supplier
            </button>

          </div>
        </div>

        {/* SUPPLIER TABLE */}
        <div className={`w-full shadow-lg ${cardClass}`}>

          <div className="w-full overflow-x-auto">
            <DataTable className="w-full min-w-[850px] border-collapse text-left">

              {/* TABLE HEADER */}
              <thead className="bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-800 text-white">
                <tr>
                  {[
                    "Supplier Name",
                    "Phone",
                    "GST Number",
                    "Ship To Address",
                    "Bill From",
                    "Action",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap px-5 py-4 text-sm font-semibold"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              {/* TABLE BODY */}
              <tbody>
                {filteredSuppliers.length > 0 ? (
                  filteredSuppliers.map((supplier) => (
                    <Fragment key={supplier.id}>

                      {/* SUPPLIER ROW */}
                      <tr className={rowClass}>

                        <td className={`border-b px-5 py-5 text-sm ${borderClass} ${textClass}`}>
                          {supplier.partyNames?.join(", ") || "-"}
                        </td>

                        <td className={`border-b px-5 py-5 text-sm ${borderClass} ${textClass}`}>
                          {supplier.phoneNumbers?.join(", ") || "-"}
                        </td>

                        <td className={`border-b px-5 py-5 text-sm ${borderClass} ${textClass}`}>
                          {supplier.gstNumber || "-"}
                        </td>

                        <td className={`max-w-[220px] border-b px-5 py-5 text-sm ${borderClass} ${mutedClass}`}>
                          <div
                            className="break-words [&_img]:h-auto [&_img]:max-w-full"
                            dangerouslySetInnerHTML={{
                              __html: supplier.shipToAddress || "-",
                            }}
                          />
                        </td>

                        <td className={`max-w-[220px] border-b px-5 py-5 text-sm ${borderClass} ${mutedClass}`}>
                          <div
                            className="break-words [&_img]:h-auto [&_img]:max-w-full"
                            dangerouslySetInnerHTML={{
                              __html: supplier.billFrom || "-",
                            }}
                          />
                        </td>

                        {/* ACTION BUTTONS */}
                        <td className={`border-b px-5 py-5 ${borderClass}`}>
                          <div className="flex items-center gap-2">

                            {/* VIEW */}
                            <button
                              type="button"
                              title={
                                expandedSupplier === supplier.id
                                  ? "Hide Details"
                                  : "View Details"
                              }
                              className={`${iconButton} text-purple-500 hover:border-purple-500 hover:bg-purple-700 hover:text-white`}
                              onClick={() =>
                                setExpandedSupplier(
                                  expandedSupplier === supplier.id
                                    ? null
                                    : supplier.id
                                )
                              }
                            >
                              {expandedSupplier === supplier.id ? (
                                <ChevronUp size={17} />
                              ) : (
                                <Eye size={17} />
                              )}
                            </button>

                            {/* EDIT */}
                            <button
                              type="button"
                              title="Edit"
                              className="flex items-center justify-center border border-blue-500/20 bg-blue-500/10 p-2 text-blue-500 transition hover:bg-blue-600 hover:text-white"
                              onClick={() =>
                                navigate(`/edit-supplier/${supplier.id}`)
                              }
                            >
                              <Pencil size={16} />
                            </button>

                            {/* DELETE */}
                            {isSuperAdmin && <button
                              type="button"
                              title="Delete"
                              className="flex items-center justify-center border border-red-500/20 bg-red-500/10 p-2 text-red-500 transition hover:bg-red-600 hover:text-white"
                              onClick={() => handleDelete(supplier.id)}
                            >
                              <Trash2 size={16} />
                            </button>}

                          </div>
                        </td>
                      </tr>

                      {/* EXPANDED DETAILS */}
                      {expandedSupplier === supplier.id && (
                        <tr>
                          <td
                            colSpan="6"
                            className={`border-b p-5 ${borderClass}`}
                          >
                            <div className="global-card bg-[var(--app-surface-soft)] p-5 shadow-sm">

                              <h3 className={`mb-5 border-l-4 border-purple-600 pl-3 text-lg font-bold ${textClass}`}>
                                Supplier Full Details
                              </h3>

                              <div className="grid grid-cols-2 gap-5 max-sm:grid-cols-1">

                                <div>
                                  <strong className={`text-sm font-semibold ${mutedClass}`}>
                                    Party Names
                                  </strong>

                                  <p className={`mt-2 break-words text-sm ${textClass}`}>
                                    {supplier.partyNames?.join(", ") || "N/A"}
                                  </p>
                                </div>

                                <div>
                                  <strong className={`text-sm font-semibold ${mutedClass}`}>
                                    Phone Numbers
                                  </strong>

                                  <p className={`mt-2 break-words text-sm ${textClass}`}>
                                    {supplier.phoneNumbers?.join(", ") || "N/A"}
                                  </p>
                                </div>

                                <div>
                                  <strong className={`text-sm font-semibold ${mutedClass}`}>
                                    GST Number
                                  </strong>

                                  <p className={`mt-2 break-words text-sm ${textClass}`}>
                                    {supplier.gstNumber || "N/A"}
                                  </p>
                                </div>

                                <div>
                                  <strong className={`text-sm font-semibold ${mutedClass}`}>
                                    Created At
                                  </strong>

                                  <p className={`mt-2 text-sm ${textClass}`}>
                                    {supplier.createdAt
                                      ? new Date(supplier.createdAt).toLocaleDateString()
                                      : "N/A"}
                                  </p>
                                </div>

                                <div className="min-w-0">
                                  <strong className={`text-sm font-semibold ${mutedClass}`}>
                                    Ship To Address
                                  </strong>

                                  <div
                                    className={`mt-2 break-words text-sm [&_img]:h-auto [&_img]:max-w-full ${textClass}`}
                                    dangerouslySetInnerHTML={{
                                      __html: supplier.shipToAddress || "N/A",
                                    }}
                                  />
                                </div>

                                <div className="min-w-0">
                                  <strong className={`text-sm font-semibold ${mutedClass}`}>
                                    Bill From
                                  </strong>

                                  <div
                                    className={`mt-2 break-words text-sm [&_img]:h-auto [&_img]:max-w-full ${textClass}`}
                                    dangerouslySetInnerHTML={{
                                      __html: supplier.billFrom || "N/A",
                                    }}
                                  />
                                </div>

                              </div>
                            </div>
                          </td>
                        </tr>
                      )}

                    </Fragment>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className={`px-4 py-12 text-center text-sm font-medium ${mutedClass}`}
                    >
                      No Suppliers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </DataTable>
          </div>
        </div>

        {/* SUPPLIER COUNT */}
        <p className={`mt-4 text-sm ${mutedClass}`}>
          Total Suppliers: {filteredSuppliers.length}
        </p>

      </main>
    </div>
  );
}

export default Suppliers;
