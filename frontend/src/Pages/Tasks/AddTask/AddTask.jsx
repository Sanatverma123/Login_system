
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  Menu,
  Save,
} from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";
import {
  showSuccess,
  showError,
} from "../../../components/Toast.jsx";

function AddTask() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [formData, setFormData] = useState({
    customer: "",
    alertDate: "",
    alertTime: "",
    status: "",
    note: "",
    type: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      const existingTasks = JSON.parse(
        localStorage.getItem("tasks") || "[]"
      );

      if (!Array.isArray(existingTasks)) {
        throw new Error("Invalid tasks data");
      }

      const newTask = {
        id: Date.now(),
        ...formData,
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        "tasks",
        JSON.stringify([...existingTasks, newTask])
      );

      showSuccess("Task added successfully!");
      navigate("/tasks");
    } catch (error) {
      console.error("Error adding task:", error);
      showError("Unable to add task!");
    }
  };

  return (
    <div
      className="flex min-h-screen w-full overflow-x-hidden"
      style={{
        background: "var(--app-bg)",
        color: "var(--app-heading)",
      }}
    >
      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Tasks"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* NAVBAR */}
      <Navbar onMenuClick={() => setSidebarOpen(true)} />

      {/* MAIN CONTENT */}
      <main className="ml-0 min-h-screen w-full min-w-0 flex-1 box-border px-4 pb-10 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">

        {/* HEADER */}
        <div
          className="mb-7 flex items-center gap-3 border-b pb-5"
          style={{ borderColor: "var(--app-border)" }}
        >
          <button
            type="button"
            onClick={() => navigate("/tasks")}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--global-radius)] bg-[var(--primary)] text-white shadow-[var(--global-shadow)] transition hover:bg-[var(--primary-hover)]"
            title="Back to Tasks"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="min-w-0 flex-1">
            <h1
              className="text-2xl font-bold"
              style={{ color: "var(--app-heading)" }}
            >
              Add Task
            </h1>

            <p
              className="mt-1 text-sm"
              style={{ color: "var(--app-muted)" }}
            >
              Create and manage a new task
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="global-btn flex items-center justify-center p-2 lg:hidden"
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
                <label className="mb-2 block text-sm font-semibold">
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
                <label className="mb-2 block text-sm font-semibold">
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
                <label className="mb-2 block text-sm font-semibold">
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
                <label className="mb-2 block text-sm font-semibold">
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
                <label className="mb-2 block text-sm font-semibold">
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
              <label className="mb-2 block text-sm font-semibold">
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
            <div
              className="flex flex-col gap-3 border-t pt-5 sm:flex-row sm:justify-start"
              style={{ borderColor: "var(--app-border)" }}
            >
              <button
                type="submit"
                className="global-btn flex items-center justify-center gap-2 px-7"
              >
                <Save size={17} />
                Add Task
              </button>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}

export default AddTask;
