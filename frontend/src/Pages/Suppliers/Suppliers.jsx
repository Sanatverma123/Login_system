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
  const navigate = useNavigate();

  const [expandedSupplier, setExpandedSupplier] = useState(null);

  const [suppliers, setSuppliers] = useState(() => {
    return JSON.parse(localStorage.getItem("suppliers") || "[]");
  });

  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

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
          .toLowerCase()
          .includes(search.toLowerCase()),
      );
    });
  }, [suppliers, search]);

  // DELETE SUPPLIER
  const handleDelete = (id) => {
    const updatedSuppliers = suppliers.filter((supplier) => supplier.id !== id);

    setSuppliers(updatedSuppliers);
    setExpandedSupplier(null);

    localStorage.setItem("suppliers", JSON.stringify(updatedSuppliers));

    showSuccess("Supplier deleted successfully!");
  };

  // DOWNLOAD REPORT
  const downloadReport = () => {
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
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Suppliers-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // TABLE ACTION BUTTON
  const iconButton =
    "flex items-center justify-center border-0 bg-[var(--primary-light)] p-2 text-[var(--primary)] transition-all hover:bg-[var(--primary)] hover:text-white";

  return (
    <div className="page-container flex min-h-screen w-full overflow-x-hidden">
      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Suppliers"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <main
        className="page-content ml-[260px] min-h-screen min-w-0 w-[calc(100%-260px) flex-1 px-7 pb-7 pt-[104px]
          max-[1023px]:ml-0 max-[1023px]:w-full max-[639px]:px-4 max-[639px]:pb-5 max-[639px]:pt-[96px]"
      >
        {/* HEADER */}
        <div className="mb-7 flex flex-col justify-between gap-5 min-[640px]:flex-row min-[640px]:items-center">
          {/* HEADING */}
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="hidden shrink-0 items-center justify-center border-0 bg-[var(--primary)] p-2 text-white max-[1023px]:flex"
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--primary-gradient)] text-white shadow-[var(--shadow-md)]">
              <Package size={21} />
            </div>

            <div className="min-w-0">
              <h1 className="m-0 text-2xl font-bold text-[var(--text-primary)] max-[639px]:text-[21px]">
                All Suppliers
              </h1>

              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Manage your supplier information
              </p>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex min-w-0 flex-col gap-3 min-[640px]:flex-row min-[640px]:items-center">
            {/* SEARCH */}
            <div className="relative min-w-0 flex-1">
              <Search
                size={18}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search suppliers..."
                className="global-input h-11 w-full pl-10 pr-4 text-sm min-[640px]:w-[260px]"
              />
            </div>

            {/* DOWNLOAD */}
            <button
              type="button"
              onClick={downloadReport}
              className="inline-flex min-h-11 items-center justify-center gap-2 border-0 bg-[var(--header-gradient)] px-4 text-sm font-semibold text-white shadow-[var(--shadow-md)] transition-all hover:brightness-110 max-[639px]:w-full"
            >
              <Download size={18} />
              Download Reports
            </button>

            {/* ADD SUPPLIER */}
            <button
              type="button"
              onClick={() => navigate("/add-supplier")}
              className="inline-flex min-h-11 items-center justify-center gap-2 border-0 bg-[var(--primary-gradient)] px-4 text-sm font-semibold text-white shadow-[var(--shadow-md)] transition-all hover:brightness-110 max-[639px]:w-full"
            >
              <Plus size={19} />
              Add Supplier
            </button>
          </div>
        </div>

        {/* SUPPLIER TABLE CARD */}
        <div className="w-full overflow-hidden border border-[var(--border-color)] bg-[var(--card-bg)] shadow-[var(--shadow-lg)]">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left">
              {/* TABLE HEADER */}
              <thead className="bg-[var(--header-gradient)] text-white">
                <tr>
                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Supplier Name
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Phone
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    GST Number
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Ship To Address
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Bill From
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              {/* TABLE BODY */}
              <tbody>
                {filteredSuppliers.length > 0 ? (
                  filteredSuppliers.map((supplier) => (
                    <Fragment key={supplier.id}>
                      {/* SUPPLIER ROW */}
                      <tr className="transition-colors hover:bg-[var(--bg-hover)]">
                        <td className="border-b border-[var(--border-color)] px-5 py-5 text-sm text-[var(--text-primary)]">
                          {supplier.partyNames?.join(", ") || "-"}
                        </td>

                        <td className="border-b border-[var(--border-color)] px-5 py-5 text-sm text-[var(--text-primary)]">
                          {supplier.phoneNumbers?.join(", ") || "-"}
                        </td>

                        <td className="border-b border-[var(--border-color)] px-5 py-5 text-sm text-[var(--text-primary)]">
                          {supplier.gstNumber || "-"}
                        </td>

                        <td className="border-b border-[var(--border-color)] px-5 py-5 text-sm text-[var(--text-secondary)]">
                          <div
                            className="max-w-[220px] overflow-wrap-anywhere [&_img]:h-auto [&_img]:max-w-full"
                            dangerouslySetInnerHTML={{
                              __html: supplier.shipToAddress || "-",
                            }}
                          />
                        </td>

                        <td className="border-b border-[var(--border-color)] px-5 py-5 text-sm text-[var(--text-secondary)]">
                          <div
                            className="max-w-[220px] overflow-wrap-anywhere [&_img]:h-auto [&_img]:max-w-full"
                            dangerouslySetInnerHTML={{
                              __html: supplier.billFrom || "-",
                            }}
                          />
                        </td>

                        {/* ACTION BUTTONS */}
                        <td className="border-b border-[var(--border-color)] px-5 py-5">
                          <div className="flex items-center gap-2">
                            {/* VIEW */}
                            <button
                              type="button"
                              title={
                                expandedSupplier === supplier.id
                                  ? "Hide Details"
                                  : "View Details"
                              }
                              className={iconButton}
                              onClick={() =>
                                setExpandedSupplier(
                                  expandedSupplier === supplier.id
                                    ? null
                                    : supplier.id,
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
                              className={iconButton}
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
                              className="flex items-center justify-center border-0 bg-[var(--danger-bg)] p-2 text-[var(--danger)] transition-all hover:bg-[var(--danger)] hover:text-white"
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
                            className="border-b border-[var(--border-color)] p-5"
                          >
                            <div className="border border-[var(--border-color)] bg-[var(--bg-secondary)] p-5 shadow-[var(--shadow-sm)]">
                              <h3 className="mb-5 border-l-4 border-[var(--primary)] pl-3 text-lg font-bold text-[var(--text-primary)]">
                                Supplier Full Details
                              </h3>

                              <div className="grid grid-cols-2 gap-5 max-[640px]:grid-cols-1">
                                <div>
                                  <strong className="text-sm font-semibold text-[var(--text-secondary)]">
                                    Party Names
                                  </strong>

                                  <p className="mt-2 break-words text-sm text-[var(--text-primary)]">
                                    {supplier.partyNames?.join(", ") || "N/A"}
                                  </p>
                                </div>

                                <div>
                                  <strong className="text-sm font-semibold text-[var(--text-secondary)]">
                                    Phone Numbers
                                  </strong>

                                  <p className="mt-2 break-words text-sm text-[var(--text-primary)]">
                                    {supplier.phoneNumbers?.join(", ") || "N/A"}
                                  </p>
                                </div>

                                <div>
                                  <strong className="text-sm font-semibold text-[var(--text-secondary)]">
                                    GST Number
                                  </strong>

                                  <p className="mt-2 break-words text-sm text-[var(--text-primary)]">
                                    {supplier.gstNumber || "N/A"}
                                  </p>
                                </div>

                                <div>
                                  <strong className="text-sm font-semibold text-[var(--text-secondary)]">
                                    Created At
                                  </strong>

                                  <p className="mt-2 text-sm text-[var(--text-primary)]">
                                    {supplier.createdAt
                                      ? new Date(
                                          supplier.createdAt,
                                        ).toLocaleDateString()
                                      : "N/A"}
                                  </p>
                                </div>

                                <div className="min-w-0">
                                  <strong className="text-sm font-semibold text-[var(--text-secondary)]">
                                    Ship To Address
                                  </strong>

                                  <div
                                    className="mt-2 break-words text-sm text-[var(--text-primary)] [&_img]:h-auto [&_img]:max-w-full"
                                    dangerouslySetInnerHTML={{
                                      __html: supplier.shipToAddress || "N/A",
                                    }}
                                  />
                                </div>

                                <div className="min-w-0">
                                  <strong className="text-sm font-semibold text-[var(--text-secondary)]">
                                    Bill From
                                  </strong>

                                  <div
                                    className="mt-2 break-words text-sm text-[var(--text-primary)] [&_img]:h-auto [&_img]:max-w-full"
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
                      className="px-4 py-12 text-center text-sm font-medium text-[var(--text-muted)]"
                    >
                      No Suppliers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Suppliers;
