import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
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
} from "lucide-react";

import "./AddProduct.css";
import Sidebar from "../../../components/Sidebar/Sidebar";

function AddProduct() {
  const navigate = useNavigate();
  const editorRef = useRef(null);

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
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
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
      alert("Please enter HSN/UOM.");
      return;
    }

    if (!formData.rate || Number(formData.rate) < 0) {
      alert("Please enter a valid rate.");
      return;
    }

    if (!formData.uom) {
      alert("Please select UOM.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      image,
      imageName,
      description,
      hsn: formData.hsn,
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

    alert("Product saved successfully!");

    navigate("/products");
  };

  return (
    <div className="product-layout">
      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Products"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* MAIN CONTENT */}
      <main className="product-main">
        {/* PAGE HEADER */}
        <div className="product-page-heading">
          <button
            type="button"
            className="product-back-button"
            onClick={() => navigate(-1)}
            title="Go Back"
          >
            <ChevronLeft size={23} />
          </button>
          
          <h2>Add Product</h2>
        </div>

        <form onSubmit={handleSubmit}>
          {/* IMAGE UPLOAD */}
          <section className="product-upload-section">
            <label className="product-section-label">Upload Image</label>

            <label className="product-upload-button">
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
              <div className="product-image-preview">
                <img src={image} alt="Product Preview" />

                <div>
                  <p>{imageName}</p>

                  <button type="button" onClick={removeImage}>
                    Remove Image
                  </button>
                </div>
              </div>
            ) : (
              <p className="product-no-image">
                No image found for this product.
              </p>
            )}
          </section>

          {/* DESCRIPTION */}
          <section className="product-description-section">
            <label className="product-section-label">Description</label>

            <div className="product-editor">
              {/* EDITOR TOOLBAR */}
              <div className="product-toolbar">
                <select
                  aria-label="Text style"
                  defaultValue="P"
                  onChange={(e) => handleFormat("formatBlock", e.target.value)}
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
                >
                  <Bold size={17} />
                </button>

                <button
                  type="button"
                  title="Italic"
                  onClick={() => handleFormat("italic")}
                >
                  <Italic size={17} />
                </button>

                <button
                  type="button"
                  title="Underline"
                  onClick={() => handleFormat("underline")}
                >
                  <Underline size={17} />
                </button>

                <button
                  type="button"
                  title="Strikethrough"
                  onClick={() => handleFormat("strikeThrough")}
                >
                  <Strikethrough size={17} />
                </button>

                <button
                  type="button"
                  title="Bullet List"
                  onClick={() => handleFormat("insertUnorderedList")}
                >
                  <List size={18} />
                </button>

                <button
                  type="button"
                  title="Numbered List"
                  onClick={() => handleFormat("insertOrderedList")}
                >
                  <ListOrdered size={18} />
                </button>

                <button
                  type="button"
                  title="Align Left"
                  onClick={() => handleFormat("justifyLeft")}
                >
                  <AlignLeft size={17} />
                </button>

                <button
                  type="button"
                  title="Align Center"
                  onClick={() => handleFormat("justifyCenter")}
                >
                  <AlignCenter size={17} />
                </button>

                <button
                  type="button"
                  title="Align Right"
                  onClick={() => handleFormat("justifyRight")}
                >
                  <AlignRight size={17} />
                </button>

                <button
                  type="button"
                  title="Insert Image"
                  onClick={handleEditorImage}
                >
                  <Image size={17} />
                </button>
              </div>

              {/* EDITOR AREA */}
              <div
                ref={editorRef}
                className="product-description-input"
                contentEditable
                suppressContentEditableWarning
                role="textbox"
                aria-label="Product Description"
                aria-multiline="true"
              />
            </div>
          </section>

          {/* HSN AND RATE */}
          <section className="product-form-row">
            <div className="product-form-group">
              <label htmlFor="product-hsn">HSN/UOM</label>

              <input
                id="product-hsn"
                type="text"
                name="hsn"
                value={formData.hsn}
                onChange={handleChange}
                placeholder=""
              />
            </div>

            <div className="product-form-group">
              <label htmlFor="product-rate">Rate</label>

              <input
                id="product-rate"
                type="number"
                name="rate"
                min="0"
                step="0.01"
                value={formData.rate}
                onChange={handleChange}
                placeholder=""
              />
            </div>
          </section>

          {/* UOM */}
          <section className="product-uom-group">
            <label htmlFor="product-uom">UOM</label>

            <select
              id="product-uom"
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
          </section>

          {/* SAVE BUTTON */}

          <button type="submit" className="product-save-button">
            <Save size={18} />
            Save Product
          </button>
        </form>
      </main>
    </div>
  );
}

export default AddProduct;
