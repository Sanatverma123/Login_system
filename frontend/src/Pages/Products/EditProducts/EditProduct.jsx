import RHFForm from "../../../components/common/RHFForm.jsx";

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

import {
  showSuccess,
  showError,
} from "../../../components/Toast.jsx";

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();
  const descriptionRef = useRef(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [image, setImage] = useState("");
  const [imageName, setImageName] = useState("");

  const [formData, setFormData] = useState({
    productName: "",
    hsn: "",
    rate: "",
    uom: "",
  });

  // LOAD PRODUCT
  useEffect(() => {
    try {
      const products = JSON.parse(
        localStorage.getItem("products") || "[]"
      );

      const product = products.find(
        (item) => String(item.id) === String(id)
      );

      if (!product) {
        showError("Product not found!");
        navigate("/products");
        return;
      }

      setFormData({
        productName: product.productName || product.name || "",
        hsn: product.hsn || "",
        rate: product.rate ?? "",
        uom: product.uom || "",
      });

      setImage(product.image || "");
      setImageName(product.imageName || "");

      if (descriptionRef.current) {
        descriptionRef.current.innerHTML =
          product.description || "";
      }
    } catch (error) {
      console.error("Product load error:", error);
      showError("Unable to load product!");
      navigate("/products");
    }
  }, [id, navigate]);

  // HANDLE INPUT CHANGES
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

  // REMOVE IMAGE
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

    try {
      const products = JSON.parse(
        localStorage.getItem("products") || "[]"
      );

      const productIndex = products.findIndex(
        (item) => String(item.id) === String(id)
      );

      if (productIndex === -1) {
        showError("Product not found!");
        return;
      }

      products[productIndex] = {
        ...products[productIndex],
        productName: formData.productName.trim(),
        name: formData.productName.trim(),
        image,
        imageName,
        description: descriptionRef.current?.innerHTML || "",
        hsn: formData.hsn.trim(),
        rate: Number(formData.rate),
        uom: formData.uom,
        updatedAt: new Date().toISOString(),
      };

      localStorage.setItem(
        "products",
        JSON.stringify(products)
      );

      showSuccess("Product updated successfully!");

      setTimeout(() => {
        navigate("/products");
      }, 700);
    } catch (error) {
      console.error("Product update error:", error);
      showError("Unable to update product!");
    }
  };

  // GLOBAL STYLES
  const inputClass = `
    mt-2 h-11 w-full
    rounded-[var(--global-radius)]
    border border-[var(--app-border)]
    bg-[var(--app-input)]
    px-3 text-sm
    text-[var(--app-heading)]
    outline-none transition
    placeholder:text-[var(--app-muted)]
    focus:border-[var(--primary)]
    focus:ring-2 focus:ring-[var(--primary)]/10
  `;

  const labelClass = `
    text-sm font-semibold text-[var(--app-heading)]
  `;

  const sectionClass = `
    global-card w-full p-5 sm:p-6
    shadow-[var(--global-shadow)]
  `;

  const iconButtonClass = `
    flex h-9 w-9 items-center justify-center
    rounded-[var(--global-radius)]
    border border-[var(--app-border)]
    bg-[var(--app-surface-soft)]
    text-[var(--app-heading)]
    transition hover:bg-[var(--app-border)]
  `;

  const primaryButtonClass = `
    inline-flex h-11 items-center justify-center gap-2
    rounded-[var(--global-radius)]
    bg-[var(--primary)]
    px-7 text-sm font-semibold text-white
    shadow-[var(--global-shadow)]
    transition hover:bg-[var(--primary-hover)]
  `;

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

      {/* MAIN */}
      <main className="ml-0 min-h-screen w-full min-w-0 box-border px-4 pb-10 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">

        {/* HEADING */}
        <div className="mb-6 flex items-center gap-3">

          {/* BACK BUTTON */}
          <button
            type="button"
            onClick={() => navigate(-1)}
            title="Go Back"
            className="flex h-10 w-10 items-center justify-center rounded-[var(--global-radius)] bg-[var(--primary)] text-white shadow-[var(--global-shadow)] transition hover:bg-[var(--primary-hover)]"
          >
            <ArrowLeft size={22} />
          </button>

          {/* DIVIDER */}
          <div className="h-9 w-px bg-[var(--app-border)]" />

          {/* TITLE */}
          <div>
            <h1 className="text-xl font-bold text-[var(--app-heading)] sm:text-2xl">
              Edit Product
            </h1>

            <p className="mt-1 text-sm text-[var(--app-muted)]">
              Update your product information
            </p>
          </div>

        </div>

        {/* FORM */}
        <RHFForm onSubmit={handleSave} className="flex flex-col gap-5">

          {/* PRODUCT IMAGE */}
          <section className={sectionClass}>
            <h3 className="mb-5 text-base font-bold text-[var(--app-heading)]">
              Product Image
            </h3>

            <div className="flex flex-col items-start gap-4">

              {image ? (
                <div className="relative">

                  <img
                    src={image}
                    alt="Product preview"
                    className="h-36 w-36 rounded-[var(--global-radius)] border border-[var(--app-border)] object-cover"
                  />

                  <button
                    type="button"
                    onClick={removeImage}
                    title="Remove Image"
                    className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-[var(--global-radius)] bg-red-600 text-white transition hover:bg-red-700"
                  >
                    <X size={16} />
                  </button>

                </div>
              ) : (
                <label className="flex h-36 w-full max-w-xs cursor-pointer flex-col items-center justify-center gap-3 rounded-[var(--global-radius)] border border-dashed border-[var(--app-border)] bg-[var(--app-surface-soft)] text-[var(--app-muted)] transition hover:border-[var(--primary)]">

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
                <label className={primaryButtonClass}>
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
                <p className="text-sm text-[var(--app-muted)]">
                  {imageName}
                </p>
              )}

            </div>
          </section>

          {/* DESCRIPTION */}
          <section className={sectionClass}>
            <h3 className="mb-5 text-base font-bold text-[var(--app-heading)]">
              Product Description
            </h3>

            <div className="overflow-hidden rounded-[var(--global-radius)] border border-[var(--app-border)]">

              {/* TOOLBAR */}
              <div className="flex flex-wrap items-center gap-2 border-b border-[var(--app-border)] bg-[var(--app-surface-soft)] p-3">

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
                    className={iconButtonClass}
                    title={command}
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
                className="min-h-[150px] bg-[var(--app-input)] p-4 text-sm text-[var(--app-heading)] outline-none"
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
                <label htmlFor="edit-product-name" className={labelClass}>
                  Product Name *
                </label>
                <input
                  id="edit-product-name"
                  type="text"
                  name="productName"
                  value={formData.productName}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  className={inputClass}
                  required
                />
              </div>

              {/* HSN */}
              <div>
                <label className={labelClass}>
                  HSN Code *
                </label>

                <input
                  type="text"
                  name="hsn"
                  value={formData.hsn}
                  onChange={handleChange}
                  placeholder="Enter HSN code"
                  className={inputClass}
                  required />
              </div>

              {/* RATE */}
              <div>
                <label className={labelClass}>
                  Rate *
                </label>

                <input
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

              {/* UOM */}
              <div>
                <label className={labelClass}>
                  Unit of Measurement *
                </label>

                <select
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

          {/* FORM ACTIONS */}
          <div className="flex justify-start gap-3">
            <button
              type="submit"
              className={primaryButtonClass}
            >
              Save Changes
            </button>
          </div>

        </RHFForm>
      </main>
    </div>
  );
}

export default EditProduct;
