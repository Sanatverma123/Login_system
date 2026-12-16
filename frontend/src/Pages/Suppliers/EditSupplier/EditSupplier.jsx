
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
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

import {
  showSuccess,
  showError,
} from "../../../components/Toast.jsx";

import Navbar from "../../../components/Navbar/Navbar.jsx";
import Sidebar from "../../../components/Sidebar/Sidebar.jsx";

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

  // GLOBAL CSS CLASSES
  const textClass = "text-[var(--app-heading)]";
  const mutedClass = "text-[var(--app-muted)]";
  const borderClass = "border-[var(--app-border)]";

  const inputClass = "global-input";

  const sectionClass = "global-card p-5 sm:p-6";

  const primaryButton =
    "global-btn inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm";

  const toolbarButton =
    "flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--app-border)] bg-[var(--app-surface)] text-[var(--app-heading)] transition-colors hover:bg-purple-700 hover:text-white";

  // LOAD SUPPLIER DATA
  useEffect(() => {
    try {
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
    } catch {
      showError("Unable to load supplier data!");
      navigate("/suppliers");
    }
  }, [id, navigate]);

  // LOAD EDITOR CONTENT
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
    setPartyNames((prev) =>
      prev.filter((_, i) => i !== index)
    );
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
    setPhoneNumbers((prev) =>
      prev.filter((_, i) => i !== index)
    );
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

    let suppliers = [];

    try {
      suppliers = JSON.parse(
        localStorage.getItem("suppliers") || "[]"
      );
    } catch {
      showError("Unable to read supplier data!");
      return;
    }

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

    try {
      localStorage.setItem(
        "suppliers",
        JSON.stringify(suppliers)
      );

      showSuccess("Supplier updated successfully!");

      setTimeout(() => {
        navigate("/suppliers");
      }, 700);
    } catch {
      showError("Unable to update supplier!");
    }
  };

  // EDITOR TOOLBAR
  const EditorToolbar = ({ editorRef }) => {
    return (
      <div className={`flex flex-wrap items-center gap-1 border-b bg-[var(--app-surface-soft)] p-2 ${borderClass}`}>

        <select
          aria-label="Text style"
          defaultValue="P"
          onChange={(e) =>
            handleFormat(editorRef, "formatBlock", e.target.value)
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
          className={toolbarButton}
          onClick={() => handleFormat(editorRef, "bold")}
        >
          <Bold size={15} />
        </button>

        <button
          type="button"
          title="Italic"
          className={toolbarButton}
          onClick={() => handleFormat(editorRef, "italic")}
        >
          <Italic size={15} />
        </button>

        <button
          type="button"
          title="Underline"
          className={toolbarButton}
          onClick={() => handleFormat(editorRef, "underline")}
        >
          <Underline size={15} />
        </button>

        <button
          type="button"
          title="Strikethrough"
          className={toolbarButton}
          onClick={() => handleFormat(editorRef, "strikeThrough")}
        >
          <Strikethrough size={15} />
        </button>

        <button
          type="button"
          title="Bullet List"
          className={toolbarButton}
          onClick={() =>
            handleFormat(editorRef, "insertUnorderedList")
          }
        >
          <List size={16} />
        </button>

        <button
          type="button"
          title="Numbered List"
          className={toolbarButton}
          onClick={() =>
            handleFormat(editorRef, "insertOrderedList")
          }
        >
          <ListOrdered size={16} />
        </button>

        <button
          type="button"
          title="Align Left"
          className={toolbarButton}
          onClick={() => handleFormat(editorRef, "justifyLeft")}
        >
          <AlignLeft size={15} />
        </button>

        <button
          type="button"
          title="Align Center"
          className={toolbarButton}
          onClick={() => handleFormat(editorRef, "justifyCenter")}
        >
          <AlignCenter size={15} />
        </button>

        <button
          type="button"
          title="Align Right"
          className={toolbarButton}
          onClick={() => handleFormat(editorRef, "justifyRight")}
        >
          <AlignRight size={15} />
        </button>

        <button
          type="button"
          title="Insert Link"
          className={toolbarButton}
          onClick={() => handleLink(editorRef)}
        >
          <Link size={15} />
        </button>

        <button
          type="button"
          title="Insert Image"
          className={toolbarButton}
          onClick={() => handleEditorImage(editorRef)}
        >
          <Image size={15} />
        </button>

      </div>
    );
  };

  // EDITOR INPUT CLASSES
  const editorClass =
    "min-h-[150px] w-full bg-[var(--app-input)] p-4 text-sm text-[var(--app-heading)] outline-none";

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[var(--app-bg)] text-[var(--app-heading)] transition-colors duration-300">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Suppliers"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* NAVBAR */}
      <Navbar onMenuClick={() => setSidebarOpen(true)} />

      {/* MAIN CONTENT */}
      <main className="ml-0 min-h-screen w-full min-w-0 flex-1 box-border px-4 pb-10 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">

        {/* HEADER */}
        <div className="mb-7 flex items-center gap-3">

          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
            className="flex shrink-0 items-center justify-center border border-[var(--app-border)] bg-[var(--app-surface)] p-2 text-[var(--app-heading)] lg:hidden"
          >
            <Menu size={20} />
          </button>

          <button
            type="button"
            onClick={() => navigate("/suppliers")}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--global-radius)] bg-[var(--primary)] text-white shadow-[var(--global-shadow)] transition hover:bg-[var(--primary-hover)]"
            title="Back to Suppliers"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className={`text-2xl font-bold sm:text-[26px] ${textClass}`}>
              Edit Supplier
            </h1>

            <p className={`mt-1 text-sm ${mutedClass}`}>
              Update your supplier information
            </p>
          </div>
        </div>

        {!supplier ? (
          <div className={`global-card p-8 text-center ${mutedClass}`}>
            Loading supplier details...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* PARTY NAMES */}
            <section className={sectionClass}>

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <label className={`text-base font-bold ${textClass}`}>
                  Name of the Party
                </label>

                <button
                  type="button"
                  className={primaryButton}
                  onClick={addPartyName}
                >
                  <Plus size={16} />
                  Add Name
                </button>

              </div>

              <div className="space-y-3">
                {partyNames.map((name, index) => (
                  <div className="flex items-center gap-2" key={index}>

                    <input
                      type="text"
                      value={name}
                      onChange={(e) =>
                        updatePartyName(index, e.target.value)
                      }
                      placeholder={`Enter name ${index + 1}`}
                      className={`${inputClass} min-w-0 flex-1`}
                    />

                    <button
                      type="button"
                      className="flex h-10 w-10 shrink-0 items-center justify-center border border-red-500/20 bg-red-500/10 text-red-500 transition-colors hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                      onClick={() => removePartyName(index)}
                      disabled={partyNames.length === 1}
                      aria-label="Remove party name"
                    >
                      <X size={16} />
                    </button>

                  </div>
                ))}
              </div>
            </section>

            {/* PHONE NUMBERS */}
            <section className={sectionClass}>

              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                <label className={`text-base font-bold ${textClass}`}>
                  Phone Numbers
                </label>

                <button
                  type="button"
                  className={primaryButton}
                  onClick={addPhoneNumber}
                >
                  <Plus size={16} />
                  Add Phone
                </button>

              </div>

              <div className="space-y-3">
                {phoneNumbers.map((phone, index) => (
                  <div className="flex items-center gap-2" key={index}>

                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) =>
                        updatePhoneNumber(index, e.target.value)
                      }
                      placeholder={`Enter phone number ${index + 1}`}
                      className={`${inputClass} min-w-0 flex-1`}
                    />

                    <button
                      type="button"
                      className="flex h-10 w-10 shrink-0 items-center justify-center border border-red-500/20 bg-red-500/10 text-red-500 transition-colors hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                      onClick={() => removePhoneNumber(index)}
                      disabled={phoneNumbers.length === 1}
                      aria-label="Remove phone number"
                    >
                      <X size={16} />
                    </button>

                  </div>
                ))}
              </div>
            </section>

            {/* GST NUMBER */}
            <section className={sectionClass}>

              <label
                htmlFor="supplier-gst"
                className={`mb-3 block text-base font-bold ${textClass}`}
              >
                GST Number
              </label>

              <input
                id="supplier-gst"
                type="text"
                value={gstNumber}
                onChange={(e) =>
                  setGstNumber(e.target.value.toUpperCase())
                }
                placeholder="Enter GST Number"
                className={`${inputClass} uppercase`}
              />

            </section>

            {/* SHIP TO ADDRESS */}
            <section className={sectionClass}>

              <label className={`mb-3 block text-base font-bold ${textClass}`}>
                Ship To Address
              </label>

              <div className={`global-card overflow-hidden ${borderClass}`}>

                <EditorToolbar editorRef={shipEditorRef} />

                <div
                  ref={shipEditorRef}
                  className={editorClass}
                  contentEditable
                  suppressContentEditableWarning
                  role="textbox"
                  aria-label="Ship To Address"
                  aria-multiline="true"
                />

              </div>
            </section>

            {/* BILL FROM */}
            <section className={sectionClass}>

              <label className={`mb-3 block text-base font-bold ${textClass}`}>
                Bill From
              </label>

              <div className={`global-card overflow-hidden ${borderClass}`}>

                <EditorToolbar editorRef={billEditorRef} />

                <div
                  ref={billEditorRef}
                  className={editorClass}
                  contentEditable
                  suppressContentEditableWarning
                  role="textbox"
                  aria-label="Bill From"
                  aria-multiline="true"
                />

              </div>
            </section>

            {/* UPDATE BUTTON */}
            <div className="flex justify-start">

              <button
                type="submit"
                className={`${primaryButton} min-h-12 px-6`}
                disabled={!supplier}
              >
                <Save size={18} />
                Update Supplier
              </button>

            </div>

          </form>
        )}
      </main>
    </div>
  );
}

export default EditSupplier;
