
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
import { showSuccess, showError } from "../../../components/Toast.jsx";
import "./EditProduct.css";

function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();
  const descriptionRef = useRef(null);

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
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showError("Please select a valid image!");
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

  const formatText = (command) => {
    descriptionRef.current?.focus();
    document.execCommand(command, false, null);
  };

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
      (item) => String(item.id) === String(id)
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

  return (
    <div className="edit-product-layout">
      <Sidebar
        activeMenu="Products"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="edit-product-main">
        <div className="edit-product-heading">
          <button
            className="edit-product-menu"
            onClick={() => setSidebarOpen(true)}
            type="button"
          >
            <Menu size={22} />
          </button>

          <button
            type="button"
            className="edit-product-back"
            onClick={() => navigate("/products")}
          >
            <ArrowLeft size={18} />
          </button>
           <div className="add-customer-header-divider"></div>
          <h1>Edit Product</h1>
          <p>Update your product information</p>
        </div>

        <form className="edit-product-card" onSubmit={handleSave}>
          <div className="edit-product-section">
            <h3>Product Image</h3>

            <div className="edit-product-upload-area">
              {image ? (
                <div className="edit-product-image-preview">
                  <img src={image} alt="Product preview" />
                  <button type="button" onClick={removeImage}>
                    <X size={17} />
                  </button>
                </div>
              ) : (
                <label className="edit-product-upload-button">
                  <Upload size={22} />
                  <span>Upload Product Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    hidden
                  />
                </label>
              )}

              {image && (
                <label className="edit-product-change-image">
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
                <p className="edit-product-image-name">{imageName}</p>
              )}
            </div>
          </div>

          <div className="edit-product-section">
            <h3>Product Description</h3>

            <div className="edit-product-editor">
              <div className="edit-product-toolbar">
                <button type="button" onClick={() => formatText("bold")}>
                  <Bold size={17} />
                </button>
                <button type="button" onClick={() => formatText("italic")}>
                  <Italic size={17} />
                </button>
                <button type="button" onClick={() => formatText("underline")}>
                  <Underline size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => formatText("insertUnorderedList")}
                >
                  <List size={17} />
                </button>
              </div>

              <div
                ref={descriptionRef}
                className="edit-product-description"
                contentEditable
                suppressContentEditableWarning
                data-placeholder="Enter product description..."
              />
            </div>
          </div>

          <div className="edit-product-section">
            <h3>Product Details</h3>

            <div className="edit-product-form-grid">
              <div className="edit-product-field">
                <label>HSN Code *</label>
                <input
                  type="text"
                  name="hsn"
                  value={formData.hsn}
                  onChange={handleChange}
                  placeholder="Enter HSN code"
                />
              </div>

              <div className="edit-product-field">
                <label>Rate *</label>
                <input
                  type="number"
                  name="rate"
                  min="0"
                  step="0.01"
                  value={formData.rate}
                  onChange={handleChange}
                  placeholder="Enter product rate"
                />
              </div>

              <div className="edit-product-field">
                <label>Unit of Measurement *</label>
                <select
                  name="uom"
                  value={formData.uom}
                  onChange={handleChange}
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
          </div>

          <div className="edit-product-form-actions">

            <button type="submit" className="edit-product-save">
              Save Changes
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default EditProduct;
