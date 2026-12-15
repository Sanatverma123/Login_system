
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
import { useTheme } from "../context/ThemeContext.jsx";

function Employees() {
  const navigate = useNavigate();
  const { darkMode } = useTheme();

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
        String(value || "").toLowerCase().includes(search.toLowerCase())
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

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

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
    link.click();

    URL.revokeObjectURL(url);
  };

  const cardClass = darkMode
    ? "border-gray-700 bg-gray-900"
    : "border-gray-200 bg-white";

  const textClass = darkMode ? "text-gray-100" : "text-gray-800";
  const mutedClass = darkMode ? "text-gray-400" : "text-gray-500";

  const inputClass = darkMode
    ? "border-gray-700 bg-gray-800 text-white placeholder-gray-400"
    : "border-gray-300 bg-white text-gray-800 placeholder-gray-400";

  const rowClass = darkMode
    ? "border-gray-700 hover:bg-gray-800"
    : "border-gray-200 hover:bg-purple-50/60";

  const primaryButton =
    "flex min-h-11 items-center justify-center gap-2 bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-800 px-6 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:brightness-125";

  return (
    <div
      className={`flex min-h-screen w-full overflow-x-hidden ${
        darkMode ? "bg-gray-950" : "bg-gray-50"
      }`}
    >
      <Sidebar
        activeMenu="Employees"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <Navbar onMenuClick={() => setMobileOpen(true)} />

      <main className="ml-0 min-h-screen w-full min-w-0 flex-1 box-border px-4 pb-10 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">

        {/* HEADER */}
        <div className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-center">

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`flex items-center justify-center p-2 text-white transition hover:brightness-125 lg:hidden ${
                darkMode ? "bg-purple-700" : "bg-indigo-700"
              }`}
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-gradient-to-br from-indigo-700 to-purple-600 text-white shadow-md">
              <Users size={22} />
            </div>

            <div>
              <h1 className={`text-2xl font-bold ${textClass}`}>
                All Employees
              </h1>

              <p className={`mt-1 text-sm ${mutedClass}`}>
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
                className={`absolute left-4 top-1/2 -translate-y-1/2 ${mutedClass}`}
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search employees..."
                className={`h-11 w-full border py-2 pl-11 pr-4 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 sm:w-[230px] ${inputClass}`}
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

        {/* EMPLOYEES TABLE */}
        <div className={`overflow-hidden border shadow-lg ${cardClass}`}>
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-left">

              {/* TABLE HEADER */}
              <thead className="bg-gradient-to-r from-indigo-800 via-violet-800 to-purple-700 text-white">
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
                        <tr className={`border-b transition-colors ${rowClass}`}>

                          {/* NAME */}
                          <td className={`px-5 py-5 text-sm font-semibold ${textClass}`}>
                            {employee.name || "-"}
                          </td>

                          {/* EMAIL */}
                          <td className={`px-5 py-5 text-sm ${textClass}`}>
                            {employee.email || "-"}
                          </td>

                          {/* MOBILE */}
                          <td className={`px-5 py-5 text-sm ${textClass}`}>
                            {mobile}
                          </td>

                          {/* ADDRESS */}
                          <td className={`max-w-[220px] px-5 py-5 text-sm ${textClass}`}>
                            <p className="line-clamp-2">
                              {employee.address || "-"}
                            </p>
                          </td>

                          {/* PASSWORD */}
                          <td className="px-5 py-5">
                            <div className="flex items-center gap-2">
                              <span className={`text-sm ${textClass}`}>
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
                                  className={`p-1 ${
                                    darkMode
                                      ? "text-purple-300 hover:text-white"
                                      : "text-purple-600 hover:text-purple-900"
                                  }`}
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
                                className={`flex items-center justify-center p-2 text-purple-500 transition hover:bg-purple-700 hover:text-white ${
                                  darkMode ? "bg-gray-800" : "bg-purple-50"
                                }`}
                              >
                                <Eye size={17} />
                              </button>

                              <button
                                type="button"
                                title="Edit"
                                onClick={() =>
                                  navigate(`/edit-employee/${employee.id}`)
                                }
                                className="flex items-center justify-center bg-blue-500/10 p-2 text-blue-500 transition hover:bg-blue-600 hover:text-white"
                              >
                                <Pencil size={16} />
                              </button>

                              <button
                                type="button"
                                title="Delete"
                                onClick={() => handleDelete(employee.id)}
                                className="flex items-center justify-center bg-red-500/10 p-2 text-red-500 transition hover:bg-red-600 hover:text-white"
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
                              className={`border-b p-0 ${
                                darkMode
                                  ? "border-gray-700"
                                  : "border-gray-200"
                              }`}
                            >
                              <div
                                className={`border p-5 ${
                                  darkMode
                                    ? "border-gray-700 bg-gray-800"
                                    : "border-gray-200 bg-gray-50"
                                }`}
                              >
                                <h3 className={`mb-5 text-lg font-bold ${textClass}`}>
                                  Employee Full Details
                                </h3>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                                  {[
                                    ["Name", employee.name],
                                    ["Email", employee.email],
                                    ["Mobile Number", mobile],
                                    ["Address", employee.address],
                                    ["Created At", employee.createdAt
                                      ? new Date(employee.createdAt).toLocaleDateString()
                                      : "N/A"],
                                  ].map(([label, value]) => (
                                    <div key={label}>
                                      <strong className={`mb-2 block text-sm font-semibold ${textClass}`}>
                                        {label}
                                      </strong>

                                      <p className={`m-0 break-words text-sm ${mutedClass}`}>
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
                      className={`px-4 py-12 text-center text-sm ${mutedClass}`}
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
        <p className={`mt-4 text-sm ${mutedClass}`}>
          Showing {filteredEmployees.length} of {employees.length} employees
        </p>
      </main>
    </div>
  );
}

export default Employees;