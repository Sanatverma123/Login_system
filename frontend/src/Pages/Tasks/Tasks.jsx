
import { Fragment, useMemo, useState } from "react";
import {
  Search,
  Download,
  Plus,
  ClipboardList,
  Eye,
  Pencil,
  Trash2,
  ChevronUp,
  Menu,
  X,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar.jsx";
import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import { showSuccess } from "../../components/Toast.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

function Tasks() {
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  const [expandedTask, setExpandedTask] = useState(null);
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tasks") || "[]");
    } catch {
      return [];
    }
  });

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const searchableData = [
        task.customer,
        task.alertDate,
        task.alertTime,
        task.status,
        task.note,
        task.type,
      ];

      return searchableData.some((value) =>
        String(value || "").toLowerCase().includes(search.toLowerCase())
      );
    });
  }, [tasks, search]);

  const handleDelete = (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this task?");
    if (!confirmed) return;

    const updatedTasks = tasks.filter(
      (task) => String(task.id) !== String(id)
    );

    setTasks(updatedTasks);
    setExpandedTask(null);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    showSuccess("Task deleted successfully!");
  };

  const downloadReport = () => {
    const headers = [
      "Customer",
      "Alert Date",
      "Alert Time",
      "Status",
      "Note",
      "Type",
    ];

    const rows = filteredTasks.map((task) => [
      task.customer,
      task.alertDate,
      task.alertTime,
      task.status,
      task.note,
      task.type,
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
    link.download = "Tasks-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const getStatusClass = (status) => {
    const value = status?.toLowerCase().replace(/\s+/g, "-");

    if (value === "pending") {
      return darkMode
        ? "bg-amber-500/15 text-amber-400"
        : "bg-amber-100 text-amber-700";
    }

    if (value === "in-progress") {
      return darkMode
        ? "bg-blue-500/15 text-blue-400"
        : "bg-blue-100 text-blue-700";
    }

    if (value === "completed") {
      return darkMode
        ? "bg-green-500/15 text-green-400"
        : "bg-green-100 text-green-700";
    }

    return darkMode
      ? "bg-purple-500/15 text-purple-400"
      : "bg-purple-100 text-purple-700";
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
    <div className={`flex min-h-screen w-full overflow-x-hidden ${darkMode ? "bg-gray-950" : "bg-gray-50"}`}>
      <Sidebar
        activeMenu="Tasks"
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
              <ClipboardList size={22} />
            </div>

            <div>
              <h1 className={`text-2xl font-bold ${textClass}`}>
                All Tasks
              </h1>
              <p className={`mt-1 text-sm ${mutedClass}`}>
                Manage your tasks and alerts
              </p>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <Search
                size={19}
                className={`absolute left-4 top-1/2 -translate-y-1/2 ${mutedClass}`}
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks..."
                className={`h-11 w-full border py-2 pl-11 pr-4 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 sm:w-[230px] ${inputClass}`}
              />
            </div>

            <button
              type="button"
              onClick={downloadReport}
              className={primaryButton}
            >
              <Download size={18} />
              Download Reports
            </button>

            <button
              type="button"
              onClick={() => navigate("/add-task")}
              className={primaryButton}
            >
              <Plus size={19} />
              Add Task
            </button>
          </div>
        </div>

        {/* TASK TABLE */}
        <div className={`overflow-hidden border shadow-lg ${cardClass}`}>
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left">
              <thead className="bg-gradient-to-r from-indigo-800 via-violet-800 to-purple-700 text-white">
                <tr>
                  {[
                    "Customer",
                    "Alert Date",
                    "Alert Time",
                    "Status",
                    "Type",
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

              <tbody>
                {filteredTasks.length > 0 ? (
                  filteredTasks.map((task) => (
                    <Fragment key={task.id}>
                      <tr className={`border-b transition-colors ${rowClass}`}>
                        <td className={`px-5 py-5 text-sm ${textClass}`}>
                          {task.customer || "-"}
                        </td>

                        <td className={`px-5 py-5 text-sm ${textClass}`}>
                          {task.alertDate || "-"}
                        </td>

                        <td className={`px-5 py-5 text-sm ${textClass}`}>
                          {task.alertTime || "-"}
                        </td>

                        <td className="px-5 py-5 text-sm">
                          <span className={`inline-block whitespace-nowrap px-3 py-1.5 text-xs font-semibold ${getStatusClass(task.status)}`}>
                            {task.status || "-"}
                          </span>
                        </td>

                        <td className={`px-5 py-5 text-sm ${textClass}`}>
                          {task.type || "-"}
                        </td>

                        <td className="px-5 py-5">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              title={expandedTask === task.id ? "Hide Details" : "View Details"}
                              onClick={() =>
                                setExpandedTask(
                                  expandedTask === task.id ? null : task.id
                                )
                              }
                              className={`flex items-center justify-center p-2 text-purple-500 transition hover:bg-purple-700 hover:text-white ${
                                darkMode ? "bg-gray-800" : "bg-purple-50"
                              }`}
                            >
                              {expandedTask === task.id ? (
                                <ChevronUp size={17} />
                              ) : (
                                <Eye size={17} />
                              )}
                            </button>

                            <button
                              type="button"
                              title="Edit"
                              onClick={() => navigate(`/edit-task/${task.id}`)}
                              className="flex items-center justify-center bg-blue-500/10 p-2 text-blue-500 transition hover:bg-blue-600 hover:text-white"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              type="button"
                              title="Delete"
                              onClick={() => handleDelete(task.id)}
                              className="flex items-center justify-center bg-red-500/10 p-2 text-red-500 transition hover:bg-red-600 hover:text-white"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>

                      {/* EXPANDED DETAILS */}
                      {expandedTask === task.id && (
                        <tr>
                          <td colSpan="6" className={`border-b p-0 ${darkMode ? "border-gray-700" : "border-gray-200"}`}>
                            <div className={`border p-5 ${darkMode ? "border-gray-700 bg-gray-800" : "border-gray-200 bg-gray-50"}`}>
                              <h3 className={`mb-5 text-lg font-bold ${textClass}`}>
                                Task Full Details
                              </h3>

                              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                                {[
                                  ["Customer", task.customer],
                                  ["Alert Date", task.alertDate],
                                  ["Alert Time", task.alertTime],
                                  ["Status", task.status],
                                  ["Type", task.type],
                                  [
                                    "Created At",
                                    task.createdAt
                                      ? new Date(task.createdAt).toLocaleDateString()
                                      : "",
                                  ],
                                ].map(([label, value]) => (
                                  <div key={label}>
                                    <strong className={`mb-2 block text-sm font-semibold ${textClass}`}>
                                      {label}
                                    </strong>
                                    <p className={`m-0 text-sm ${mutedClass}`}>
                                      {value || "N/A"}
                                    </p>
                                  </div>
                                ))}

                                <div className="col-span-full">
                                  <strong className={`mb-2 block text-sm font-semibold ${textClass}`}>
                                    Note
                                  </strong>
                                  <p className={`m-0 whitespace-pre-wrap break-words text-sm ${mutedClass}`}>
                                    {task.note || "N/A"}
                                  </p>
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
                      className={`px-4 py-12 text-center text-sm ${mutedClass}`}
                    >
                      No tasks found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className={`mt-4 text-sm ${mutedClass}`}>
          Showing {filteredTasks.length} of {tasks.length} tasks
        </p>
      </main>
    </div>
  );
}

export default Tasks;
