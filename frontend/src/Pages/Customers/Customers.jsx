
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
  const navigate = useNavigate();

  const [customers, setCustomers] = useState(() => {
    const savedCustomers = localStorage.getItem("customers");

    if (savedCustomers) {
      return JSON.parse(savedCustomers);
    }

    localStorage.setItem("customers", JSON.stringify(initialCustomers));
    return initialCustomers;
  });

  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) =>
      Object.values(customer).some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [customers, search]);

  const handleDelete = (id) => {
    const updatedCustomers = customers.filter(
      (customer) => customer.id !== id
    );

    setCustomers(updatedCustomers);

    localStorage.setItem(
      "customers",
      JSON.stringify(updatedCustomers)
    );

    showSuccess("Customer deleted successfully!");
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
    link.download = "customers-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="customers-page">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Customers"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* MAIN CONTENT */}
      <main className="customers-main">

        {/* HEADER */}
        <div className="customers-header">

          <div className="customers-heading">

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="customers-mobile-menu"
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="customers-heading-icon">
              <Users size={21} />
            </div>

            <div>
              <h1>All Customers</h1>
              <p>Manage your customer information</p>
            </div>

          </div>

          {/* ACTIONS */}
          <div className="customers-actions">

            <div className="customers-search">

              <Search
                size={18}
                className="customers-search-icon"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, mobile or email..."
              />

            </div>

            <button
              onClick={downloadReport}
              className="customers-action-btn customers-download-btn"
            >
              <Download size={18} />
              Download Reports
            </button>

            {/* ADD CUSTOMER PAGE BUTTON */}
            <button
              onClick={() => navigate("/add-customer")}
              className="customers-action-btn customers-add-btn"
            >
              <Plus size={19} />
              Add Customer
            </button>

          </div>
        </div>

        {/* CUSTOMER TABLE */}
        <div className="customers-table-card">

          <div className="customers-table-header">

            <div>
              <h2>Customer List</h2>
              <p>Total {filteredCustomers.length} customers found</p>
            </div>

            <span className="customers-count-badge">
              All Customers
            </span>

          </div>

          <div className="customers-table-scroll">

            <table className="customers-table">

              <thead>
                <tr>
                  <th>Name of the Party</th>
                  <th>Phone No</th>
                  <th>Source</th>
                  <th>Email</th>
                  <th>Created By</th>
                  <th>Address</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (

                    <tr key={customer.id}>

                      <td className="customer-name">
                        {customer.name}
                      </td>

                      <td>{customer.phone}</td>

                      <td>
                        <span className="customer-source-badge">
                          {customer.source}
                        </span>
                      </td>

                      <td>{customer.email || "-"}</td>

                      <td>{customer.createdBy}</td>

                      <td className="customer-address">
                        {customer.address}
                      </td>

                      <td>

                        <div className="customer-row-actions">

                          <button
                            title="View"
                            className="customer-icon-btn customer-view-btn"
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            title="Edit"
                            onClick={() =>
                              navigate(`/edit-customer/${customer.id}`)
                            }
                            className="customer-icon-btn customer-edit-btn"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            title="Delete"
                            onClick={() => handleDelete(customer.id)}
                            className="customer-icon-btn customer-delete-btn"
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))
                ) : (

                  <tr>
                    <td colSpan="7" className="customers-empty">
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
