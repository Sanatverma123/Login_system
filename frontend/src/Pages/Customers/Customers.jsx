
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  Plus,
  ChevronLeft,
  Menu,
  X,
  Users,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import Sidebar from "../../components/Sidebar/Sidebar.jsx";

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
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [newCustomer, setNewCustomer] = useState({
    name: "",
    phone: "",
    source: "",
    email: "",
    address: "",
  });

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) =>
      Object.values(customer).some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [customers, search]);

  const handleAddCustomer = (e) => {
    e.preventDefault();

    const customer = {
      ...newCustomer,
      id: Date.now(),
      createdBy: "Sanat Verma",
    };

    setCustomers((prev) => [customer, ...prev]);

    setNewCustomer({
      name: "",
      phone: "",
      source: "",
      email: "",
      address: "",
    });

    setShowModal(false);
  };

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

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "customers-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#0B0718] text-white">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Customers"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* MAIN CONTENT */}
      <main className="min-h-screen lg:ml-[250px] p-4 sm:p-6 lg:p-7">

        {/* TOP HEADER */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 mb-7">

          <div className="flex items-center gap-3">

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 bg-purple-700 rounded-lg"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-fuchsia-600  flex items-center justify-center shadow-lg shadow-purple-900/40">
              <Users size={21} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-white">
                All Customers
              </h1>

              <p className="text-sm text-purple-300">
                Manage your customer information
              </p>
            </div>

          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-3">

            {/* SEARCH */}
            <div className="relative flex-1">

              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, mobile or email..."
                className="w-full sm:w-[260px] h-11 pl-10 pr-4 bg-[#17102A] border border-purple-500/40  text-white placeholder:text-purple-400 outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-purple-500/20 transition"
              />

            </div>

            {/* DOWNLOAD */}
            <button
              onClick={downloadReport}
              className="h-11 px-4 flex items-center justify-center gap-2 bg-gradient-to-r from-[#6500D9] to-[#8500ED] hover:from-[#7900F5] hover:to-[#A000FF] text-white font-semibold shadow-lg shadow-purple-900/30 transition"
            >
              <Download size={18} />
              Download Reports
            </button>

            {/* ADD CUSTOMER */}
            <button
              onClick={() => setShowModal(true)}
              className="h-11 px-4 flex items-center justify-center gap-2 bg-gradient-to-r from-[#A000FF] to-[#D000FF] hover:from-[#8700E8] hover:to-[#B000ED] text-white font-semibold shadow-lg shadow-purple-900/30 transition"
            >
              <Plus size={19} />
              Add Customer
            </button>

          </div>

        </div>

        {/* CUSTOMER TABLE */}
        <div className="bg-[#130D22] border border-purple-500/20 overflow-hidden shadow-2xl shadow-black/20">

          {/* TABLE HEADER */}
          <div className="flex items-center justify-between p-4 border-b border-purple-500/20">

            <div>
              <h2 className="font-bold text-lg text-white">
                Customer List
              </h2>

              <p className="text-sm text-purple-300 mt-1">
                Total {filteredCustomers.length} customers found
              </p>
            </div>

            <span className="text-xs bg-purple-500/15 text-purple-300 px-3 py-2 rounded-none">
              All Customers
            </span>

          </div>

          {/* RESPONSIVE TABLE */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-[1000px] text-left">

              <thead>
                <tr className="bg-gradient-to-r from-[#6500D9] to-[#8500ED] text-white">

                  <th className="px-5 py-4 text-sm font-semibold">
                    Name of the Party
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold">
                    Phone No
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold">
                    Source
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold">
                    Email
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold">
                    Created By
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold">
                    Address
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold">
                    Action
                  </th>

                </tr>
              </thead>

              <tbody>

                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <tr
                      key={customer.id}
                      className="border-b border-purple-500/10 hover:bg-purple-500/10 transition"
                    >

                      <td className="px-5 py-5 text-sm font-semibold text-purple-100">
                        {customer.name}
                      </td>

                      <td className="px-5 py-5 text-sm text-purple-200">
                        {customer.phone}
                      </td>

                      <td className="px-5 py-5">
                        <span className="px-3 py-1 text-xs bg-purple-500/15 text-fuchsia-300 border border-purple-500/20">
                          {customer.source}
                        </span>
                      </td>

                      <td className="px-5 py-5 text-sm text-purple-200">
                        {customer.email || "-"}
                      </td>

                      <td className="px-5 py-5 text-sm text-purple-200">
                        {customer.createdBy}
                      </td>

                      <td className="px-5 py-5 text-sm text-purple-200 max-w-[220px]">
                        {customer.address}
                      </td>

                      <td className="px-5 py-5">
                        <div className="flex items-center gap-2">

                          <button
                            title="View"
                            className="p-2 bg-purple-500/15 text-purple-300 hover:bg-purple-600 hover:text-white transition"
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            title="Edit"
                            className="p-2 bg-blue-500/15 text-blue-300 hover:bg-blue-600 hover:text-white transition"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            title="Delete"
                            onClick={() =>
                              setCustomers((prev) =>
                                prev.filter((item) => item.id !== customer.id)
                              )
                            }
                            className="p-2 bg-red-500/15 text-red-300 hover:bg-red-600 hover:text-white transition"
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
                      className="text-center py-12 text-purple-300"
                    >
                      No customers found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

        </div>

        {/* ADD CUSTOMER MODAL */}
        {showModal && (
          <div className="fixed inset-0 z-[100] bg-black/70 flex items-center justify-center p-4">

            <div className="w-full max-w-lg bg-[#160D29] border border-purple-500/30 rounded-2xl shadow-2xl">

              <div className="flex justify-between items-center p-5 border-b border-purple-500/20">

                <div>
                  <h2 className="text-xl font-bold text-white">
                    Add New Customer
                  </h2>

                  <p className="text-sm text-purple-300 mt-1">
                    Enter customer details below
                  </p>
                </div>

                <button
                  onClick={() => setShowModal(false)}
                  className="text-purple-300 hover:text-white"
                >
                  <X size={22} />
                </button>

              </div>

              <form onSubmit={handleAddCustomer} className="p-5 space-y-4">

                {[
                  { name: "name", label: "Customer Name", placeholder: "Enter customer name" },
                  { name: "phone", label: "Phone Number", placeholder: "Enter phone number" },
                  { name: "source", label: "Source", placeholder: "e.g. IndiaMart, New lead" },
                  { name: "email", label: "Email Address", placeholder: "Enter email address" },
                  { name: "address", label: "Address", placeholder: "Enter customer address" },
                ].map((field) => (
                  <div key={field.name}>

                    <label className="block text-sm font-medium text-purple-200 mb-2">
                      {field.label}
                    </label>

                    <input
                      type="text"
                      required={field.name === "name" || field.name === "phone"}
                      value={newCustomer[field.name]}
                      onChange={(e) =>
                        setNewCustomer((prev) => ({
                          ...prev,
                          [field.name]: e.target.value,
                        }))
                      }
                      placeholder={field.placeholder}
                      className="w-full h-11 px-4 bg-[#0D071A] border border-purple-500/30 rounded-lg text-white placeholder:text-purple-500 outline-none focus:border-fuchsia-500 transition"
                    />

                  </div>
                ))}

                <div className="flex gap-3 pt-3">

                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 h-11 border border-purple-500/40 text-purple-200 rounded-lg hover:bg-purple-500/10 transition"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex-1 h-11 bg-gradient-to-r from-[#7500E5] to-[#C000FF] text-white font-semibold rounded-lg hover:opacity-90 transition"
                  >
                    Save Customer
                  </button>

                </div>

              </form>

            </div>

          </div>
        )}

      </main>

    </div>
  );
}

export default Customers;
