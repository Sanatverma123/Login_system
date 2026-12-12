
import { useMemo, useState } from "react";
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
import "./Tasks.css";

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
          .includes(search.toLowerCase())
      );
    });
  }, [tasks, search]);

  // DELETE TASK
  const handleDelete = (id) => {
    const updatedTasks = tasks.filter(
      (task) => String(task.id) !== String(id)
    );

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
          .map((value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
          )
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

  return (
    <div className="suppliers-page">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Tasks"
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
              {mobileOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>

            <div className="suppliers-heading-icon">
              <ClipboardList size={21} />
            </div>

            <div>
              <h1>All Tasks</h1>
              <p>Manage your tasks and alerts</p>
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
                placeholder="Search tasks..."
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
              onClick={() => navigate("/add-task")}
              className="suppliers-action-btn suppliers-add-btn"
            >
              <Plus size={19} />
              Add Task
            </button>

          </div>
        </div>

        {/* TASK TABLE */}
        <div className="suppliers-table-card">

          <div className="suppliers-table-scroll">

            <table className="suppliers-table">

              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Alert Date</th>
                  <th>Alert Time</th>
                  <th>Status</th>
                  <th>Type</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {filteredTasks.length > 0 ? (

                  filteredTasks.map((task) => (

                    <>

                      {/* TASK ROW */}
                      <tr key={task.id}>

                        <td>
                          {task.customer || "-"}
                        </td>

                        <td>
                          {task.alertDate || "-"}
                        </td>

                        <td>
                          {task.alertTime || "-"}
                        </td>

                        <td>
                          <span
                            className={`task-status-badge ${
                              task.status
                                ?.toLowerCase()
                                .replace(/\s+/g, "-") || ""
                            }`}
                          >
                            {task.status || "-"}
                          </span>
                        </td>

                        <td>
                          {task.type || "-"}
                        </td>

                        {/* ACTIONS */}
                        <td>

                          <div className="suppliers-row-actions">

                            {/* VIEW */}
                            <button
                              type="button"
                              title={
                                expandedTask === task.id
                                  ? "Hide Details"
                                  : "View Details"
                              }
                              className="suppliers-icon-btn suppliers-view-btn"
                              onClick={() =>
                                setExpandedTask(
                                  expandedTask === task.id
                                    ? null
                                    : task.id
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
                              className="suppliers-icon-btn suppliers-edit-btn"
                              onClick={() =>
                                navigate(`/edit-task/${task.id}`)
                              }
                            >
                              <Pencil size={16} />
                            </button>

                            {/* DELETE */}
                            <button
                              type="button"
                              title="Delete"
                              className="suppliers-icon-btn suppliers-delete-btn"
                              onClick={() => handleDelete(task.id)}
                            >
                              <Trash2 size={16} />
                            </button>

                          </div>

                        </td>

                      </tr>

                      {/* EXPANDED DETAILS */}
                      {expandedTask === task.id && (

                        <tr key={`${task.id}-details`}>

                          <td colSpan="6">

                            <div className="supplier-expanded-details">

                              <h3>Task Full Details</h3>

                              <div className="supplier-details-grid">

                                <div>
                                  <strong>Customer</strong>
                                  <p>{task.customer || "N/A"}</p>
                                </div>

                                <div>
                                  <strong>Alert Date</strong>
                                  <p>{task.alertDate || "N/A"}</p>
                                </div>

                                <div>
                                  <strong>Alert Time</strong>
                                  <p>{task.alertTime || "N/A"}</p>
                                </div>

                                <div>
                                  <strong>Status</strong>
                                  <p>{task.status || "N/A"}</p>
                                </div>

                                <div>
                                  <strong>Type</strong>
                                  <p>{task.type || "N/A"}</p>
                                </div>

                                <div>
                                  <strong>Created At</strong>
                                  <p>
                                    {task.createdAt
                                      ? new Date(
                                          task.createdAt
                                        ).toLocaleDateString()
                                      : "N/A"}
                                  </p>
                                </div>

                                <div className="supplier-detail-address">
                                  <strong>Note</strong>
                                  <p>{task.note || "N/A"}</p>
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
