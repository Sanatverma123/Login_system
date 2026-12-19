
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
  Menu,
  X,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar.jsx";
import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import { showSuccess } from "../../components/Toast.jsx";

function Employees() {
  const navigate = useNavigate();

  const [expandedEmployee, setExpandedEmployee] = useState(null);
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [employees, setEmployees] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("employees") || "[]");
    } catch {
      return [];
    }
  });

  // SEARCH
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const searchableData = [
        employee.name,
        employee.email,
        employee.mobile,
        employee.mobileNumber,
        employee.phone,
        employee.address,
      ];

      return searchableData.some((value) =>
        String(value || "")
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    });
  }, [employees, search]);

  // DELETE EMPLOYEE
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmed) return;

    const updatedEmployees = employees.filter(
      (employee) => String(employee.id) !== String(id)
    );

    setEmployees(updatedEmployees);
    setExpandedEmployee(null);

    localStorage.setItem(
      "employees",
      JSON.stringify(updatedEmployees)
    );

    showSuccess("Employee deleted successfully!");
  };

  // SHOW / HIDE PASSWORD
  const togglePassword = (id) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // DOWNLOAD CSV
  const downloadReport = () => {
    const headers = [
      "Name",
      "Email",
      "Mobile Number",
      "Address",
      "Password",
    ];

    const rows = filteredEmployees.map((employee) => [
      employee.name,
      employee.email,
      employee.mobile || employee.mobileNumber || employee.phone,
      employee.address,
      employee.password,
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
    link.download = "Employees-report.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // GLOBAL STYLES
  const primaryButton = `
    flex min-h-11 items-center justify-center gap-2
    rounded-[var(--global-radius)]
    bg-[var(--primary)]
    px-5
    text-sm font-semibold text-white
    shadow-[var(--global-shadow)]
    transition duration-300
    hover:bg-[var(--primary-hover)]
  `;

  const actionButton = `
    flex items-center justify-center
    rounded-[var(--global-radius)]
    bg-[var(--app-surface-soft)]
    p-2
    transition duration-300
  `;

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[var(--app-bg)] text-[var(--app-heading)] transition-colors duration-300">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Employees"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* NAVBAR */}
      <Navbar onMenuClick={() => setMobileOpen(true)} />

      {/* MAIN CONTENT */}
      <main className="ml-0 min-h-screen w-full min-w-0 flex-1 box-border px-4 pb-10 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">

        {/* HEADER */}
        <div className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-center">

          {/* PAGE TITLE */}
          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex items-center justify-center rounded-[var(--global-radius)] bg-[var(--primary)] p-2 text-white transition hover:bg-[var(--primary-hover)] lg:hidden"
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--global-radius)] bg-[var(--primary)] text-white shadow-[var(--global-shadow)]">
              <Users size={22} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-[var(--app-heading)]">
                All Employees
              </h1>

              <p className="mt-1 text-sm text-[var(--app-muted)]">
                Manage your employees and their information
              </p>
            </div>

          </div>

          {/* ACTIONS */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

            {/* SEARCH */}
            <div className="relative min-w-0 flex-1">

              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--app-muted)]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="       Search employees..."
                className="global-input h-11 pl-11 sm:w-[230px]"
              />

            </div>

            {/* DOWNLOAD */}
            <button
              type="button"
              onClick={downloadReport}
              className={primaryButton}
            >
              <Download size={18} />
              Download Reports
            </button>

            {/* ADD EMPLOYEE */}
            <button
              type="button"
              onClick={() => navigate("/add-employee")}
              className={primaryButton}
            >
              <Plus size={19} />
              Add Employee
            </button>

          </div>
        </div>

        {/* EMPLOYEE COUNT */}
        <div className="mb-5 flex items-center justify-between gap-3">

          <p className="text-sm text-[var(--app-muted)]">
            Total Employees:{" "}
            <span className="font-bold text-[var(--primary)]">
              {employees.length}
            </span>
          </p>

          <p className="text-sm text-[var(--app-muted)]">
            Showing {filteredEmployees.length} results
          </p>

        </div>

        {/* EMPLOYEES TABLE */}
        <div className="global-card overflow-hidden shadow-[var(--global-shadow)]">

          <div className="w-full overflow-x-auto">

            <table className="w-full min-w-[1050px] border-collapse text-left">

              {/* TABLE HEADER */}
              <thead className="bg-[var(--primary)] text-white">

                <tr>
                  {[
                    "Name",
                    "Email",
                    "Mobile Number",
                    "Address",
                    "Password",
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

                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map((employee) => {
                    const mobile =
                      employee.mobile ||
                      employee.mobileNumber ||
                      employee.phone ||
                      "-";

                    return (
                      <Fragment key={employee.id}>

                        <tr className="border-b border-[var(--app-border)] transition-colors hover:bg-[var(--app-surface-soft)]">

                          {/* NAME */}
                          <td className="px-5 py-5 text-sm font-semibold text-[var(--app-heading)]">
                            {employee.name || "-"}
                          </td>

                          {/* EMAIL */}
                          <td className="px-5 py-5 text-sm text-[var(--app-text)]">
                            {employee.email || "-"}
                          </td>

                          {/* MOBILE */}
                          <td className="px-5 py-5 text-sm text-[var(--app-text)]">
                            {mobile}
                          </td>

                          {/* ADDRESS */}
                          <td className="max-w-[220px] px-5 py-5 text-sm text-[var(--app-text)]">
                            <p className="line-clamp-2">
                              {employee.address || "-"}
                            </p>
                          </td>

                          {/* PASSWORD */}
                          <td className="px-5 py-5">
                            <div className="flex items-center gap-2">

                              <span className="text-sm text-[var(--app-heading)]">
                                {visiblePasswords[employee.id]
                                  ? employee.password || "-"
                                  : employee.password
                                    ? "••••••••"
                                    : "-"}
                              </span>

                              {employee.password && (
                                <button
                                  type="button"
                                  onClick={() => togglePassword(employee.id)}
                                  title={
                                    visiblePasswords[employee.id]
                                      ? "Hide Password"
                                      : "Show Password"
                                  }
                                  className={`${actionButton} text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white`}
                                >
                                  {visiblePasswords[employee.id] ? (
                                    <EyeOff size={16} />
                                  ) : (
                                    <Eye size={16} />
                                  )}
                                </button>
                              )}

                            </div>
                          </td>

                          {/* ACTIONS */}
                          <td className="px-5 py-5">

                            <div className="flex items-center gap-2">

                              {/* VIEW */}
                              <button
                                type="button"
                                title={
                                  expandedEmployee === employee.id
                                    ? "Hide Details"
                                    : "View Details"
                                }
                                onClick={() =>
                                  setExpandedEmployee(
                                    expandedEmployee === employee.id
                                      ? null
                                      : employee.id
                                  )
                                }
                                className={`${actionButton} text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white`}
                              >
                                <Eye size={17} />
                              </button>

                              {/* EDIT */}
                              <button
                                type="button"
                                title="Edit"
                                onClick={() =>
                                  navigate(`/edit-employee/${employee.id}`)
                                }
                                className={`${actionButton} text-blue-500 hover:bg-blue-600 hover:text-white`}
                              >
                                <Pencil size={16} />
                              </button>

                              {/* DELETE */}
                              <button
                                type="button"
                                title="Delete"
                                onClick={() => handleDelete(employee.id)}
                                className={`${actionButton} text-red-500 hover:bg-red-600 hover:text-white`}
                              >
                                <Trash2 size={16} />
                              </button>

                            </div>

                          </td>

                        </tr>

                        {/* EXPANDED DETAILS */}
                        {expandedEmployee === employee.id && (

                          <tr>
                            <td
                              colSpan="6"
                              className="border-b border-[var(--app-border)] p-0"
                            >

                              <div className="border border-[var(--app-border)] bg-[var(--app-surface-soft)] p-5">

                                <h3 className="mb-5 text-lg font-bold text-[var(--app-heading)]">
                                  Employee Full Details
                                </h3>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                                  {[
                                    ["Name", employee.name],
                                    ["Email", employee.email],
                                    ["Mobile Number", mobile],
                                    ["Address", employee.address],
                                    [
                                      "Created At",
                                      employee.createdAt
                                        ? new Date(employee.createdAt).toLocaleDateString()
                                        : "N/A",
                                    ],
                                  ].map(([label, value]) => (

                                    <div key={label}>

                                      <strong className="mb-2 block text-sm font-semibold text-[var(--app-heading)]">
                                        {label}
                                      </strong>

                                      <p className="m-0 break-words text-sm text-[var(--app-muted)]">
                                        {value || "N/A"}
                                      </p>

                                    </div>

                                  ))}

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
                      colSpan="6"
                      className="px-4 py-12 text-center text-sm text-[var(--app-muted)]"
                    >
                      No employees found.
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>
        </div>

        {/* FOOTER COUNT */}
        <p className="mt-4 text-sm text-[var(--app-muted)]">
          Showing {filteredEmployees.length} of {employees.length} employees
        </p>

      </main>
    </div>
  );
}

export default Employees;
