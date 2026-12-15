import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Upload,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Image,
  Save,
  Menu,
  X,
} from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";
import { showSuccess, showError } from "../../../components/Toast.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";

function AddProduct() {
  const navigate = useNavigate();
  const editorRef = useRef(null);

  const { darkMode } = useTheme();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [image, setImage] = useState("");
  const [imageName, setImageName] = useState("");

  const [formData, setFormData] = useState({
    hsn: "",
    rate: "",
    uom: "",
  });

  // INPUT HANDLER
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

    reader.onloadend = () => {
      setImage(reader.result);
      setImageName(file.name);
    };

    reader.readAsDataURL(file);
  };

  // REMOVE IMAGE
  const removeImage = () => {
    setImage("");
    setImageName("");
  };

  // RICH TEXT EDITOR
  const handleFormat = (command, value = null) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
  };

  // INSERT IMAGE IN DESCRIPTION
  const handleEditorImage = () => {
    const url = window.prompt("Enter image URL:");

    if (url) {
      handleFormat("insertImage", url);
    }
  };

  // SAVE PRODUCT
  const handleSubmit = (e) => {
    e.preventDefault();

    const description = editorRef.current?.innerHTML || "";

    if (!formData.hsn.trim()) {
      showError("Please enter HSN/UOM!");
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

    const newProduct = {
      id: Date.now(),
      image,
      imageName,
      description,
      hsn: formData.hsn.trim(),
      rate: Number(formData.rate),
      uom: formData.uom,
      createdAt: new Date().toISOString(),
    };

    const existingProducts = JSON.parse(
      localStorage.getItem("products") || "[]",
    );

    localStorage.setItem(
      "products",
      JSON.stringify([...existingProducts, newProduct]),
    );

    showSuccess("Product saved successfully!");

    setTimeout(() => {
      navigate("/products");
    }, 700);
  };

  const inputClass = `mt-2 h-11 w-full border px-3 text-sm outline-none focus:border-purple-600 ${
    darkMode
      ? "border-gray-700 bg-[#252538] text-white"
      : "border-gray-300 bg-white text-gray-800"
  }`;

  const labelClass = `text-sm font-semibold ${
    darkMode ? "text-gray-200" : "text-gray-700"
  }`;

  const sectionClass = `border p-5 sm:p-6 ${
    darkMode ? "border-gray-700 bg-[#1b1b2b]" : "border-gray-200 bg-white"
  }`;

  const toolbarButtonClass = `flex h-9 w-9 items-center justify-center border transition ${
    darkMode
      ? "border-gray-700 bg-[#1b1b2b] hover:bg-[#35354d]"
      : "border-gray-200 bg-white hover:bg-gray-100"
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

      {/* NAVBAR */}
      <Navbar onMenuClick={() => setSidebarOpen(true)} />

      {/* MAIN CONTENT */}
      <main className="ml-0 min-h-screen w-full box-border px-4 pb-10 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">
        {/* PAGE HEADER */}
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
            <h1 className="text-xl font-bold sm:text-2xl">Add Product</h1>
            <p
              className={`mt-1 text-sm ${
                darkMode ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Add new product information
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* IMAGE UPLOAD */}
          <section className={sectionClass}>
            <h3 className="mb-5 text-base font-bold">Upload Image</h3>

            <div className="flex flex-col items-start gap-4">
              <label className="flex cursor-pointer items-center gap-2 bg-purple-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-800">
                <Upload size={17} />
                Choose File
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImage}
                />
              </label>

              {image ? (
                <div className="flex flex-wrap items-center gap-4">
                  <img
                    src={image}
                    alt="Product Preview"
                    className="h-28 w-28 border border-gray-300 object-cover"
                  />

                  <div>
                    <p className="mb-2 max-w-xs break-all text-sm">
                      {imageName}
                    </p>

                    <button
                      type="button"
                      onClick={removeImage}
                      className="bg-red-100 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-200"
                    >
                      Remove Image
                    </button>
                  </div>
                </div>
              ) : (
                <p
                  className={`text-sm ${
                    darkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  No image found for this product.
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
              {/* EDITOR TOOLBAR */}
              <div
                className={`flex flex-wrap items-center gap-2 border-b p-3 ${
                  darkMode
                    ? "border-gray-700 bg-[#252538]"
                    : "border-gray-200 bg-gray-50"
                }`}
              >
                <select
                  aria-label="Text style"
                  defaultValue="P"
                  onChange={(e) => handleFormat("formatBlock", e.target.value)}
                  className={`h-9 border px-2 text-sm outline-none ${
                    darkMode
                      ? "border-gray-700 bg-[#1b1b2b] text-white"
                      : "border-gray-300 bg-white text-gray-800"
                  }`}
                >
                  <option value="P">Normal</option>
                  <option value="H1">Heading 1</option>
                  <option value="H2">Heading 2</option>
                  <option value="H3">Heading 3</option>
                </select>

                <button
                  type="button"
                  title="Bold"
                  onClick={() => handleFormat("bold")}
                  className={toolbarButtonClass}
                >
                  <Bold size={17} />
                </button>

                <button
                  type="button"
                  title="Italic"
                  onClick={() => handleFormat("italic")}
                  className={toolbarButtonClass}
                >
                  <Italic size={17} />
                </button>

                <button
                  type="button"
                  title="Underline"
                  onClick={() => handleFormat("underline")}
                  className={toolbarButtonClass}
                >
                  <Underline size={17} />
                </button>

                <button
                  type="button"
                  title="Strikethrough"
                  onClick={() => handleFormat("strikeThrough")}
                  className={toolbarButtonClass}
                >
                  <Strikethrough size={17} />
                </button>

                <button
                  type="button"
                  title="Bullet List"
                  onClick={() => handleFormat("insertUnorderedList")}
                  className={toolbarButtonClass}
                >
                  <List size={18} />
                </button>

                <button
                  type="button"
                  title="Numbered List"
                  onClick={() => handleFormat("insertOrderedList")}
                  className={toolbarButtonClass}
                >
                  <ListOrdered size={18} />
                </button>

                <button
                  type="button"
                  title="Align Left"
                  onClick={() => handleFormat("justifyLeft")}
                  className={toolbarButtonClass}
                >
                  <AlignLeft size={17} />
                </button>

                <button
                  type="button"
                  title="Align Center"
                  onClick={() => handleFormat("justifyCenter")}
                  className={toolbarButtonClass}
                >
                  <AlignCenter size={17} />
                </button>

                <button
                  type="button"
                  title="Align Right"
                  onClick={() => handleFormat("justifyRight")}
                  className={toolbarButtonClass}
                >
                  <AlignRight size={17} />
                </button>

                <button
                  type="button"
                  title="Insert Image"
                  onClick={handleEditorImage}
                  className={toolbarButtonClass}
                >
                  <Image size={17} />
                </button>
              </div>

              {/* EDITOR AREA */}
              <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                role="textbox"
                aria-label="Product Description"
                aria-multiline="true"
                data-placeholder="Enter product description..."
                className={`min-h-[180px] p-4 text-sm outline-none ${
                  darkMode ? "text-white" : "text-gray-800"
                }`}
              />
            </div>
          </section>

          {/* HSN AND RATE */}
          <section className={sectionClass}>
            <h3 className="mb-5 text-base font-bold">Product Details</h3>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="product-hsn" className={labelClass}>
                  HSN/UOM *
                </label>

                <input
                  id="product-hsn"
                  type="text"
                  name="hsn"
                  value={formData.hsn}
                  onChange={handleChange}
                  placeholder="Enter HSN code"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="product-rate" className={labelClass}>
                  Rate *
                </label>

                <input
                  id="product-rate"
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

              <div>
                <label htmlFor="product-uom" className={labelClass}>
                  UOM *
                </label>

                <select
                  id="product-uom"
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

          {/* SAVE BUTTON */}
          <div className="flex justify-start">
            <button
              type="submit"
              className="flex h-11 items-center justify-center gap-2 bg-purple-700 px-7 text-sm font-semibold text-white transition hover:bg-purple-800"
            >
              <Save size={18} />
              Save Product
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default AddProduct;
