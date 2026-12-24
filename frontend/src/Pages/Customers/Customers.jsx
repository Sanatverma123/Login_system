import { confirmDelete } from "../../components/ConfirmDeleteModal/ConfirmDeleteModal.jsx";
import { getCurrentUser, ROLE } from "../../utils/permissions.js";

import { Fragment, useMemo, useState } from "react";
import {
  Search,
  Download,
  Plus,
  Users,
  Eye,
  EyeOff,
  Pencil,
  Trash2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../components/Navbar/Navbar.jsx";
import { showSuccess } from "../../components/Toast.jsx";

const initialCustomers = [
  {
    id: 1,
    name: "Bhagwat And Associates, Nitin B...",
    phone: "9009991150",
    source: "Interested",
    email: "bhagwat@example.com",
    createdBy: "Jyoti Rajput",
    address: "55 Sukh Niwas, Mumbai",
  },
  {
    id: 2,
    name: "CANDOR WATER TECH, Amar Si...",
    phone: "7304329924",
    source: "IndiaMart",
    email: "candor@example.com",
    createdBy: "Ayesha Malik",
    address: "Gala 17-18, Near Low Price Market",
  },
  {
    id: 3,
    name: "Ignatius Meyers",
    phone: "+1 (178) 542-1049",
    source: "Just Dial",
    email: "ignatius@example.com",
    createdBy: "Admin",
    address: "Sit, Ontario, Canada",
  },
  {
    id: 4,
    name: "Industrial Water Solutions, Ashw...",
    phone: "8607016665, 8076556020",
    source: "New lead",
    email: "industrial@example.com",
    createdBy: "Jyoti Rajput",
    address: "Plot no 15, Industrial Area",
  },
  {
    id: 5,
    name: "Lakshi Enterprises, M Ganesan",
    phone: "09865396677",
    source: "New lead",
    email: "lakshi@example.com",
    createdBy: "Admin",
    address: "Behind Manj Market",
  },
  {
    id: 6,
    name: "Madhav Enterprise, Raju",
    phone: "9727486886",
    source: "New lead",
    email: "madhav@example.com",
    createdBy: "Ayesha Malik",
    address: "Gujarat, India",
  },
  {
    id: 7,
    name: "Mizen Water Solution, Nisha",
    phone: "8896227087",
    source: "Regular Client",
    email: "mizen@example.com",
    createdBy: "Ayushi",
    address: "Flat No. 24, Mumbai",
  },
];

function Customers() {
  const isSuperAdmin = getCurrentUser()?.role === ROLE.SUPER_ADMIN;
  const navigate = useNavigate();

  const [customers, setCustomers] = useState(() => {
    try {
      const savedCustomers = localStorage.getItem("customers");

      if (savedCustomers) {
        return JSON.parse(savedCustomers);
      }

      localStorage.setItem(
        "customers",
        JSON.stringify(initialCustomers)
      );

      return initialCustomers;
    } catch (error) {
      console.error("Customer loading error:", error);
      return initialCustomers;
    }
  });

  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedCustomerId, setExpandedCustomerId] = useState(null);

  // Search Customers
  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) =>
      Object.values(customer).some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    );
  }, [customers, search]);

  // Toggle Customer Details
  const handleView = (id) => {
    setExpandedCustomerId((previousId) =>
      String(previousId) === String(id) ? null : id
    );
  };

  // Delete Customer
  const handleDelete = async (id) => {
    const confirmed = await confirmDelete(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmed) return;

    const updatedCustomers = customers.filter(
      (customer) => String(customer.id) !== String(id)
    );

    setCustomers(updatedCustomers);

    localStorage.setItem(
      "customers",
      JSON.stringify(updatedCustomers)
    );

    if (String(expandedCustomerId) === String(id)) {
      setExpandedCustomerId(null);
    }

    showSuccess("Customer deleted successfully!");
  };

  // Download CSV Report
  const downloadReport = () => {
    const headers = [
      "Name",
      "Phone",
      "Source",
      "Email",
      "Created By",
      "Address",
    ];

    const rows = filteredCustomers.map((customer) => [
      customer.name,
      customer.phone,
      customer.source,
      customer.email,
      customer.createdBy,
      customer.address,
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
    link.download = "customers-report.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen w-full bg-[var(--app-bg)] text-[var(--app-heading)] transition-colors duration-300">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Customers"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* NAVBAR */}
      <Navbar onMenuClick={() => setMobileOpen(true)} />

      {/* MAIN CONTENT */}
      <main className="min-h-screen w-full min-w-0 box-border px-4 pb-7 pt-[104px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-7">

        {/* HEADER */}
        <div className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--global-radius)] bg-[var(--secondary)] text-white shadow-[var(--global-shadow)]">
              <Users size={21} />
            </div>

            <div>
              <h1 className="text-[21px] font-bold text-[var(--app-heading)] sm:text-2xl">
                All Customers
              </h1>

              <p className="mt-1 text-sm text-[var(--app-muted)]">
                Manage your customer information
              </p>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

            {/* SEARCH */}
            <div className="relative min-w-0 flex-1">
              <Search
                size={18}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--primary)]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setExpandedCustomerId(null);
                }}
                placeholder="     Search by name, mobile or email..."
                className="global-input pl-10 sm:w-[260px]"
              />
            </div>

            {/* DOWNLOAD */}
            <button
              type="button"
              onClick={downloadReport}
              className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[var(--global-radius)] bg-[var(--primary)] px-4 text-sm font-semibold text-white shadow-[var(--global-shadow)] transition hover:bg-[var(--primary-hover)]"
            >
              <Download size={18} />
              Download Reports
            </button>

            {/* ADD CUSTOMER */}
            <button
              type="button"
              onClick={() => navigate("/add-customer")}
              className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[var(--global-radius)] bg-[var(--primary-hover)] px-4 text-sm font-semibold text-white shadow-[var(--global-shadow)] transition hover:brightness-110"
            >
              <Plus size={19} />
              Add Customer
            </button>
          </div>
        </div>

        {/* CUSTOMER COUNT */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-[var(--app-muted)]">
            Total Customers:{" "}
            <span className="font-bold text-[var(--primary)]">
              {customers.length}
            </span>
          </p>

          <p className="text-sm text-[var(--app-muted)]">
            Showing {filteredCustomers.length} results
          </p>
        </div>

        {/* CUSTOMER TABLE */}
        <div className="global-card overflow-hidden shadow-[var(--global-shadow)]">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1000px] border-collapse text-left">

              {/* TABLE HEADER */}
              <thead className="bg-[var(--primary)] text-white">
                <tr>
                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Name of the Party
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Phone No
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Source
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Email
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Created By
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Address
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              {/* TABLE BODY */}
              <tbody>
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => {
                    const isExpanded =
                      String(expandedCustomerId) === String(customer.id);

                    return (
                      <Fragment key={customer.id}>

                        {/* CUSTOMER MAIN ROW */}
                        <tr className="border-b border-[var(--app-border)] transition duration-300 hover:bg-[var(--app-surface-soft)]">

                          <td className="px-5 py-5 text-sm font-semibold text-[var(--app-heading)]">
                            {customer.name || "-"}
                          </td>

                          <td className="px-5 py-5 text-sm text-[var(--app-muted)]">
                            {customer.phone || "-"}
                          </td>

                          <td className="px-5 py-5 text-sm">
                            <span className="inline-block rounded-[var(--global-radius)] border border-[var(--app-border)] bg-[var(--app-surface-soft)] px-3 py-1 text-xs font-medium text-[var(--primary)]">
                              {customer.source || "-"}
                            </span>
                          </td>

                          <td className="px-5 py-5 text-sm text-[var(--app-muted)]">
                            {customer.email || "-"}
                          </td>

                          <td className="px-5 py-5 text-sm text-[var(--app-muted)]">
                            {customer.createdBy || "-"}
                          </td>

                          <td className="max-w-[220px] px-5 py-5 text-sm text-[var(--app-muted)]">
                            {customer.address || "-"}
                          </td>

                          {/* ACTION BUTTONS */}
                          <td className="px-5 py-5">
                            <div className="flex items-center gap-2">

                              {/* VIEW BUTTON */}
                              <button
                                type="button"
                                title={
                                  isExpanded
                                    ? "Hide Details"
                                    : "View Details"
                                }
                                aria-label={
                                  isExpanded
                                    ? "Hide customer details"
                                    : "View customer details"
                                }
                                aria-expanded={isExpanded}
                                onClick={() => handleView(customer.id)}
                                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-[var(--app-border)] bg-[var(--app-surface)] text-[var(--primary)] transition-all duration-200 hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-white"
                              >
                                {isExpanded ? (
                                  <EyeOff size={17} />
                                ) : (
                                  <Eye size={17} />
                                )}
                              </button>

                              {/* EDIT BUTTON */}
                              <button
                                type="button"
                                title="Edit Customer"
                                aria-label="Edit customer"
                                onClick={() =>
                                  navigate(`/edit-customer/${customer.id}`)
                                }
                                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-blue-500/30 bg-[var(--app-surface)] text-blue-500 transition-all duration-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                              >
                                <Pencil size={16} />
                              </button>

                              {/* DELETE BUTTON */}
                              {isSuperAdmin && <button
                                type="button"
                                title="Delete Customer"
                                aria-label="Delete customer"
                                onClick={() => handleDelete(customer.id)}
                                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-red-500/30 bg-[var(--app-surface)] text-red-500 transition-all duration-200 hover:border-red-600 hover:bg-red-600 hover:text-white"
                              >
                                <Trash2 size={16} />
                              </button>}

                            </div>
                          </td>
                        </tr>

                        {/* EXPANDED CUSTOMER DETAILS */}
                        {isExpanded && (
                          <tr className="border-b border-[var(--app-border)] bg-[var(--app-surface-soft)]">
                            <td colSpan={7} className="px-5 py-6">

                              <div className="overflow-hidden rounded-[var(--global-radius)] border border-[var(--app-border)] bg-[var(--app-surface)]">

                                {/* DETAILS HEADER */}
                                <div className="flex flex-col justify-between gap-2 border-b border-[var(--app-border)] bg-[var(--app-surface-soft)] px-5 py-4 sm:flex-row sm:items-center">
                                  <div>
                                    <h3 className="text-base font-bold text-[var(--app-heading)]">
                                      Customer Details
                                    </h3>

                                    <p className="mt-1 text-xs text-[var(--app-muted)]">
                                      Complete information of this customer
                                    </p>
                                  </div>

                                  <span className="w-fit border border-[var(--app-border)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                                    Customer ID: {customer.id}
                                  </span>
                                </div>

                                {/* DETAILS CONTENT */}
                                <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3">

                                  <div>
                                    <p className="mb-1 text-xs font-medium text-[var(--app-muted)]">
                                      Name of the Party
                                    </p>
                                    <p className="break-words text-sm font-semibold text-[var(--app-heading)]">
                                      {customer.name || "-"}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="mb-1 text-xs font-medium text-[var(--app-muted)]">
                                      Phone Number
                                    </p>
                                    <p className="break-words text-sm font-semibold text-[var(--app-heading)]">
                                      {customer.phone || "-"}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="mb-1 text-xs font-medium text-[var(--app-muted)]">
                                      Email Address
                                    </p>
                                    <p className="break-words text-sm font-semibold text-[var(--app-heading)]">
                                      {customer.email || "-"}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="mb-1 text-xs font-medium text-[var(--app-muted)]">
                                      Customer Source
                                    </p>
                                    <p className="break-words text-sm font-semibold text-[var(--app-heading)]">
                                      {customer.source || "-"}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="mb-1 text-xs font-medium text-[var(--app-muted)]">
                                      Created By
                                    </p>
                                    <p className="break-words text-sm font-semibold text-[var(--app-heading)]">
                                      {customer.createdBy || "-"}
                                    </p>
                                  </div>

                                  <div>
                                    <p className="mb-1 text-xs font-medium text-[var(--app-muted)]">
                                      Customer ID
                                    </p>
                                    <p className="break-words text-sm font-semibold text-[var(--app-heading)]">
                                      {customer.id}
                                    </p>
                                  </div>

                                  {/* FULL ADDRESS */}
                                  <div className="sm:col-span-2 lg:col-span-3">
                                    <p className="mb-1 text-xs font-medium text-[var(--app-muted)]">
                                      Complete Address
                                    </p>
                                    <p className="break-words text-sm font-semibold leading-6 text-[var(--app-heading)]">
                                      {customer.address || "-"}
                                    </p>
                                  </div>

                                </div>
                              </div>
                            </td>
                          </tr>
                        )}

                      </Fragment>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-12 text-center text-[var(--app-muted)]"
                    >
                      No customers found.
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

export default Customers;
