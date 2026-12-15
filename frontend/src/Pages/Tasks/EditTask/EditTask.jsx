import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save, Menu } from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";
import { showSuccess, showError } from "../../../components/Toast.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";

function EditTask() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { darkMode } = useTheme();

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

  useEffect(() => {
    try {
      const savedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");

      const existingTask = savedTasks.find(
        (task) => String(task.id) === String(id),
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

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const savedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");

      const taskExists = savedTasks.some(
        (task) => String(task.id) === String(id),
      );

      if (!taskExists) {
        showError("Task not found!");
        setLoading(false);
        return;
      }

      const updatedTasks = savedTasks.map((task) =>
        String(task.id) === String(id) ? { ...task, ...formData } : task,
      );

      localStorage.setItem("tasks", JSON.stringify(updatedTasks));

      showSuccess("Task updated successfully!");
      navigate("/tasks");
    } catch (error) {
      console.error("Error updating task:", error);
      showError("Unable to update task!");
      setLoading(false);
    }
  };

  const inputClass = `
    w-full border px-4 py-3 text-sm outline-none transition
    focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20
    ${
      darkMode
        ? "border-gray-700 bg-gray-800 text-white placeholder-gray-400"
        : "border-gray-300 bg-white text-gray-800 placeholder-gray-400"
    }
  `;

  const labelClass = `
    mb-2 block text-sm font-semibold
    ${darkMode ? "text-gray-200" : "text-gray-700"}
  `;

  const cardClass = darkMode
    ? "border-gray-700 bg-gray-900"
    : "border-gray-200 bg-white";

  const textClass = darkMode ? "text-white" : "text-gray-800";

  const mutedClass = darkMode ? "text-gray-400" : "text-gray-500";

  const primaryButton =
    "flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-800 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:brightness-125 disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <div
      className={`flex min-h-screen w-full overflow-x-hidden ${
        darkMode ? "bg-gray-950" : "bg-gray-50"
      }`}
    >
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
        <div
          className={`mb-7 flex items-center gap-3 border-b pb-5 ${
            darkMode ? "border-gray-700" : "border-gray-200"
          }`}
        >
          <button
            type="button"
            onClick={() => navigate("/tasks")}
            className="flex h-10 w-10 shrink-0 items-center justify-center bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-800 text-white shadow-md transition hover:brightness-125"
            title="Back to Tasks"
          >
            <ArrowLeft size={22} />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className={`text-2xl font-bold ${textClass}`}>Edit Task</h1>

            <p className={`mt-1 text-sm ${mutedClass}`}>
              Update your task information
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex items-center justify-center bg-gradient-to-r from-indigo-700 to-purple-700 p-2 text-white lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>
        </div>

        {/* FORM CARD */}
        <div
          className={`w-full border p-4 shadow-sm sm:p-6 lg:p-8 ${cardClass}`}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* CUSTOMER / DATE / TIME */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              <div>
                <label className={labelClass}>
                  Customer <span className="text-red-500">*</span>
                </label>

                <select
                  name="customer"
                  value={formData.customer}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="">Select Customer</option>
                  <option value="Customer 1">Customer 1</option>
                  <option value="Customer 2">Customer 2</option>
                  <option value="Customer 3">Customer 3</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Alert Date <span className="text-red-500">*</span>
                </label>

                <input
                  type="date"
                  name="alertDate"
                  value={formData.alertDate}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>
                  Alert Time <span className="text-red-500">*</span>
                </label>

                <input
                  type="time"
                  name="alertTime"
                  value={formData.alertTime}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>
            </div>

            {/* STATUS / TYPE */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Status <span className="text-red-500">*</span>
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className={inputClass}
                  required
                >
                  <option value="">Select Status</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  Type <span className="text-red-500">*</span>
                </label>

                <select
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className={inputClass}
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
              <label className={labelClass}>Note</label>

              <textarea
                name="note"
                value={formData.note}
                onChange={handleChange}
                rows={5}
                placeholder="Enter task details..."
                className={`${inputClass} resize-y`}
              />
            </div>

            {/* BUTTONS */}
            <div
              className={`flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-start ${
                darkMode ? "border-gray-700" : "border-gray-200"
              }`}
            >
              <button
                type="submit"
                disabled={loading}
                className={primaryButton}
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
