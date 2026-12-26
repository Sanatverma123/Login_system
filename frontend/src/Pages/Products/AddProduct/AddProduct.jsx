import RHFForm from "../../../components/common/RHFForm.jsx";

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
} from "lucide-react";

import Sidebar from "../../../components/Sidebar/Sidebar.jsx";
import Navbar from "../../../components/Navbar/Navbar.jsx";
import {
  showSuccess,
  showError,
} from "../../../components/Toast.jsx";

function AddProduct() {
  const navigate = useNavigate();
  const editorRef = useRef(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [image, setImage] = useState("");
  const [imageName, setImageName] = useState("");

  const [formData, setFormData] = useState({
    productName: "",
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

    if (!formData.productName.trim()) {
      showError("Please enter product name!");
      return;
    }

    if (!formData.hsn.trim()) {
      showError("Please enter HSN code!");
      return;
    }

    if (
      formData.rate === "" ||
      !Number.isFinite(Number(formData.rate)) ||
      Number(formData.rate) < 0
    ) {
      showError("Please enter a valid rate!");
      return;
    }

    if (!formData.uom) {
      showError("Please select UOM!");
      return;
    }

    const newProduct = {
      id: Date.now(),
      productName: formData.productName.trim(),
      name: formData.productName.trim(),
      image,
      imageName,
      description,
      hsn: formData.hsn.trim(),
      rate: Number(formData.rate),
      uom: formData.uom,
      createdAt: new Date().toISOString(),
    };

    try {
      const parsedProducts = JSON.parse(
        localStorage.getItem("products") || "[]"
      );
      const existingProducts = Array.isArray(parsedProducts)
        ? parsedProducts
        : Array.isArray(parsedProducts?.products)
          ? parsedProducts.products
          : [];

      localStorage.setItem(
        "products",
        JSON.stringify([...existingProducts, newProduct])
      );

      showSuccess("Product saved successfully!");

      setTimeout(() => {
        navigate("/products");
      }, 700);
    } catch (error) {
      showError("Unable to save product!");
    }
  };

  // GLOBAL CSS CLASSES
  const inputClass =
    "global-input mt-2";

  const labelClass =
    "text-sm font-semibold text-[var(--app-heading)]";

  const sectionClass =
    "global-card p-5 sm:p-6";

  const toolbarButtonClass =
    "flex h-9 w-9 items-center justify-center border border-[var(--app-border)] bg-[var(--app-surface)] text-[var(--app-heading)] transition hover:bg-[var(--app-surface-soft)]";

  return (
    <div className="min-h-screen w-full bg-[var(--app-bg)] text-[var(--app-heading)] transition-colors duration-300">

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
            onClick={() => navigate(-1)}
            title="Go Back"
            className="flex h-10 w-10 items-center justify-center rounded-[var(--global-radius)] bg-[var(--primary)] text-white shadow-[var(--global-shadow)] transition hover:bg-[var(--primary-hover)]"
          >
            <ArrowLeft size={22} />
          </button>

          <div className="h-9 w-px bg-[var(--app-border)]" />

          <div>
            <h1 className="text-xl font-bold text-[var(--app-heading)] sm:text-2xl">
              Add Product
            </h1>

            <p className="mt-1 text-sm text-[var(--app-muted)]">
              Add new product information
            </p>
          </div>
        </div>

        <RHFForm onSubmit={handleSubmit} className="flex flex-col gap-5">

          {/* IMAGE UPLOAD */}
          <section className={sectionClass}>

            <h3 className="mb-5 text-base font-bold text-[var(--app-heading)]">
              Upload Image
            </h3>

            <div className="flex flex-col items-start gap-4">

              <label className="global-btn flex cursor-pointer items-center gap-2 px-5 py-3 text-sm">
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
                    className="h-28 w-28 border border-[var(--app-border)] object-cover"
                  />

                  <div>
                    <p className="mb-2 max-w-xs break-all text-sm text-[var(--app-heading)]">
                      {imageName}
                    </p>

                    <button
                      type="button"
                      onClick={removeImage}
                      className="border border-red-300 bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                    >
                      Remove Image
                    </button>
                  </div>

                </div>
              ) : (
                <p className="text-sm text-[var(--app-muted)]">
                  No image found for this product.
                </p>
              )}

            </div>
          </section>

          {/* DESCRIPTION */}
          <section className={sectionClass}>

            <h3 className="mb-5 text-base font-bold text-[var(--app-heading)]">
              Product Description
            </h3>

            <div className="overflow-hidden border border-[var(--app-border)]">

              {/* EDITOR TOOLBAR */}
              <div className="flex flex-wrap items-center gap-2 border-b border-[var(--app-border)] bg-[var(--app-surface-soft)] p-3">

                <select
                  aria-label="Text style"
                  defaultValue="P"
                  onChange={(e) =>
                    handleFormat("formatBlock", e.target.value)
                  }
                  className="global-input h-9 w-auto min-w-[110px] py-1 text-sm"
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
                className="min-h-[180px] bg-[var(--app-input)] p-4 text-sm text-[var(--app-heading)] outline-none"
              />

            </div>
          </section>

          {/* PRODUCT DETAILS */}
          <section className={sectionClass}>

            <h3 className="mb-5 text-base font-bold text-[var(--app-heading)]">
              Product Details
            </h3>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <div className="md:col-span-2">
                <label htmlFor="product-name" className={labelClass}>
                  Product Name *
                </label>

                <input
                  id="product-name"
                  type="text"
                  name="productName"
                  value={formData.productName}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  className={inputClass}
                  required
                />
              </div>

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
                  required />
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
                  required />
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
                 required>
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
              className="global-btn flex h-11 items-center justify-center gap-2 px-7 text-sm"
            >
              <Save size={18} />
              Save Product
            </button>

          </div>

        </RHFForm>
      </main>
    </div>
  );
}

export default AddProduct;
