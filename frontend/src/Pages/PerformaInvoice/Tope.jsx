
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FileText,
  Hash,
  Plus,
  Search,
  FileSpreadsheet,
} from "lucide-react";

import NoCard from "./NoCard.jsx";

export default function Tope({
  onSearch,
  onDownloadExcel,
  onDateFilter,
  totalInvoices = 0,
}) {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [showInvoiceCount, setShowInvoiceCount] = useState(false);

  const handleSearch = (value) => {
    setSearch(value);
    onSearch?.(value);
  };

  const handleDateChange = (from, to) => {
    onDateFilter?.(from, to);
  };

  return (
    <div className="w-full mb-5">

      {/* TOP HEADER */}
      <div
        className="
          flex flex-col xl:flex-row
          xl:items-center xl:justify-between
          gap-5 mb-5
        "
      >
        {/* LEFT TITLE */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className="
              flex h-12 w-12 shrink-0
              items-center justify-center
              bg-[var(--app-surface-soft)]
              text-[var(--primary)]
            "
          >
            <FileText size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[var(--app-heading)]">
              All Performa Invoice
            </h1>

            <p className="mt-1 text-sm text-[var(--app-muted)]">
              Manage your performa invoices.
            </p>
          </div>
        </div>

        {/* RIGHT ACTIONS */}
        <div
          className="
            flex flex-col sm:flex-row
            items-stretch sm:items-center
            gap-3 w-full xl:w-auto
          "
        >
          {/* SEARCH */}
          <div className="relative w-full sm:w-[290px]">
            <Search
              size={18}
              className="
                absolute left-3 top-1/2
                -translate-y-1/2
                text-[var(--app-muted)]
              "
            />

            <input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search name, phone, created by..."
              className="
                global-input
                !h-[51px] !min-h-[51px]
                !pl-10 !pr-3
                w-full
              "
            />
          </div>

          {/* PI NUMBER BUTTON */}
          <button
            type="button"
            onClick={() => setShowInvoiceCount(true)}
            className="
              global-btn
              flex items-center justify-center gap-2
            "
          >
            <Hash size={20} />
            Performa Invoice No.
          </button>

          {/* CREATE PI BUTTON */}
          <button
            type="button"
            onClick={() => navigate("/add-invoice")}
            className="
              global-btn
              flex items-center justify-center gap-2
            "
          >
            <Plus size={18} />
            Create PI
          </button>
        </div>
      </div>

      {/* DATE FILTER + EXCEL */}
      <div
        className="
          flex flex-col lg:flex-row
          lg:items-center lg:justify-end
          gap-3
        "
      >
        {/* FROM DATE */}
        <div className="flex items-center gap-2">
          <label className="font-semibold text-sm text-[var(--app-heading)]">
            From:
          </label>

          <input
            type="date"
            value={fromDate}
            onChange={(e) => {
              const value = e.target.value;
              setFromDate(value);
              handleDateChange(value, toDate);
            }}
            className="
              global-input
              !h-[42px] !min-h-[42px]
              cursor-pointer
              w-full sm:w-[250px]
            "
          />
        </div>

        {/* TO DATE */}
        <div className="flex items-center gap-2">
          <label className="font-semibold text-sm text-[var(--app-heading)]">
            To:
          </label>

          <input
            type="date"
            value={toDate}
            onChange={(e) => {
              const value = e.target.value;
              setToDate(value);
              handleDateChange(fromDate, value);
            }}
            className="
              global-input
              !h-[42px] !min-h-[42px]
              cursor-pointer
              w-full sm:w-[250px]
            "
          />
        </div>

        {/* DOWNLOAD EXCEL */}
        <button
          type="button"
          onClick={() => onDownloadExcel?.()}
          className="
            global-btn
            flex items-center justify-center gap-2
          "
        >
          <FileSpreadsheet size={20} />
          Download Excel
        </button>
      </div>

      {/* INVOICE COUNT MODAL */}
      {showInvoiceCount && (
        <NoCard
          totalInvoices={totalInvoices}
          onClose={() => setShowInvoiceCount(false)}
        />
      )}
    </div>
  );
}
