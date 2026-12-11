
import { useMemo, useState } from "react";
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
  ChevronDown,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar.jsx";
import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import { showSuccess } from "../../components/Toast.jsx";
import "./Suppliers.css";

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
        String(value || "").toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [suppliers, search]);

  // DELETE SUPPLIER
  const handleDelete = (id) => {
    const updatedSuppliers = suppliers.filter(
      (supplier) => supplier.id !== id
    );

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
          .join(",")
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

  return (
    <div className="suppliers-page">
      <Sidebar
        activeMenu="Suppliers"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <Navbar />

      <main className="suppliers-main page-content">
        {/* HEADER */}
        <div className="suppliers-header">
          <div className="suppliers-heading">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="suppliers-mobile-menu"
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="suppliers-heading-icon">
              <Package size={21} />
            </div>

            <div>
              <h1>All Suppliers</h1>
              <p>Manage your supplier information</p>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="suppliers-actions">
            <div className="suppliers-search">
              <Search size={18} />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search suppliers..."
              />
            </div>

            <button
              onClick={downloadReport}
              className="suppliers-action-btn suppliers-download-btn"
            >
              <Download size={18} />
              Download Reports
            </button>

            <button
              onClick={() => navigate("/add-supplier")}
              className="suppliers-action-btn suppliers-add-btn"
            >
              <Plus size={19} />
              Add Supplier
            </button>
          </div>
        </div>

        {/* SUPPLIER TABLE */}
        <div className="suppliers-table-card">
          <div className="suppliers-table-scroll">
            <table className="suppliers-table">
              <thead>
                <tr>
                  <th>Supplier Name</th>
                  <th>Phone</th>
                  <th>GST Number</th>
                  <th>Ship To Address</th>
                  <th>Bill From</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredSuppliers.length > 0 ? (
                  filteredSuppliers.map((supplier) => (
                    <>
                      <tr key={supplier.id}>
                        <td>
                          {supplier.partyNames?.join(", ") || "-"}
                        </td>

                        <td>
                          {supplier.phoneNumbers?.join(", ") || "-"}
                        </td>

                        <td>{supplier.gstNumber || "-"}</td>

                        <td>
                          <div
                            className="supplier-table-address"
                            dangerouslySetInnerHTML={{
                              __html: supplier.shipToAddress || "-",
                            }}
                          />
                        </td>

                        <td>
                          <div
                            className="supplier-table-address"
                            dangerouslySetInnerHTML={{
                              __html: supplier.billFrom || "-",
                            }}
                          />
                        </td>

                        <td>
                          <div className="suppliers-row-actions">
                            <button
                              type="button"
                              title={
                                expandedSupplier === supplier.id
                                  ? "Hide Details"
                                  : "View Details"
                              }
                              className="suppliers-icon-btn suppliers-view-btn"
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

                            <button
                              type="button"
                              title="Edit"
                              className="suppliers-icon-btn suppliers-edit-btn"
                              onClick={() =>
                                navigate(`/edit-supplier/${supplier.id}`)
                              }
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              type="button"
                              title="Delete"
                              className="suppliers-icon-btn suppliers-delete-btn"
                              onClick={() => handleDelete(supplier.id)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>

                      {/* EXPANDED DETAILS */}
                      {expandedSupplier === supplier.id && (
                        <tr key={`${supplier.id}-details`}>
                          <td colSpan="6">
                            <div className="supplier-expanded-details">
                              <h3>Supplier Full Details</h3>

                              <div className="supplier-details-grid">
                                <div>
                                  <strong>Party Names</strong>
                                  <p>
                                    {supplier.partyNames?.join(", ") || "N/A"}
                                  </p>
                                </div>

                                <div>
                                  <strong>Phone Numbers</strong>
                                  <p>
                                    {supplier.phoneNumbers?.join(", ") || "N/A"}
                                  </p>
                                </div>

                                <div>
                                  <strong>GST Number</strong>
                                  <p>{supplier.gstNumber || "N/A"}</p>
                                </div>

                                <div>
                                  <strong>Created At</strong>
                                  <p>
                                    {supplier.createdAt
                                      ? new Date(
                                          supplier.createdAt
                                        ).toLocaleDateString()
                                      : "N/A"}
                                  </p>
                                </div>

                                <div className="supplier-detail-address">
                                  <strong>Ship To Address</strong>
                                  <div
                                    dangerouslySetInnerHTML={{
                                      __html:
                                        supplier.shipToAddress || "N/A",
                                    }}
                                  />
                                </div>

                                <div className="supplier-detail-address">
                                  <strong>Bill From</strong>
                                  <div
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
                    </>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="suppliers-empty">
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
