
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  Plus,
  Menu,
  X,
  Users,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../components/Navbar/Navbar.jsx";
import { showSuccess } from "../../components/Toast.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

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
  const navigate = useNavigate();
  const { darkMode } = useTheme();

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

  // Filter Customers
  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) =>
      Object.values(customer).some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    );
  }, [customers, search]);

  // Delete Customer
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmDelete) return;

    const updatedCustomers = customers.filter(
      (customer) => String(customer.id) !== String(id)
    );

    setCustomers(updatedCustomers);

    localStorage.setItem(
      "customers",
      JSON.stringify(updatedCustomers)
    );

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

  // Common Classes
  const inputClass = `h-11 w-full border px-4 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 ${
    darkMode
      ? "border-purple-500/30 bg-[#17102A] text-white placeholder:text-purple-300"
      : "border-purple-200 bg-white text-gray-800 placeholder:text-gray-400"
  }`;

  const headingClass = darkMode
    ? "text-white"
    : "text-[#382052]";

  const mutedClass = darkMode
    ? "text-[#c4b5fd]"
    : "text-gray-500";

  const tableTextClass = darkMode
    ? "text-[#ddd6fe]"
    : "text-gray-700";

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${
        darkMode
          ? "bg-[#0B0718] text-white"
          : "bg-[#F8F5FF] text-[#382052]"
      }`}
    >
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

          {/* TITLE */}
          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex items-center justify-center bg-[#6500C9] p-2 text-white lg:hidden"
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-gradient-to-br from-[#9333ea] to-[#d946ef] text-white shadow-lg">
              <Users size={21} />
            </div>

            <div>
              <h1 className={`text-[21px] font-bold sm:text-2xl ${headingClass}`}>
                All Customers
              </h1>

              <p className={`mt-1 text-sm ${mutedClass}`}>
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
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-purple-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, mobile or email..."
                className={`${inputClass} pl-10 sm:w-[260px]`}
              />

            </div>

            {/* DOWNLOAD */}
            <button
              type="button"
              onClick={downloadReport}
              className="flex min-h-11 cursor-pointer items-center justify-center gap-2 bg-gradient-to-r from-[#6500D9] to-[#8500ED] px-4 text-sm font-semibold text-white shadow-md transition hover:brightness-110"
            >
              <Download size={18} />
              Download Reports
            </button>

            {/* ADD CUSTOMER */}
            <button
              type="button"
              onClick={() => navigate("/add-customer")}
              className="flex min-h-11 cursor-pointer items-center justify-center gap-2 bg-gradient-to-r from-[#A000FF] to-[#D000FF] px-4 text-sm font-semibold text-white shadow-md transition hover:brightness-110"
            >
              <Plus size={19} />
              Add Customer
            </button>

          </div>
        </div>

        {/* CUSTOMER COUNT */}
        <div className="mb-5 flex items-center justify-between">
          <p className={`text-sm ${mutedClass}`}>
            Total Customers:{" "}
            <span className="font-bold text-purple-500">
              {customers.length}
            </span>
          </p>

          <p className={`text-sm ${mutedClass}`}>
            Showing {filteredCustomers.length} results
          </p>
        </div>

        {/* CUSTOMER TABLE */}
        <div
          className={`overflow-hidden border shadow-sm transition-colors duration-300 ${
            darkMode
              ? "border-purple-500/20 bg-[#130D22]"
              : "border-purple-100 bg-white"
          }`}
        >

          <div className="w-full overflow-x-auto">

            <table className="w-full min-w-[1000px] border-collapse text-left">

              {/* TABLE HEADER */}
              <thead className="bg-gradient-to-r from-[#6500D9] to-[#8500ED] text-white">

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
                  filteredCustomers.map((customer) => (

                    <tr
                      key={customer.id}
                      className={`border-b transition duration-300 ${
                        darkMode
                          ? "border-purple-500/10 hover:bg-purple-500/10"
                          : "border-purple-100 hover:bg-purple-50"
                      }`}
                    >

                      <td className={`px-5 py-5 text-sm font-semibold ${
                        darkMode ? "text-[#f3e8ff]" : "text-[#382052]"
                      }`}>
                        {customer.name}
                      </td>

                      <td className={`px-5 py-5 text-sm ${tableTextClass}`}>
                        {customer.phone}
                      </td>

                      <td className="px-5 py-5 text-sm">
                        <span
                          className={`inline-block border px-3 py-1 text-xs ${
                            darkMode
                              ? "border-purple-500/20 bg-purple-500/15 text-[#f0abfc]"
                              : "border-purple-200 bg-purple-50 text-purple-700"
                          }`}
                        >
                          {customer.source}
                        </span>
                      </td>

                      <td className={`px-5 py-5 text-sm ${tableTextClass}`}>
                        {customer.email || "-"}
                      </td>

                      <td className={`px-5 py-5 text-sm ${tableTextClass}`}>
                        {customer.createdBy}
                      </td>

                      <td className={`max-w-[220px] px-5 py-5 text-sm ${tableTextClass}`}>
                        {customer.address}
                      </td>

                      {/* ACTION BUTTONS */}
                      <td className="px-5 py-5">

                        <div className="flex items-center gap-2">

                          <button
                            type="button"
                            title="View"
                            onClick={() =>
                              navigate(`/customer/${customer.id}`)
                            }
                            className="flex items-center justify-center bg-purple-500/15 p-2 text-purple-500 transition hover:bg-purple-700 hover:text-white"
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            type="button"
                            title="Edit"
                            onClick={() =>
                              navigate(`/edit-customer/${customer.id}`)
                            }
                            className="flex items-center justify-center bg-blue-500/15 p-2 text-blue-500 transition hover:bg-blue-600 hover:text-white"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            title="Delete"
                            onClick={() => handleDelete(customer.id)}
                            className="flex items-center justify-center bg-red-500/10 p-2 text-red-500 transition hover:bg-red-600 hover:text-white"
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))
                ) : (

                  <tr>
                    <td
                      colSpan="7"
                      className={`px-4 py-12 text-center ${mutedClass}`}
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
