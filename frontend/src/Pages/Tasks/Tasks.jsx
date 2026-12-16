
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

function Tasks() {
  const navigate = useNavigate();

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

  // SEARCH FILTER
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

  // DELETE TASK
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    const updatedTasks = tasks.filter(
      (task) => String(task.id) !== String(id)
    );

    setTasks(updatedTasks);
    setExpandedTask(null);

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    showSuccess("Task deleted successfully!");
  };

  // DOWNLOAD CSV REPORT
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

  // STATUS COLORS
  const getStatusClass = (status) => {
    const value = status?.toLowerCase().replace(/\s+/g, "-");

    if (value === "pending") {
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400";
    }

    if (value === "in-progress") {
      return "bg-blue-500/15 text-blue-600 dark:text-blue-400";
    }

    if (value === "completed") {
      return "bg-green-500/15 text-green-600 dark:text-green-400";
    }

    return "bg-purple-500/15 text-purple-600 dark:text-purple-400";
  };

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[var(--app-bg)]">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Tasks"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* NAVBAR */}
      <Navbar onMenuClick={() => setMobileOpen(true)} />

      {/* MAIN CONTENT */}
      <main className="ml-0 min-h-screen w-full min-w-0 flex-1 box-border px-4 pb-10 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">

        {/* HEADER */}
        <div className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-center">

          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex items-center justify-center bg-[var(--primary)] p-2 text-white transition hover:bg-[var(--primary-hover)] lg:hidden"
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[var(--primary)] text-white shadow-md">
              <ClipboardList size={22} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-[var(--app-heading)]">
                All Tasks
              </h1>

              <p className="mt-1 text-sm text-[var(--app-muted)]">
                Manage your tasks and alerts
              </p>
            </div>

          </div>

          {/* ACTIONS */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

            {/* SEARCH */}
            <div className="relative min-w-0 flex-1">

              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--app-muted)]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks..."
                className="global-input h-11 w-full py-2 pl-11 pr-4 text-sm sm:w-[230px]"
              />

            </div>

            {/* DOWNLOAD */}
            <button
              type="button"
              onClick={downloadReport}
              className="global-btn flex min-h-11 items-center justify-center gap-2 px-6 text-sm font-semibold"
            >
              <Download size={18} />
              Download Reports
            </button>

            {/* ADD TASK */}
            <button
              type="button"
              onClick={() => navigate("/add-task")}
              className="global-btn flex min-h-11 items-center justify-center gap-2 px-6 text-sm font-semibold"
            >
              <Plus size={19} />
              Add Task
            </button>

          </div>
        </div>

        {/* TASK TABLE */}
        <div className="global-card overflow-hidden">

          <div className="w-full overflow-x-auto">

            <table className="global-table w-full min-w-[850px] border-collapse text-left">

              <thead className="bg-[var(--primary)] text-white">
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

                      {/* TASK ROW */}
                      <tr className="border-b border-[var(--app-border)] transition-colors hover:bg-[var(--app-surface-soft)]">

                        <td className="px-5 py-5 text-sm text-[var(--app-heading)]">
                          {task.customer || "-"}
                        </td>

                        <td className="px-5 py-5 text-sm text-[var(--app-heading)]">
                          {task.alertDate || "-"}
                        </td>

                        <td className="px-5 py-5 text-sm text-[var(--app-heading)]">
                          {task.alertTime || "-"}
                        </td>

                        <td className="px-5 py-5 text-sm">
                          <span
                            className={`inline-block whitespace-nowrap px-3 py-1.5 text-xs font-semibold ${getStatusClass(task.status)}`}
                          >
                            {task.status || "-"}
                          </span>
                        </td>

                        <td className="px-5 py-5 text-sm text-[var(--app-heading)]">
                          {task.type || "-"}
                        </td>

                        {/* ACTION BUTTONS */}
                        <td className="px-5 py-5">

                          <div className="flex items-center gap-2">

                            {/* VIEW */}
                            <button
                              type="button"
                              title={
                                expandedTask === task.id
                                  ? "Hide Details"
                                  : "View Details"
                              }
                              onClick={() =>
                                setExpandedTask(
                                  expandedTask === task.id
                                    ? null
                                    : task.id
                                )
                              }
                              className="flex items-center justify-center bg-[var(--app-surface-soft)] p-2 text-purple-500 transition hover:bg-[var(--primary)] hover:text-white"
                            >
                              {expandedTask === task.id ? (
                                <ChevronUp size={17} />
                              ) : (
                                <Eye size={17} />
                              )}
                            </button>

                            {/* EDIT */}
                            <button
                              type="button"
                              title="Edit"
                              onClick={() =>
                                navigate(`/edit-task/${task.id}`)
                              }
                              className="flex items-center justify-center bg-blue-500/10 p-2 text-blue-500 transition hover:bg-blue-600 hover:text-white"
                            >
                              <Pencil size={16} />
                            </button>

                            {/* DELETE */}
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

                          <td
                            colSpan="6"
                            className="border-b border-[var(--app-border)] p-0"
                          >

                            <div className="border border-[var(--app-border)] bg-[var(--app-surface-soft)] p-5">

                              <h3 className="mb-5 text-lg font-bold text-[var(--app-heading)]">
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

                                    <strong className="mb-2 block text-sm font-semibold text-[var(--app-heading)]">
                                      {label}
                                    </strong>

                                    <p className="m-0 text-sm text-[var(--app-muted)]">
                                      {value || "N/A"}
                                    </p>

                                  </div>

                                ))}

                                {/* NOTE */}
                                <div className="col-span-full">

                                  <strong className="mb-2 block text-sm font-semibold text-[var(--app-heading)]">
                                    Note
                                  </strong>

                                  <p className="m-0 whitespace-pre-wrap break-words text-sm text-[var(--app-muted)]">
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
                      className="px-4 py-12 text-center text-sm text-[var(--app-muted)]"
                    >
                      No tasks found.
                    </td>
                  </tr>

                )}
              </tbody>

            </table>

          </div>
        </div>

        {/* TOTAL TASKS */}
        <p className="mt-4 text-sm text-[var(--app-muted)]">
          Showing {filteredTasks.length} of {tasks.length} tasks
        </p>

      </main>
    </div>
  );
}

export default Tasks;
