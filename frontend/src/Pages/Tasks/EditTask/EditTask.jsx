
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Menu } from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";
import { showSuccess, showError } from "../../../components/Toast.jsx";

function EditTask() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    customer: "",
    alertDate: "",
    alertTime: "",
    status: "",
    note: "",
    type: "",
  });

  // LOAD EXISTING TASK
  useEffect(() => {
    try {
      const savedTasks = JSON.parse(
        localStorage.getItem("tasks") || "[]"
      );

      const existingTask = savedTasks.find(
        (task) => String(task.id) === String(id)
      );

      if (existingTask) {
        setFormData({
          customer: existingTask.customer || "",
          alertDate: existingTask.alertDate || "",
          alertTime: existingTask.alertTime || "",
          status: existingTask.status || "",
          note: existingTask.note || "",
          type: existingTask.type || "",
        });
      } else {
        showError("Task not found!");
        navigate("/tasks");
      }
    } catch (error) {
      console.error("Error loading task:", error);
      showError("Unable to load task!");
      navigate("/tasks");
    }
  }, [id, navigate]);

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // UPDATE TASK
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const savedTasks = JSON.parse(
        localStorage.getItem("tasks") || "[]"
      );

      const taskExists = savedTasks.some(
        (task) => String(task.id) === String(id)
      );

      if (!taskExists) {
        showError("Task not found!");
        setLoading(false);
        return;
      }

      const updatedTasks = savedTasks.map((task) =>
        String(task.id) === String(id)
          ? { ...task, ...formData }
          : task
      );

      localStorage.setItem(
        "tasks",
        JSON.stringify(updatedTasks)
      );

      showSuccess("Task updated successfully!");
      navigate("/tasks");
    } catch (error) {
      console.error("Error updating task:", error);
      showError("Unable to update task!");
      setLoading(false);
    }
  };

  // LABEL STYLE
  const labelClass =
    "mb-2 block text-sm font-semibold text-[var(--app-heading)]";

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
        <div className="mb-7 flex items-center gap-3 border-b border-[var(--app-border)] pb-5">

         <button
            type="button"
            onClick={() => navigate("/tasks")}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--global-radius)] bg-[var(--primary)] text-white shadow-[var(--global-shadow)] transition hover:bg-[var(--primary-hover)]"
            title="Back to Tasks"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="min-w-0 flex-1">

            <h1 className="text-2xl font-bold text-[var(--app-heading)]">
              Edit Task
            </h1>

            <p className="mt-1 text-sm text-[var(--app-muted)]">
              Update your task information
            </p>

          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex items-center justify-center bg-[var(--primary)] p-2 text-white hover:bg-[var(--primary-hover)] lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>

        </div>

        {/* FORM CARD */}
        <div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* CUSTOMER / DATE / TIME */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

              {/* CUSTOMER */}
              <div>
                <label className={labelClass}>
                  Customer <span className="text-red-500">*</span>
                </label>

                <select
                  name="customer"
                  value={formData.customer}
                  onChange={handleChange}
                  className="global-input"
                  required
                >
                  <option value="">Select Customer</option>
                  <option value="Customer 1">Customer 1</option>
                  <option value="Customer 2">Customer 2</option>
                  <option value="Customer 3">Customer 3</option>
                </select>
              </div>

              {/* ALERT DATE */}
              <div>
                <label className={labelClass}>
                  Alert Date <span className="text-red-500">*</span>
                </label>

                <input
                  type="date"
                  name="alertDate"
                  value={formData.alertDate}
                  onChange={handleChange}
                  className="global-input"
                  required
                />
              </div>

              {/* ALERT TIME */}
              <div>
                <label className={labelClass}>
                  Alert Time <span className="text-red-500">*</span>
                </label>

                <input
                  type="time"
                  name="alertTime"
                  value={formData.alertTime}
                  onChange={handleChange}
                  className="global-input"
                  required
                />
              </div>

            </div>

            {/* STATUS / TYPE */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* STATUS */}
              <div>
                <label className={labelClass}>
                  Status <span className="text-red-500">*</span>
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="global-input"
                  required
                >
                  <option value="">Select Status</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              {/* TYPE */}
              <div>
                <label className={labelClass}>
                  Type <span className="text-red-500">*</span>
                </label>

                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="global-input"
                  required
                >
                  <option value="">Select Type</option>
                  <option value="Call">Call</option>
                  <option value="Meeting">Meeting</option>
                  <option value="Follow Up">Follow Up</option>
                  <option value="Other">Other</option>
                </select>
              </div>

            </div>

            {/* NOTE */}
            <div>
              <label className={labelClass}>
                Note
              </label>

              <textarea
                name="note"
                value={formData.note}
                onChange={handleChange}
                rows={5}
                placeholder="Enter task details..."
                className="global-input resize-y"
              />
            </div>

            {/* BUTTONS */}
            <div className="flex flex-col justify-start gap-3 border-t border-[var(--app-border)] pt-5 sm:flex-row sm:items-center">

              <button
                type="submit"
                disabled={loading}
                className="global-btn inline-flex items-center justify-center gap-2 px-6 py-3 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {loading ? "Updating..." : "Update Task"}
              </button>

            </div>

          </form>
        </div>

      </main>
    </div>
  );
}

export default EditTask;
