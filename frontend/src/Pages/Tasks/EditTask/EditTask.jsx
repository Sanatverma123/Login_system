
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Save,
  Menu,
} from "lucide-react";

import { showSuccess, showError } from "../../../components/Toast.jsx";
import Sidebar from "../../../components/Sidebar/Sidebar";
import "./EditTask.css";

function EditTask() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [task, setTask] = useState(null);

  const [formData, setFormData] = useState({
    customer: "",
    alertDate: "",
    alertTime: "",
    status: "",
    note: "",
    type: "",
  });

  // LOAD TASK DATA
  useEffect(() => {
    const savedTasks = JSON.parse(
      localStorage.getItem("tasks") || "[]"
    );

    const existingTask = savedTasks.find(
      (item) => String(item.id) === String(id)
    );

    if (!existingTask) {
      showError("Task not found!");
      navigate("/tasks");
      return;
    }

    setTask(existingTask);

    setFormData({
      customer: existingTask.customer || "",
      alertDate: existingTask.alertDate || "",
      alertTime: existingTask.alertTime || "",
      status: existingTask.status || "",
      note: existingTask.note || "",
      type: existingTask.type || "",
    });
  }, [id, navigate]);

  // HANDLE INPUT CHANGE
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

    const savedTasks = JSON.parse(
      localStorage.getItem("tasks") || "[]"
    );

    const taskIndex = savedTasks.findIndex(
      (item) => String(item.id) === String(id)
    );

    if (taskIndex === -1) {
      showError("Task not found!");
      return;
    }

    const updatedTask = {
      ...savedTasks[taskIndex],
      ...formData,
    };

    savedTasks[taskIndex] = updatedTask;

    localStorage.setItem(
      "tasks",
      JSON.stringify(savedTasks)
    );

    showSuccess("Task updated successfully!");

    setTimeout(() => {
      navigate("/tasks");
    }, 700);
  };

  return (
    <div className="task-layout">

      <Sidebar
        activeMenu="Tasks"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="task-main">

        {/* HEADER */}
        <div className="task-heading">

          <button
            type="button"
            className="task-mobile-menu"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>

          <button
            type="button"
            className="task-back-button"
            onClick={() => navigate(-1)}
            title="Go Back"
          >
            <ArrowLeft size={22} />
          </button>

          <h2>Edit Task</h2>
        </div>

        <form onSubmit={handleSubmit}>

          {/* CUSTOMER, DATE AND TIME */}
          <div className="task-grid">

            <div className="task-field">
              <label>Customer</label>

              <select
                name="customer"
                value={formData.customer}
                onChange={handleChange}
                required
              >
                <option value="">Select Customer</option>
                <option value="Customer 1">Customer 1</option>
                <option value="Customer 2">Customer 2</option>
                <option value="Customer 3">Customer 3</option>
              </select>
            </div>

            <div className="task-field">
              <label>Alert Date</label>

              <input
                type="date"
                name="alertDate"
                value={formData.alertDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="task-field">
              <label>Alert Time</label>

              <input
                type="time"
                name="alertTime"
                value={formData.alertTime}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {/* STATUS */}
          <div className="task-field task-small-field">
            <label>Status</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="">Select Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* NOTE */}
          <div className="task-field task-note-field">
            <label>Note</label>

            <textarea
              name="note"
              value={formData.note}
              onChange={handleChange}
              rows="4"
              placeholder="Enter note"
            />
          </div>

          {/* TYPE */}
          <div className="task-field task-small-field task-type-field">
            <label>Type</label>

            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="">Select Type</option>
              <option value="Call">Call</option>
              <option value="Meeting">Meeting</option>
              <option value="Follow Up">Follow Up</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* UPDATE BUTTON */}
          <button
            type="submit"
            className="task-submit-button"
            disabled={!task}
          >
            <Save size={17} />
            Update Task
          </button>

        </form>
      </main>
    </div>
  );
}

export default EditTask;
