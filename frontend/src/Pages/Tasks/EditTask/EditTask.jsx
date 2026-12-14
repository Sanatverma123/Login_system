
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Save,
  Menu,
} from "lucide-react";

import {
  showSuccess,
  showError,
} from "../../../components/Toast.jsx";

import Sidebar from "../../../components/Sidebar/Sidebar";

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

  // REUSABLE INPUT CLASSES
  const fieldClass = `
    min-h-[46px]
    w-full
    border
    border-[var(--input-border)]
    bg-[var(--input-bg)]
    px-3.5
    py-3
    text-sm
    text-[var(--input-text)]
    outline-none
    transition-all
    duration-200
    focus:border-purple-500
    focus:ring-1
    focus:ring-purple-500/20
  `;

  const labelClass = `
    text-sm
    font-semibold
    text-[var(--text-secondary)]
  `;

  return (
    <div className="page-container flex min-h-screen w-full overflow-x-hidden">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Tasks"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* MAIN CONTENT */}
      <main
        className="
          page-content
          ml-[250px]
          min-h-screen
          min-w-0
          flex-1
          p-7
          transition-colors
          duration-300
          max-[1023px]:ml-0
          max-[768px]:p-5
          max-[480px]:p-[15px]
        "
      >

        {/* HEADER */}
        <div className="mb-[30px] flex items-center gap-3.5 max-[480px]:mb-6 max-[480px]:gap-2">

          {/* MOBILE MENU */}
          <button
            type="button"
            className="
              hidden
              h-[42px]
              w-[42px]
              shrink-0
              items-center
              justify-center
              border
              border-[var(--border-color)]
              bg-[var(--card-bg)]
              text-[var(--text-primary)]
              transition-all
              hover:border-purple-500
              hover:text-purple-500
              max-[1023px]:flex
            "
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>

          {/* BACK BUTTON */}
          <button
            type="button"
            className="
              flex
              h-[42px]
              w-[42px]
              shrink-0
              items-center
              justify-center
              border
              border-[var(--border-color)]
              bg-[var(--card-bg)]
              text-[var(--text-primary)]
              transition-all
              hover:border-purple-500
              hover:bg-[var(--primary)]
              hover:text-white
            "
            onClick={() => navigate(-1)}
            title="Go Back"
          >
            <ArrowLeft size={22} />
          </button>

          <h2 className="m-0 text-[25px] font-bold text-[var(--text-primary)] max-[768px]:text-[21px] max-[480px]:text-[19px]">
            Edit Task
          </h2>

        </div>

        {/* EDIT TASK FORM */}
        <form onSubmit={handleSubmit}>

          {/* CUSTOMER, DATE AND TIME */}
          <div className="
            mb-6
            grid
            grid-cols-3
            gap-[22px]
            max-[1024px]:grid-cols-2
            max-[768px]:grid-cols-1
            max-[768px]:gap-0
          ">

            {/* CUSTOMER */}
            <div className="mb-[22px] flex flex-col gap-[9px]">

              <label className={labelClass}>
                Customer
              </label>

              <select
                name="customer"
                value={formData.customer}
                onChange={handleChange}
                required
                className={fieldClass + " cursor-pointer"}
              >
                <option value="">Select Customer</option>
                <option value="Customer 1">Customer 1</option>
                <option value="Customer 2">Customer 2</option>
                <option value="Customer 3">Customer 3</option>
              </select>

            </div>

            {/* ALERT DATE */}
            <div className="mb-[22px] flex flex-col gap-[9px]">

              <label className={labelClass}>
                Alert Date
              </label>

              <input
                type="date"
                name="alertDate"
                value={formData.alertDate}
                onChange={handleChange}
                required
                className={fieldClass}
              />

            </div>

            {/* ALERT TIME */}
            <div className="mb-[22px] flex flex-col gap-[9px]">

              <label className={labelClass}>
                Alert Time
              </label>

              <input
                type="time"
                name="alertTime"
                value={formData.alertTime}
                onChange={handleChange}
                required
                className={fieldClass}
              />

            </div>

          </div>

          {/* STATUS */}
          <div className="mb-[22px] flex max-w-[420px] flex-col gap-[9px] max-[768px]:max-w-full">

            <label className={labelClass}>
              Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
              className={fieldClass + " cursor-pointer"}
            >
              <option value="">Select Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

          </div>

          {/* NOTE */}
          <div className="mb-[22px] flex w-full flex-col gap-[9px]">

            <label className={labelClass}>
              Note
            </label>

            <textarea
              name="note"
              value={formData.note}
              onChange={handleChange}
              rows="4"
              placeholder="Enter note"
              className="
                min-h-[120px]
                w-full
                resize-y
                border
                border-[var(--input-border)]
                bg-[var(--input-bg)]
                px-3.5
                py-3
                text-sm
                text-[var(--input-text)]
                outline-none
                transition-all
                duration-200
                placeholder:text-[var(--input-placeholder)]
                focus:border-purple-500
                focus:ring-1
                focus:ring-purple-500/20
              "
            />

          </div>

          {/* TYPE */}
          <div className="mb-[22px] mt-[5px] flex max-w-[420px] flex-col gap-[9px] max-[768px]:max-w-full">

            <label className={labelClass}>
              Type
            </label>

            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
              className={fieldClass + " cursor-pointer"}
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
            disabled={!task}
            className="
              inline-flex
              min-h-[46px]
              items-center
              justify-center
              gap-[9px]
              bg-[var(--primary)]
              px-6
              text-sm
              font-semibold
              text-white
              transition-all
              duration-200
              hover:bg-[var(--primary-hover)]
              hover:shadow-[var(--shadow-md)]
              disabled:cursor-not-allowed
              disabled:opacity-50
              max-[480px]:w-full
            "
            style={{
              background: "var(--primary-gradient)",
            }}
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
