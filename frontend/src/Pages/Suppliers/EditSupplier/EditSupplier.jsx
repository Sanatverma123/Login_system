
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ChevronLeft,
  Plus,
  X,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link,
  Image,
  Save,
  Menu,
} from "lucide-react";

import { showSuccess, showError } from "../../../components/Toast.jsx";
import Sidebar from "../../../components/Sidebar/Sidebar";
import "./EditSupplier.css";

function EditSupplier() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [partyNames, setPartyNames] = useState([""]);
  const [phoneNumbers, setPhoneNumbers] = useState([""]);
  const [gstNumber, setGstNumber] = useState("");

  const [supplier, setSupplier] = useState(null);

  const shipEditorRef = useRef(null);
  const billEditorRef = useRef(null);

  // LOAD SUPPLIER DATA
useEffect(() => {
  const suppliers = JSON.parse(
    localStorage.getItem("suppliers") || "[]"
  );

  const existingSupplier = suppliers.find(
    (item) => String(item.id) === String(id)
  );

  if (!existingSupplier) {
    showError("Supplier not found!");
    navigate("/suppliers");
    return;
  }

  setSupplier(existingSupplier);

  setPartyNames(
    existingSupplier.partyNames?.length
      ? existingSupplier.partyNames
      : [""]
  );

  setPhoneNumbers(
    existingSupplier.phoneNumbers?.length
      ? existingSupplier.phoneNumbers
      : [""]
  );

  setGstNumber(existingSupplier.gstNumber || "");
}, [id, navigate]);

// LOAD EDITOR CONTENT AFTER RENDER
useEffect(() => {
  if (!supplier) return;

  if (shipEditorRef.current) {
    shipEditorRef.current.innerHTML =
      supplier.shipToAddress || "";
  }

  if (billEditorRef.current) {
    billEditorRef.current.innerHTML =
      supplier.billFrom || "";
  }
}, [supplier]);

  // PARTY NAME HANDLERS
  const addPartyName = () => {
    setPartyNames((prev) => [...prev, ""]);
  };

  const removePartyName = (index) => {
    setPartyNames((prev) => prev.filter((_, i) => i !== index));
  };

  const updatePartyName = (index, value) => {
    setPartyNames((prev) =>
      prev.map((item, i) => (i === index ? value : item))
    );
  };

  // PHONE NUMBER HANDLERS
  const addPhoneNumber = () => {
    setPhoneNumbers((prev) => [...prev, ""]);
  };

  const removePhoneNumber = (index) => {
    setPhoneNumbers((prev) => prev.filter((_, i) => i !== index));
  };

  const updatePhoneNumber = (index, value) => {
    setPhoneNumbers((prev) =>
      prev.map((item, i) => (i === index ? value : item))
    );
  };

  // RICH TEXT EDITOR
  const handleFormat = (editorRef, command, value = null) => {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
  };

  const handleLink = (editorRef) => {
    const url = window.prompt("Enter URL:");

    if (url) {
      handleFormat(editorRef, "createLink", url);
    }
  };

  const handleEditorImage = (editorRef) => {
    const url = window.prompt("Enter image URL:");

    if (url) {
      handleFormat(editorRef, "insertImage", url);
    }
  };

  // UPDATE SUPPLIER
  const handleSubmit = (e) => {
    e.preventDefault();

    const validNames = partyNames
      .map((name) => name.trim())
      .filter(Boolean);

    const validPhones = phoneNumbers
      .map((phone) => phone.trim())
      .filter(Boolean);

    if (validNames.length === 0) {
      showError("Please enter at least one party name!");
      return;
    }

    const suppliers = JSON.parse(
      localStorage.getItem("suppliers") || "[]"
    );

    const supplierIndex = suppliers.findIndex(
      (item) => String(item.id) === String(id)
    );

    if (supplierIndex === -1) {
      showError("Supplier not found!");
      return;
    }

    const updatedSupplier = {
      ...suppliers[supplierIndex],
      partyNames: validNames,
      phoneNumbers: validPhones,
      gstNumber: gstNumber.trim(),
      shipToAddress: shipEditorRef.current?.innerHTML || "",
      billFrom: billEditorRef.current?.innerHTML || "",
    };

    suppliers[supplierIndex] = updatedSupplier;

    localStorage.setItem("suppliers", JSON.stringify(suppliers));

    showSuccess("Supplier updated successfully!");

    setTimeout(() => {
      navigate("/suppliers");
    }, 700);
  };

  // EDITOR TOOLBAR
  const EditorToolbar = ({ editorRef }) => (
    <div className="supplier-toolbar">
      <select
        aria-label="Text style"
        defaultValue="P"
        onChange={(e) =>
          handleFormat(editorRef, "formatBlock", e.target.value)
        }
      >
        <option value="P">Normal</option>
        <option value="H1">Heading 1</option>
        <option value="H2">Heading 2</option>
        <option value="H3">Heading 3</option>
      </select>

      <button type="button" title="Bold" onClick={() => handleFormat(editorRef, "bold")}>
        <Bold size={15} />
      </button>

      <button type="button" title="Italic" onClick={() => handleFormat(editorRef, "italic")}>
        <Italic size={15} />
      </button>

      <button type="button" title="Underline" onClick={() => handleFormat(editorRef, "underline")}>
        <Underline size={15} />
      </button>

      <button type="button" title="Strikethrough" onClick={() => handleFormat(editorRef, "strikeThrough")}>
        <Strikethrough size={15} />
      </button>

      <button type="button" title="Bullet List" onClick={() => handleFormat(editorRef, "insertUnorderedList")}>
        <List size={16} />
      </button>

      <button type="button" title="Numbered List" onClick={() => handleFormat(editorRef, "insertOrderedList")}>
        <ListOrdered size={16} />
      </button>

      <button type="button" title="Align Left" onClick={() => handleFormat(editorRef, "justifyLeft")}>
        <AlignLeft size={15} />
      </button>

      <button type="button" title="Align Center" onClick={() => handleFormat(editorRef, "justifyCenter")}>
        <AlignCenter size={15} />
      </button>

      <button type="button" title="Align Right" onClick={() => handleFormat(editorRef, "justifyRight")}>
        <AlignRight size={15} />
      </button>

      <button type="button" title="Insert Link" onClick={() => handleLink(editorRef)}>
        <Link size={15} />
      </button>

      <button type="button" title="Insert Image" onClick={() => handleEditorImage(editorRef)}>
        <Image size={15} />
      </button>
    </div>
  );

  return (
    <div className="supplier-layout">
      <Sidebar
        activeMenu="Suppliers"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="supplier-main">
        {/* HEADER */}
        <div className="supplier-heading">
          <button
            type="button"
            className="supplier-mobile-menu"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>

          <button
            type="button"
            className="supplier-back-button"
            onClick={() => navigate(-1)}
            title="Go Back"
          >
            <ChevronLeft size={22} />
          </button>

          <h2>Edit Supplier</h2>
        </div>

        <form onSubmit={handleSubmit}>
          {/* PARTY NAMES */}
          <section className="supplier-repeat-section">
            <div className="supplier-section-heading">
              <label>Name of the Party</label>

              <button
                type="button"
                className="supplier-add-button"
                onClick={addPartyName}
              >
                <Plus size={15} />
                Add Name
              </button>
            </div>

            <div className="supplier-repeat-list">
              {partyNames.map((name, index) => (
                <div className="supplier-repeat-row" key={index}>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) =>
                      updatePartyName(index, e.target.value)
                    }
                    placeholder={`Enter name ${index + 1}`}
                  />

                  <button
                    type="button"
                    className="supplier-remove-button"
                    onClick={() => removePartyName(index)}
                    disabled={partyNames.length === 1}
                    aria-label="Remove party name"
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* PHONE NUMBERS */}
          <section className="supplier-repeat-section">
            <div className="supplier-section-heading">
              <label>Phone Numbers</label>

              <button
                type="button"
                className="supplier-add-button"
                onClick={addPhoneNumber}
              >
                <Plus size={15} />
                Add Phone
              </button>
            </div>

            <div className="supplier-repeat-list">
              {phoneNumbers.map((phone, index) => (
                <div className="supplier-repeat-row" key={index}>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) =>
                      updatePhoneNumber(index, e.target.value)
                    }
                    placeholder={`Enter phone number ${index + 1}`}
                  />

                  <button
                    type="button"
                    className="supplier-remove-button"
                    onClick={() => removePhoneNumber(index)}
                    disabled={phoneNumbers.length === 1}
                    aria-label="Remove phone number"
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* GST NUMBER */}
          <div className="supplier-gst-group">
            <label htmlFor="supplier-gst">GST Number</label>

            <input
              id="supplier-gst"
              type="text"
              value={gstNumber}
              onChange={(e) =>
                setGstNumber(e.target.value.toUpperCase())
              }
              placeholder="Enter GST Number"
            />
          </div>

          {/* SHIP TO ADDRESS */}
          <section className="supplier-editor-section">
            <label className="supplier-field-label">
              Ship To Address
            </label>

            <div className="supplier-editor">
              <EditorToolbar editorRef={shipEditorRef} />

              <div
                ref={shipEditorRef}
                className="supplier-editor-input supplier-ship-editor"
                contentEditable
                suppressContentEditableWarning
                role="textbox"
                aria-label="Ship To Address"
                aria-multiline="true"
              />
            </div>
          </section>

          {/* BILL FROM */}
          <section className="supplier-editor-section">
            <label className="supplier-field-label">
              Bill From
            </label>

            <div className="supplier-editor">
              <EditorToolbar editorRef={billEditorRef} />

              <div
                ref={billEditorRef}
                className="supplier-editor-input supplier-bill-editor"
                contentEditable
                suppressContentEditableWarning
                role="textbox"
                aria-label="Bill From"
                aria-multiline="true"
                data-placeholder="Enter bill to address"
              />
            </div>
          </section>

          {/* SUBMIT */}
          <button
            type="submit"
            className="supplier-submit-button"
            disabled={!supplier}
          >
            <Save size={17} />
            Update Supplier
          </button>
        </form>
      </main>
    </div>
  );
}

export default EditSupplier;
