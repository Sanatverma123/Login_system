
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
import { useTheme } from "../context/ThemeContext.jsx";

function Suppliers() {
  const navigate = useNavigate();
  const { darkMode } = useTheme();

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
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this supplier?")) {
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

  // THEME CLASSES
  const cardClass = darkMode
    ? "border-gray-700 bg-[#191927]"
    : "border-gray-200 bg-white";

  const textClass = darkMode
    ? "text-gray-100"
    : "text-gray-800";

  const mutedClass = darkMode
    ? "text-gray-400"
    : "text-gray-500";

  const rowClass = darkMode
    ? "hover:bg-[#252538]"
    : "hover:bg-purple-50";

  const borderClass = darkMode
    ? "border-gray-700"
    : "border-gray-200";

  const inputClass = darkMode
    ? "border-gray-700 bg-[#252538] text-white placeholder:text-gray-500 focus:border-purple-500"
    : "border-gray-300 bg-white text-gray-800 placeholder:text-gray-400 focus:border-purple-600";

  const iconButton =
    "flex items-center justify-center border-0 bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-800 p-2 text-white transition-all duration-300 hover:brightness-125 active:scale-95";

  const primaryButton =
    "inline-flex min-h-11 items-center justify-center gap-2 border-0 bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-800 px-4 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:brightness-125 active:scale-95";

  return (
    <div className={`flex min-h-screen w-full overflow-x-hidden ${darkMode ? "bg-[#11111d]" : "bg-gray-50"}`}>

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

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="hidden shrink-0 items-center justify-center border-0 bg-gradient-to-r from-indigo-700 to-purple-800 p-2 text-white max-lg:flex"
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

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
                placeholder="Search suppliers..."
                className={`h-11 w-full border px-4 pl-10 text-sm outline-none transition-colors focus:ring-1 focus:ring-purple-500 sm:w-[230px] ${inputClass}`}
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
        <div className={`w-full overflow-hidden border shadow-lg ${cardClass}`}>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left">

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
                      <tr className={`transition-colors ${rowClass}`}>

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
                               className={`flex items-center justify-center p-2 text-purple-500 transition hover:bg-purple-700 hover:text-white ${
                                darkMode ? "bg-gray-800" : "bg-purple-50"
                              }`}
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
                              className="flex items-center justify-center bg-blue-500/10 p-2 text-blue-500 transition hover:bg-blue-600 hover:text-white"
                              onClick={() =>
                                navigate(`/edit-supplier/${supplier.id}`)
                              }
                            >
                              <Pencil size={16} />
                            </button>

                            {/* DELETE */}
                            <button
                              type="button"
                              title="Delete"
                               className="flex items-center justify-center bg-red-500/10 p-2 text-red-500 transition hover:bg-red-600 hover:text-white"
                              onClick={() => handleDelete(supplier.id)}
                            >
                              <Trash2 size={16} />
                            </button>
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
                            <div className={`border p-5 shadow-sm ${darkMode ? "border-gray-700 bg-[#202033]" : "border-gray-200 bg-gray-50"}`}>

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
            </table>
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
