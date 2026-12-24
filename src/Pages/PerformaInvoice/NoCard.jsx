
import { FileText, X } from "lucide-react";

export default function NoCard({
  totalInvoices = 0,
  onClose,
}) {
  return (
    <div
      className="
        fixed inset-0 z-[100]
        flex items-center justify-center
        bg-black/50
        p-4
      "
      onClick={onClose}
    >
      <div
        className="
          global-card
          w-full max-w-[380px]
          p-6 shadow-2xl
          animate-in fade-in zoom-in-95
        "
        onClick={(e) => e.stopPropagation()}
      >

        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">

          <div className="flex items-center gap-3">
            <div
              className="
                flex items-center justify-center
                w-12 h-12
                bg-[var(--app-surface-soft)]
                text-[var(--primary)]
              "
            >
              <FileText size={25} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-[var(--app-heading)]">
                Performa Invoice No.
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="
              p-2
              text-[var(--app-muted)]
              hover:text-blue-800
              transition-colors
            "
          >
            <X size={21} />
          </button>
        </div>

        {/* TOTAL COUNT */}
        <div className="flex flex-col gap-3">

          <h1 className="text-base font-semibold text-[var(--app-heading)]">
            Total
          </h1>

          <div
            className="
              global-input
              !h-[55px]
              flex items-center
              text-xl font-bold
              text-[var(--primary)]
            "
          >
            {totalInvoices}
          </div>

        </div>

      </div>
    </div>
  );
}
