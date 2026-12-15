import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Menu,
  Upload,
  X,
  Bold,
  Italic,
  Underline,
  List,
} from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";
import { showSuccess, showError } from "../../../components/Toast.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();
  const descriptionRef = useRef(null);

  const { darkMode } = useTheme();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [image, setImage] = useState("");
  const [imageName, setImageName] = useState("");

  const [formData, setFormData] = useState({
    hsn: "",
    rate: "",
    uom: "",
  });

  useEffect(() => {
    const products = JSON.parse(localStorage.getItem("products") || "[]");

    const product = products.find((item) => String(item.id) === String(id));

    if (!product) {
      showError("Product not found!");
      navigate("/products");
      return;
    }

    setFormData({
      hsn: product.hsn || "",
      rate: product.rate ?? "",
      uom: product.uom || "",
    });

    setImage(product.image || "");
    setImageName(product.imageName || "");

    if (descriptionRef.current) {
      descriptionRef.current.innerHTML = product.description || "";
    }
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // IMAGE UPLOAD
  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showError("Please select a valid image!");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result);
      setImageName(file.name);
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImage("");
    setImageName("");
  };

  // TEXT FORMATTING
  const formatText = (command) => {
    descriptionRef.current?.focus();
    document.execCommand(command, false, null);
  };

  // SAVE PRODUCT
  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.hsn.trim()) {
      showError("Please enter HSN code!");
      return;
    }

    if (formData.rate === "" || Number(formData.rate) < 0) {
      showError("Please enter a valid rate!");
      return;
    }

    if (!formData.uom) {
      showError("Please select UOM!");
      return;
    }

    const products = JSON.parse(localStorage.getItem("products") || "[]");

    const productIndex = products.findIndex(
      (item) => String(item.id) === String(id),
    );

    if (productIndex === -1) {
      showError("Product not found!");
      return;
    }

    products[productIndex] = {
      ...products[productIndex],
      image,
      imageName,
      description: descriptionRef.current?.innerHTML || "",
      hsn: formData.hsn.trim(),
      rate: Number(formData.rate),
      uom: formData.uom,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem("products", JSON.stringify(products));

    showSuccess("Product updated successfully!");

    setTimeout(() => {
      navigate("/products");
    }, 700);
  };

  const inputClass = `mt-2 h-11 w-full border px-3 text-sm outline-none transition focus:border-purple-600 ${
    darkMode
      ? "border-gray-700 bg-[#252538] text-white placeholder-gray-500"
      : "border-gray-300 bg-white text-gray-800 placeholder-gray-400"
  }`;

  const labelClass = `text-sm font-semibold ${
    darkMode ? "text-gray-200" : "text-gray-700"
  }`;

  const sectionClass = `border p-5 sm:p-6 ${
    darkMode ? "border-gray-700 bg-[#1b1b2b]" : "border-gray-200 bg-white"
  }`;

  return (
    <div
      className={`min-h-screen w-full ${
        darkMode ? "bg-[#11111f] text-white" : "bg-[#f5f6fa] text-gray-900"
      }`}
    >
      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Products"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <Navbar onMenuClick={() => setSidebarOpen(true)} />

      {/* MAIN */}
      <main className="ml-0 min-h-screen w-full box-border px-4 pb-10 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">
        {/* HEADING */}
        <div className="mb-6 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className={`flex h-10 w-10 items-center justify-center border lg:hidden ${
              darkMode
                ? "border-gray-700 bg-[#252538]"
                : "border-gray-300 bg-white"
            }`}
          >
            <Menu size={20} />
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            title="Go Back"
            className="flex h-10 w-10 items-center justify-center border border-purple-700 bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-800 text-white shadow-md transition-all duration-300 hover:from-purple-800 hover:via-violet-800 hover:to-indigo-800 hover:shadow-lg active:scale-95"
          >
            <ArrowLeft size={22} />
          </button>
          <div
            className={`h-9 w-px ${darkMode ? "bg-gray-700" : "bg-gray-300"}`}
          />

          <div>
            <h1 className="text-xl font-bold sm:text-2xl">Edit Product</h1>
            <p
              className={`mt-1 text-sm ${
                darkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Update your product information
            </p>
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={handleSave} className="flex flex-col gap-5">
          {/* PRODUCT IMAGE */}
          <section className={sectionClass}>
            <h3 className="mb-5 text-base font-bold">Product Image</h3>

            <div className="flex flex-col items-start gap-4">
              {image ? (
                <div className="relative">
                  <img
                    src={image}
                    alt="Product preview"
                    className="h-36 w-36 border border-gray-300 object-cover"
                  />

                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center bg-red-600 text-white"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <label
                  className={`flex h-36 w-full max-w-xs cursor-pointer flex-col items-center justify-center gap-3 border border-dashed ${
                    darkMode
                      ? "border-gray-600 bg-[#252538] text-gray-300 hover:bg-[#303047]"
                      : "border-gray-300 bg-gray-50 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <Upload size={25} />
                  <span className="text-sm font-semibold">
                    Upload Product Image
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    hidden
                  />
                </label>
              )}

              {image && (
                <label className="flex cursor-pointer items-center gap-2 bg-purple-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-800">
                  <Upload size={16} />
                  Change Image
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    hidden
                  />
                </label>
              )}

              {imageName && (
                <p
                  className={`text-sm ${
                    darkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {imageName}
                </p>
              )}
            </div>
          </section>

          {/* DESCRIPTION */}
          <section className={sectionClass}>
            <h3 className="mb-5 text-base font-bold">Product Description</h3>

            <div
              className={`overflow-hidden border ${
                darkMode ? "border-gray-700" : "border-gray-300"
              }`}
            >
              {/* TOOLBAR */}
              <div
                className={`flex flex-wrap items-center gap-2 border-b p-3 ${
                  darkMode
                    ? "border-gray-700 bg-[#252538]"
                    : "border-gray-200 bg-gray-50"
                }`}
              >
                {[
                  { command: "bold", Icon: Bold },
                  { command: "italic", Icon: Italic },
                  { command: "underline", Icon: Underline },
                  { command: "insertUnorderedList", Icon: List },
                ].map(({ command, Icon }) => (
                  <button
                    key={command}
                    type="button"
                    onClick={() => formatText(command)}
                    className={`flex h-9 w-9 items-center justify-center border ${
                      darkMode
                        ? "border-gray-700 bg-[#1b1b2b] hover:bg-[#35354d]"
                        : "border-gray-200 bg-white hover:bg-gray-100"
                    }`}
                  >
                    <Icon size={17} />
                  </button>
                ))}
              </div>

              {/* EDITOR */}
              <div
                ref={descriptionRef}
                contentEditable
                suppressContentEditableWarning
                data-placeholder="Enter product description..."
                className={`min-h-[150px] p-4 text-sm outline-none ${
                  darkMode ? "text-white" : "text-gray-800"
                }`}
              />
            </div>
          </section>

          {/* PRODUCT DETAILS */}
          <section className={sectionClass}>
            <h3 className="mb-5 text-base font-bold">Product Details</h3>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* HSN */}
              <div>
                <label className={labelClass}>HSN Code *</label>

                <input
                  type="text"
                  name="hsn"
                  value={formData.hsn}
                  onChange={handleChange}
                  placeholder="Enter HSN code"
                  className={inputClass}
                />
              </div>

              {/* RATE */}
              <div>
                <label className={labelClass}>Rate *</label>

                <input
                  type="number"
                  name="rate"
                  min="0"
                  step="0.01"
                  value={formData.rate}
                  onChange={handleChange}
                  placeholder="Enter product rate"
                  className={inputClass}
                />
              </div>

              {/* UOM */}
              <div>
                <label className={labelClass}>Unit of Measurement *</label>

                <select
                  name="uom"
                  value={formData.uom}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select UOM</option>
                  <option value="PCS">PCS</option>
                  <option value="KG">KG</option>
                  <option value="LTR">LTR</option>
                  <option value="MTR">MTR</option>
                  <option value="BOX">BOX</option>
                  <option value="SET">SET</option>
                  <option value="NOS">NOS</option>
                </select>
              </div>
            </div>
          </section>

          {/* FORM ACTIONS */}
          <div className="flex justify-start gap-3">
            <button
              type="submit"
              className="flex h-11 items-center justify-center bg-purple-700 px-7 text-sm font-semibold text-white transition hover:bg-purple-800"
            >
              Save Changes
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default EditProduct;
