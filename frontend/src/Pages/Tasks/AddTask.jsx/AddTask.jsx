import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { ArrowLeft, Menu, Save } from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import { showSuccess } from "../../../components/Toast.jsx";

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

    const newTask = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toISOString(),
    };

    const existingTasks = JSON.parse(localStorage.getItem("tasks") || "[]");

    localStorage.setItem("tasks", JSON.stringify([...existingTasks, newTask]));

    showSuccess("Task added successfully!");
    navigate("/tasks");
  };

  // GLOBAL CSS CLASSES
  const fieldClass = "flex min-w-0 flex-col gap-[7px]";

  const labelClass = "text-sm font-bold text-[var(--text-secondary)]";

  const inputClass = "global-input h-[38px] px-[10px] text-[13px]";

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
        className="page-contentml-[250px] min-h-screen min-w-0 w-[calc(100%-250px)] flex-1 px-[30px] py-[28px] max-[1023px]:ml-0 max-[1023px]:w-full max-[1023px]:px-5 max-[768px]:px-3 max-[768px]:py-4">
       
        {/* HEADER */}
        <div className="mb-6 flex items-center gap-[13px]">
          <button
            type="button"
            className="hidden h-[38px] w-[38px] shrink-0 items-center justify-center border-0 bg-[var(--primary-gradient)] text-white max-[768px]:flex"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>

          <button
            type="button"
            className="flex h-[38px] w-[38px] shrink-0 items-center justify-center border-0 bg-[var(--primary-gradient)] text-white transition-all duration-200 hover:brightness-125"
            onClick={() => navigate(-1)}
            title="Go Back"
          >
            <ArrowLeft size={22} />
          </button>

          <h2 className="relative m-0 pl-[13px] text-[22px] font-extrabold text-[var(--text-primary)] before:absolute before:left-0 before:top-[1px] before:h-[25px] before:w-1 before:bg-[var(--primary)] max-[768px]:text-[18px]">
            Add Task
          </h2>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          {/* CUSTOMER, DATE AND TIME */}
          <div className="mb-6 grid grid-cols-3 gap-[18px] max-[900px]:grid-cols-2 max-[768px]:grid-cols-1 max-[768px]:gap-4">
            <div className={fieldClass}>
              <label className={labelClass}>Customer</label>

              <select
                className={inputClass}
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

            <div className={fieldClass}>
              <label className={labelClass}>Alert Date</label>

              <input
                className={inputClass}
                type="date"
                name="alertDate"
                value={formData.alertDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className={fieldClass}>
              <label className={labelClass}>Alert Time</label>

              <input
                className={inputClass}
                type="time"
                name="alertTime"
                value={formData.alertTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* STATUS */}
          <div
            className={`${fieldClass} mb-[22px] w-[32.5%] max-[900px]:w-[49%] max-[768px]:w-full`}
          >
            <label className={labelClass}>Status</label>

            <select
              className={inputClass}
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
          <div className={`${fieldClass} mb-[22px] w-full`}>
            <label className={labelClass}>Note</label>

            <textarea
              className="global-textarea min-h-[107px] w-full resize-y p-[10px] text-[13px] leading-[1.5]"
              name="note"
              value={formData.note}
              onChange={handleChange}
              rows="4"
              placeholder="Enter note"
            />
          </div>

          {/* TYPE */}
          <div
            className={`${fieldClass} mb-[18px] w-[32.5%] max-[900px]:w-[49%] max-[768px]:w-full`}
          >
            <label className={labelClass}>Type</label>

            <select
              className={inputClass}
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
            className="global-btn min-h-[38px] px-[17px] text-[13px] max-[768px]:w-full"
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
