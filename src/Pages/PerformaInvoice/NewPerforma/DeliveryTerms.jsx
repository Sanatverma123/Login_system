
import { useEffect } from "react";

import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Link,
  AlignLeft,
} from "lucide-react";

export default function DeliveryTerms({
  editorRef,
  formData,
  setFormData,
}) {
  // LOAD EXISTING TERMS
  useEffect(() => {
    if (
      editorRef?.current &&
      editorRef.current.innerHTML !==
        (formData.termsOfDelivery || "")
    ) {
      editorRef.current.innerHTML =
        formData.termsOfDelivery || "";
    }
  }, [editorRef, formData.termsOfDelivery]);

  // SAVE EDITOR CONTENT
  const saveEditor = () => {
    setFormData((prev) => ({
      ...prev,
      termsOfDelivery:
        editorRef.current?.innerHTML || "",
    }));
  };

  // EDITOR COMMAND
  const editorCommand = (command, value = null) => {
    editorRef.current?.focus();

    document.execCommand(command, false, value);

    saveEditor();
  };

  // INSERT LINK
  const insertLink = () => {
    const url = window.prompt("Enter link URL:");

    if (url) {
      editorCommand("createLink", url);
    }
  };

  return (
    <div className="global-card p-5 sm:p-7">

      {/* HEADER */}
      <label className="mb-2 block text-sm font-semibold">
         Terms of Delivery
          </label>

     

      {/* EDITOR */}
      <div className="overflow-hidden border border-[var(--app-border)]">

        {/* TOOLBAR */}
        <div className="flex flex-wrap items-center gap-1 border-b border-[var(--app-border)] bg-[var(--app-surface-soft)] p-2">

          <select
            className="global-input w-auto min-w-[110px]"
            defaultValue="p"
            onChange={(e) =>
              editorCommand("formatBlock", e.target.value)
            }
            aria-label="Text format"
          >
            <option value="p">Normal</option>
            <option value="h1">Heading 1</option>
            <option value="h2">Heading 2</option>
            <option value="h3">Heading 3</option>
          </select>

          {[
            { icon: Bold, command: "bold", label: "Bold" },
            { icon: Italic, command: "italic", label: "Italic" },
            { icon: Underline, command: "underline", label: "Underline" },
            {
              icon: Strikethrough,
              command: "strikeThrough",
              label: "Strike",
            },
            {
              icon: List,
              command: "insertUnorderedList",
              label: "Bullet list",
            },
            {
              icon: ListOrdered,
              command: "insertOrderedList",
              label: "Number list",
            },
            {
              icon: AlignLeft,
              command: "justifyLeft",
              label: "Align left",
            },
          ].map(({ icon: Icon, command, label }) => (
            <button
              key={command}
              type="button"
              title={label}
              onClick={() => editorCommand(command)}
              className="flex h-9 w-9 items-center justify-center border border-[var(--app-border)] hover:bg-[var(--app-bg)]"
              style={{ color: "var(--app-heading)" }}
            >
              <Icon size={17} />
            </button>
          ))}

          {/* INSERT LINK */}
          <button
            type="button"
            title="Insert link"
            onClick={insertLink}
            className="flex h-9 w-9 items-center justify-center border border-[var(--app-border)] hover:bg-[var(--app-bg)]"
            style={{ color: "var(--app-heading)" }}
          >
            <Link size={17} />
          </button>

        </div>

        {/* EDITABLE AREA */}
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={saveEditor}
          onBlur={saveEditor}
          className="min-h-[220px] p-4 text-sm outline-none"
          style={{
            background: "var(--app-input)",
            color: "var(--app-heading)",
          }}
          data-placeholder="Enter terms of delivery..."
        />

      </div>
    </div>
  );
}
