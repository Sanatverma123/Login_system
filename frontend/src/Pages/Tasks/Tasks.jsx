import { Fragment, useMemo, useState } from "react";

import {
  Search,
  Download,
  Plus,
  Menu,
  X,
  ClipboardList,
  Eye,
  Pencil,
  Trash2,
  ChevronUp,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar.jsx";
import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import { showSuccess } from "../../components/Toast.jsx";

function Tasks() {
  const navigate = useNavigate();

  const [expandedTask, setExpandedTask] = useState(null);

  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks") || "[]");
  });

  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  // SEARCH TASKS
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
        String(value || "")
          .toLowerCase()
          .includes(search.toLowerCase()),
      );
    });
  }, [tasks, search]);

  // DELETE TASK
  const handleDelete = (id) => {
    const updatedTasks = tasks.filter((task) => String(task.id) !== String(id));

    setTasks(updatedTasks);
    setExpandedTask(null);

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    showSuccess("Task deleted successfully!");
  };

  // DOWNLOAD REPORT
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
          .join(","),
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

  return (
    <div className="page-container flex min-h-screen w-full overflow-x-hidden">
      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Tasks"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
     <main className="page-content ml-[270px] w-[calc(100%-270px)] min-h-screen min-w-0 px-7 pb-7 
     pt-[104px] transition-colors duration-300
      max-[1023px]:ml-0 max-[1023px]:w-full max-[639px]:px-4 max-[639px]:pt-24">
        {/* HEADER */}
        <div className="mb-7 flex flex-col justify-between gap-10 translate-x-[-18px]  min-[640px]:flex-row min-[640px]:items-center">
          {/* HEADING */}
          <div className="flex items-center gap-3">
            {/* MOBILE MENU */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="
                hidden
                items-center
                justify-center
                bg-[var(--primary)]
                p-2
                text-white
                transition-all
                duration-300
                hover:brightness-125
                max-[1023px]:flex
              "
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* HEADING ICON */}
            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                bg-gradient-to-br
                from-purple-600
                to-fuchsia-500
                text-white
                shadow-lg
              "
            >
              <ClipboardList size={21} />
            </div>

            <div>
              <h1 className="m-0 text-2xl font-bold text-[var(--text-primary)] max-[639px]:text-xl">
                All Tasks
              </h1>

              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Manage your tasks and alerts
              </p>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex flex-col gap-3 min-[640px]:flex-row min-[640px]:items-center">
            {/* SEARCH */}
            <div className="relative flex-1">
              <Search
                size={20}
                style={{
                  position: "absolute",
                  left: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  pointerEvents: "none",
                  color: "var(--text-muted)",
                }}
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks..."
                style={{
                  height: "44px",
                  width: "100%",
                  paddingLeft: "52px",
                  paddingRight: "16px",
                  boxSizing: "border-box",
                }}
                className="border border-[var(--input-border)] bg-[var(--input-bg)] text-sm text-[var(--input-text)] outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 min-[640px]:w-[260px]"
              />
            </div>

            {/* DOWNLOAD BUTTON */}
            <button
              type="button"
              onClick={downloadReport}
              className="
                flex
                min-h-11
                items-center
                justify-center
                gap-2
                bg-gradient-to-r
                from-purple-800
                to-purple-600
                px-8
                text-sm
                font-semibold
                text-white
                shadow-lg
                transition-all
                duration-300
                hover:brightness-125
                hover:shadow-purple-500/20
              "
            >
              <Download size={18} />
              Download Reports
            </button>

            {/* ADD TASK BUTTON */}
            <button
              type="button"
              onClick={() => navigate("/add-task")}
              className=" flex min-h-11 items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-fuchsia-600 px-8 text-sm              
                font-semibold text-white
                shadow-lg transition-all duration-300 hover:brightness-125"
            >
              <Plus size={19} />
              Add Task
            </button>
          </div>
        </div>

        {/* TASK TABLE CARD */}
        <div
          className="
            overflow-hidden
            border
            border-[var(--border-color)]
            bg-[var(--card-bg)]
            shadow-[var(--shadow-lg)]
            transition-colors
            duration-300
          "
        >
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left">
              {/* TABLE HEADER */}
              <thead className="bg-gradient-to-r from-purple-800 to-purple-600 text-white">
                <tr>
                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Customer
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Alert Date
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Alert Time
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Status
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Type
                  </th>

                  <th className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              {/* TABLE BODY */}
              <tbody>
                {filteredTasks.length > 0 ? (
                  filteredTasks.map((task) => (
                    <Fragment key={task.id}>
                      {/* TASK ROW */}
                      <tr className="transition-colors duration-300 hover:bg-[var(--row-hover)]">
                        <td className="border-b border-[var(--border-color)] px-5 py-5 text-sm text-[var(--text-primary)]">
                          {task.customer || "-"}
                        </td>

                        <td className="border-b border-[var(--border-color)] px-5 py-5 text-sm text-[var(--text-primary)]">
                          {task.alertDate || "-"}
                        </td>

                        <td className="border-b border-[var(--border-color)] px-5 py-5 text-sm text-[var(--text-primary)]">
                          {task.alertTime || "-"}
                        </td>

                        <td className="border-b border-[var(--border-color)] px-5 py-5 text-sm">
                          <span
                            className={`
                              inline-block
                              whitespace-nowrap
                              px-3
                              py-1.5
                              text-xs
                              font-semibold
                              ${
                                task.status
                                  ?.toLowerCase()
                                  .replace(/\s+/g, "-") === "pending"
                                  ? "bg-amber-100 text-amber-700"
                                  : task.status
                                        ?.toLowerCase()
                                        .replace(/\s+/g, "-") === "in-progress"
                                    ? "bg-blue-100 text-blue-700"
                                    : task.status
                                          ?.toLowerCase()
                                          .replace(/\s+/g, "-") === "completed"
                                      ? "bg-green-100 text-green-700"
                                      : "bg-purple-100 text-purple-700"
                              }
                            `}
                          >
                            {task.status || "-"}
                          </span>
                        </td>

                        <td className="border-b border-[var(--border-color)] px-5 py-5 text-sm text-[var(--text-primary)]">
                          {task.type || "-"}
                        </td>

                        {/* ACTIONS */}
                        <td className="border-b border-[var(--border-color)] px-5 py-5">
                          <div className="flex items-center gap-2">
                            {/* VIEW */}
                            <button
                              type="button"
                              title={
                                expandedTask === task.id
                                  ? "Hide Details"
                                  : "View Details"
                              }
                              className="
                                flex
                                items-center
                                justify-center
                                bg-[var(--icon-bg)]
                                p-2
                                text-purple-500
                                transition-all
                                duration-300
                                hover:bg-purple-700
                                hover:text-white
                              "
                              onClick={() =>
                                setExpandedTask(
                                  expandedTask === task.id ? null : task.id,
                                )
                              }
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
                              className="
                                flex
                                items-center
                                justify-center
                                bg-blue-500/10
                                p-2
                                text-blue-500
                                transition-all
                                duration-300
                                hover:bg-blue-600
                                hover:text-white
                              "
                              onClick={() => navigate(`/edit-task/${task.id}`)}
                            >
                              <Pencil size={16} />
                            </button>

                            {/* DELETE */}
                            <button
                              type="button"
                              title="Delete"
                              className="
                                flex
                                items-center
                                justify-center
                                bg-red-500/10
                                p-2
                                text-red-500
                                transition-all
                                duration-300
                                hover:bg-red-600
                                hover:text-white
                              "
                              onClick={() => handleDelete(task.id)}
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
                            className="border-b border-[var(--border-color)] p-0"
                          >
                            <div className="border border-[var(--border-color)] bg-[var(--bg-tertiary)] p-5">
                              <h3 className="mb-5 text-lg font-bold text-[var(--text-primary)]">
                                Task Full Details
                              </h3>

                              <div className="grid grid-cols-3 gap-5 max-[639px]:grid-cols-1">
                                <div>
                                  <strong className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">
                                    Customer
                                  </strong>

                                  <p className="m-0 text-sm text-[var(--text-muted)]">
                                    {task.customer || "N/A"}
                                  </p>
                                </div>

                                <div>
                                  <strong className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">
                                    Alert Date
                                  </strong>

                                  <p className="m-0 text-sm text-[var(--text-muted)]">
                                    {task.alertDate || "N/A"}
                                  </p>
                                </div>

                                <div>
                                  <strong className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">
                                    Alert Time
                                  </strong>

                                  <p className="m-0 text-sm text-[var(--text-muted)]">
                                    {task.alertTime || "N/A"}
                                  </p>
                                </div>

                                <div>
                                  <strong className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">
                                    Status
                                  </strong>

                                  <p className="m-0 text-sm text-[var(--text-muted)]">
                                    {task.status || "N/A"}
                                  </p>
                                </div>

                                <div>
                                  <strong className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">
                                    Type
                                  </strong>

                                  <p className="m-0 text-sm text-[var(--text-muted)]">
                                    {task.type || "N/A"}
                                  </p>
                                </div>

                                <div>
                                  <strong className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">
                                    Created At
                                  </strong>

                                  <p className="m-0 text-sm text-[var(--text-muted)]">
                                    {task.createdAt
                                      ? new Date(
                                          task.createdAt,
                                        ).toLocaleDateString()
                                      : "N/A"}
                                  </p>
                                </div>

                                <div className="col-span-full">
                                  <strong className="mb-2 block text-sm font-semibold text-[var(--text-secondary)]">
                                    Note
                                  </strong>

                                  <p className="m-0 whitespace-pre-wrap break-words text-sm text-[var(--text-muted)]">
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
                      className="px-4 py-12 text-center text-sm text-[var(--text-muted)]"
                    >
                      No tasks found.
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

export default Tasks;
