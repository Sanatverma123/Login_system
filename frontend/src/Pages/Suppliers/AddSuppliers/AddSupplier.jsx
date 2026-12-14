
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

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

import { showSuccess, showError } from "../../../components/Toast.jsx";
import Sidebar from "../../../components/Sidebar/Sidebar.jsx";

function AddSupplier() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [partyNames, setPartyNames] = useState([""]);
  const [phoneNumbers, setPhoneNumbers] = useState([""]);
  const [gstNumber, setGstNumber] = useState("");

  const shipEditorRef = useRef(null);
  const billEditorRef = useRef(null);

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

  // SAVE SUPPLIER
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

    const newSupplier = {
      id: Date.now(),
      partyNames: validNames,
      phoneNumbers: validPhones,
      gstNumber: gstNumber.trim(),
      shipToAddress: shipEditorRef.current?.innerHTML || "",
      billFrom: billEditorRef.current?.innerHTML || "",
      createdAt: new Date().toISOString(),
    };

    const existingSuppliers = JSON.parse(
      localStorage.getItem("suppliers") || "[]"
    );

    localStorage.setItem(
      "suppliers",
      JSON.stringify([...existingSuppliers, newSupplier])
    );

    showSuccess("Supplier added successfully!");

    navigate("/suppliers");
  };

  // GLOBAL TAILWIND CLASSES
  const fieldLabel =
    "mb-[7px] block text-[13px] font-semibold text-[var(--text-secondary)]";

  const inputClass =
    "global-input h-[34px] px-[9px] py-0 text-xs";

  // EDITOR TOOLBAR
  const EditorToolbar = ({ editorRef }) => {
    const toolbarButton =
      "flex h-[25px] w-[25px] shrink-0 items-center justify-center border-0 bg-transparent text-[var(--text-secondary)] transition-colors hover:bg-[var(--primary-light)] hover:text-[var(--primary-hover)]";

    return (
      <div className="flex min-h-[34px] flex-wrap items-center gap-[3px] border-b border-[var(--border-color)] bg-[var(--bg-tertiary)] px-[7px] py-[3px] max-[420px]:gap-px max-[420px]:px-[3px]">

        <select
          aria-label="Text style"
          defaultValue="P"
          onChange={(e) =>
            handleFormat(editorRef, "formatBlock", e.target.value)
          }
          className="mr-[3px] h-6 w-[75px] cursor-pointer border-0 bg-transparent text-[11px] text-[var(--text-primary)] outline-none"
        >
          <option value="P">Normal</option>
          <option value="H1">Heading 1</option>
          <option value="H2">Heading 2</option>
          <option value="H3">Heading 3</option>
        </select>

        <button type="button" title="Bold" className={toolbarButton}
          onClick={() => handleFormat(editorRef, "bold")}>
          <Bold size={15} />
        </button>

        <button type="button" title="Italic" className={toolbarButton}
          onClick={() => handleFormat(editorRef, "italic")}>
          <Italic size={15} />
        </button>

        <button type="button" title="Underline" className={toolbarButton}
          onClick={() => handleFormat(editorRef, "underline")}>
          <Underline size={15} />
        </button>

        <button type="button" title="Strikethrough" className={toolbarButton}
          onClick={() => handleFormat(editorRef, "strikeThrough")}>
          <Strikethrough size={15} />
        </button>

        <button type="button" title="Bullet List" className={toolbarButton}
          onClick={() => handleFormat(editorRef, "insertUnorderedList")}>
          <List size={16} />
        </button>

        <button type="button" title="Numbered List" className={toolbarButton}
          onClick={() => handleFormat(editorRef, "insertOrderedList")}>
          <ListOrdered size={16} />
        </button>

        <button type="button" title="Align Left" className={toolbarButton}
          onClick={() => handleFormat(editorRef, "justifyLeft")}>
          <AlignLeft size={15} />
        </button>

        <button type="button" title="Align Center" className={toolbarButton}
          onClick={() => handleFormat(editorRef, "justifyCenter")}>
          <AlignCenter size={15} />
        </button>

        <button type="button" title="Align Right" className={toolbarButton}
          onClick={() => handleFormat(editorRef, "justifyRight")}>
          <AlignRight size={15} />
        </button>

        <button type="button" title="Insert Link" className={toolbarButton}
          onClick={() => handleLink(editorRef)}>
          <Link size={15} />
        </button>

        <button type="button" title="Insert Image" className={toolbarButton}
          onClick={() => handleEditorImage(editorRef)}>
          <Image size={15} />
        </button>

      </div>
    );
  };

  return (
    <div className="page-container flex min-h-screen w-full overflow-x-hidden">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Suppliers"
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* MAIN CONTENT */}
      <main
        className="
          page-content
          ml-[260px]
          min-h-screen
          min-w-0
          w-[calc(100%-260px)]
          flex-1
          px-[30px]
          py-[28px]
          max-[900px]:px-4
          max-[900px]:py-5
          max-[768px]:ml-0
          max-[768px]:w-full
          max-[768px]:px-3
          max-[768px]:pb-[25px]
          max-[768px]:pt-4
        "
      >

        {/* HEADER */}
        <div className="mb-6 flex items-center gap-[13px]">

          <button
            type="button"
            className="hidden h-[38px] w-[38px] shrink-0 items-center justify-center border-0 bg-[var(--primary-gradient)] text-white transition-all hover:brightness-125 max-[768px]:flex"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>

          <button
            type="button"
            className="flex h-[38px] w-[38px] shrink-0 items-center justify-center border-0 bg-[var(--primary)] text-white transition-all hover:bg-[var(--primary-hover)] max-[768px]:h-8 max-[768px]:w-8"
            onClick={() => navigate(-1)}
            title="Go Back"
          >
            <ArrowLeft size={22} />
          </button>

          <h2 className="relative m-0 pl-[13px] text-[22px] font-extrabold text-[var(--text-primary)] before:absolute before:left-0 before:top-[1px] before:h-[25px] before:w-1 before:bg-[var(--primary)] max-[768px]:text-[18px]">
            Add Supplier
          </h2>

        </div>

        <form onSubmit={handleSubmit}>

          {/* PARTY NAMES */}
          <section className="mb-[27px] w-full border border-[var(--border-color)] bg-[var(--card-bg)] p-[11px] shadow-[var(--shadow-md)] transition-colors">

            <div className="mb-[9px] flex items-center justify-between gap-3 max-[420px]:items-start">

              <label className="text-sm font-bold text-[var(--text-secondary)] max-[420px]:pt-[7px]">
                Name of the Party
              </label>

              <button
                type="button"
                onClick={addPartyName}
                className="inline-flex min-h-[30px] items-center justify-center gap-[5px] border-0 bg-[var(--primary-gradient)] px-[14px] text-[13px] font-bold text-white shadow-[var(--shadow-sm)] transition-all hover:brightness-110 max-[420px]:px-[9px] max-[420px]:text-xs"
              >
                <Plus size={15} />
                Add Name
              </button>

            </div>

            <div className="flex flex-col gap-[7px]">

              {partyNames.map((name, index) => (
                <div
                  className="flex items-center gap-[7px] border border-[var(--border-color)] bg-[var(--input-bg)] p-[5px]"
                  key={index}
                >
                  <input
                    type="text"
                    value={name}
                    onChange={(e) =>
                      updatePartyName(index, e.target.value)
                    }
                    placeholder={`Enter name ${index + 1}`}
                    className="h-[30px] min-w-0 flex-1 border border-[var(--input-border)] bg-[var(--input-bg)] px-[9px] text-xs text-[var(--input-text)] outline-none placeholder:text-[var(--input-placeholder)] focus:border-[var(--primary)]"
                  />

                  <button
                    type="button"
                    onClick={() => removePartyName(index)}
                    disabled={partyNames.length === 1}
                    aria-label="Remove party name"
                    className="flex h-[22px] w-[22px] shrink-0 items-center justify-center border-0 bg-[var(--danger-bg)] text-[var(--danger)] transition-opacity hover:opacity-75 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}

            </div>
          </section>

          {/* PHONE NUMBERS */}
          <section className="mb-[27px] w-full border border-[var(--border-color)] bg-[var(--card-bg)] p-[11px] shadow-[var(--shadow-md)] transition-colors">

            <div className="mb-[9px] flex items-center justify-between gap-3 max-[420px]:items-start">

              <label className="text-sm font-bold text-[var(--text-secondary)] max-[420px]:pt-[7px]">
                Phone Numbers
              </label>

              <button
                type="button"
                onClick={addPhoneNumber}
                className="inline-flex min-h-[30px] items-center justify-center gap-[5px] border-0 bg-[var(--primary-gradient)] px-[14px] text-[13px] font-bold text-white shadow-[var(--shadow-sm)] transition-all hover:brightness-110 max-[420px]:px-[9px] max-[420px]:text-xs"
              >
                <Plus size={15} />
                Add Phone
              </button>

            </div>

            <div className="flex flex-col gap-[7px]">

              {phoneNumbers.map((phone, index) => (
                <div
                  className="flex items-center gap-[7px] border border-[var(--border-color)] bg-[var(--input-bg)] p-[5px]"
                  key={index}
                >
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) =>
                      updatePhoneNumber(index, e.target.value)
                    }
                    placeholder={`Enter phone number ${index + 1}`}
                    className="h-[30px] min-w-0 flex-1 border border-[var(--input-border)] bg-[var(--input-bg)] px-[9px] text-xs text-[var(--input-text)] outline-none placeholder:text-[var(--input-placeholder)] focus:border-[var(--primary)]"
                  />

                  <button
                    type="button"
                    onClick={() => removePhoneNumber(index)}
                    disabled={phoneNumbers.length === 1}
                    aria-label="Remove phone number"
                    className="flex h-[22px] w-[22px] shrink-0 items-center justify-center border-0 bg-[var(--danger-bg)] text-[var(--danger)] transition-opacity hover:opacity-75 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}

            </div>
          </section>

          {/* GST NUMBER */}
          <div className="mb-[14px] mt-[-15px] flex w-full max-w-[465px] flex-col gap-[6px] max-[768px]:mt-0 max-[768px]:max-w-full">

            <label htmlFor="supplier-gst" className={fieldLabel}>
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
              className={inputClass}
            />

          </div>

          {/* SHIP TO ADDRESS */}
          <section className="mb-3 w-full">

            <label className="mb-[5px] block text-[13px] font-semibold text-[var(--text-secondary)]">
              Ship To Address
            </label>

            <div className="w-full border border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--text-primary)] transition-colors">

              <EditorToolbar editorRef={shipEditorRef} />

              <div
                ref={shipEditorRef}
                contentEditable
                suppressContentEditableWarning
                role="textbox"
                aria-label="Ship To Address"
                aria-multiline="true"
                data-placeholder="Enter ship to address"
                className="min-h-[107px] w-full overflow-wrap-anywhere bg-[var(--card-bg)] p-[10px] text-xs leading-[1.5] text-[var(--text-primary)] outline-none [&_img]:h-auto [&_img]:max-w-full"
              />

            </div>
          </section>

          {/* BILL FROM */}
          <section className="mb-3 w-full">

            <label className="mb-[5px] block text-[13px] font-semibold text-[var(--text-secondary)]">
              Bill From
            </label>

            <div className="w-full border border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--text-primary)] transition-colors">

              <EditorToolbar editorRef={billEditorRef} />

              <div
                ref={billEditorRef}
                contentEditable
                suppressContentEditableWarning
                role="textbox"
                aria-label="Bill From"
                aria-multiline="true"
                data-placeholder="Enter bill to address"
                className="min-h-[29px] w-full overflow-wrap-anywhere bg-[var(--card-bg)] p-[10px] text-xs leading-[1.5] text-[var(--text-primary)] outline-none empty:before:italic empty:before:text-[var(--text-muted)] empty:before:content-[attr(data-placeholder)] [&_img]:h-auto [&_img]:max-w-full"
              />

            </div>
          </section>

          {/* SUBMIT */}
          <button
            type="submit"
            className="global-btn min-h-[38px] px-[17px] text-[13px] shadow-[var(--shadow-sm)] hover:-translate-y-px max-[768px]:w-full"
          >
            <Save size={17} />
            Add Supplier
          </button>

        </form>
      </main>
    </div>
  );
}

export default AddSupplier;
