
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Menu,
  ClipboardList,
  Save,
} from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import { showSuccess } from "../../../components/Toast.jsx";
import "./AddTask.css";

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

  // HANDLE CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SAVE TASK
  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toISOString(),
    };

    const existingTasks = JSON.parse(
      localStorage.getItem("tasks") || "[]"
    );

    localStorage.setItem(
      "tasks",
      JSON.stringify([...existingTasks, newTask])
    );

    showSuccess("Task added successfully!");

    navigate("/tasks");
  };

  return (
    <div className="task-layout">

      {/* SIDEBAR */}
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

          <h2>Add Task</h2>

        </div>

        <form onSubmit={handleSubmit}>

          {/* FIRST ROW */}
          <div className="task-form-grid">

            {/* CUSTOMER */}
            <div className="task-form-field">
              <label>Customer</label>

              <select
                name="customer"
                value={formData.customer}
                onChange={handleChange}
                required
              >
                <option value=""></option>
                <option value="Customer 1">Customer 1</option>
                <option value="Customer 2">Customer 2</option>
                <option value="Customer 3">Customer 3</option>
              </select>
            </div>

            {/* ALERT DATE */}
            <div className="task-form-field">
              <label>Alert Date</label>

              <input
                type="date"
                name="alertDate"
                value={formData.alertDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* ALERT TIME */}
            <div className="task-form-field">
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
          <div className="task-form-field task-form-small">
            <label>Status</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value=""></option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {/* NOTE */}
          <div className="task-form-field task-form-note">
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
          <div className="task-form-field task-form-small task-form-type">
            <label>Type</label>

            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value=""></option>
              <option value="Call">Call</option>
              <option value="Meeting">Meeting</option>
              <option value="Follow Up">Follow Up</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="task-submit-button"
          >
            <Save size={17} />
            Add Task
          </button>

        </form>

      </main>
    </div>
  );
}

export default AddTask;
