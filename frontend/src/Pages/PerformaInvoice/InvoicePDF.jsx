
import { useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Printer, FileText } from "lucide-react";

function InvoicePDF() {
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const invoiceId = params.get("id");

  const invoice = useMemo(() => {
    // Navigation state se invoice
    if (location.state?.invoice) {
      return location.state.invoice;
    }

    // Refresh hone par localStorage se invoice
    try {
      const savedInvoices = JSON.parse(
        localStorage.getItem("performaInvoices") || "[]"
      );

      return savedInvoices.find(
        (item) => String(item.id) === String(invoiceId)
      ) || null;
    } catch (error) {
      console.error("Unable to load invoice:", error);
      return null;
    }
  }, [location.state, invoiceId]);

  useEffect(() => {
    if (invoice) {
      document.title = `${
        invoice.invoiceNumber ||
        invoice.invoiceNo ||
        "Performa Invoice"
      } - PDF`;
    }
  }, [invoice]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);
  };

  const products = Array.isArray(invoice?.products)
    ? invoice.products
    : Array.isArray(invoice?.items)
      ? invoice.items
      : [];

  const getProductName = (item) => {
    if (typeof item === "string") return item;

    return (
      item.productName ||
      item.name ||
      item.product ||
      "-"
    );
  };

  const subtotal =
    Number(invoice?.subtotal) ||
    products.reduce(
      (sum, item) =>
        sum +
        (Number(item.quantity) || 0) *
          (Number(item.rate) || 0),
      0
    );

  const freight = Number(invoice?.localFreightAmount) || 0;

  const total =
    invoice?.amount !== undefined
      ? Number(invoice.amount) || 0
      : subtotal + freight;

  const invoiceNumber =
    invoice?.invoiceNumber ||
    invoice?.invoiceNo ||
    `PI-${invoice?.id || ""}`;

  if (!invoice) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[var(--app-bg)] px-4 text-center text-[var(--app-heading)]">
        <FileText size={48} className="text-[var(--app-muted)]" />

        <h2 className="text-xl font-bold">
          Invoice not found
        </h2>

        <p className="text-sm text-[var(--app-muted)]">
          The requested invoice could not be found.
        </p>

        <button
          type="button"
          onClick={() => navigate("/performa-invoice")}
          className="global-btn flex items-center gap-2"
        >
          <ArrowLeft size={17} />
          Back to Invoices
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--app-bg)] px-4 py-6 text-[var(--app-heading)] sm:px-8">

      {/* ACTION BAR - HIDE IN PRINT */}
      <div className="no-print mx-auto mb-6 flex max-w-[1000px] flex-wrap items-center justify-between gap-3">

        <button
          type="button"
          onClick={() => navigate("/performa-invoice")}
          className="global-btn flex items-center gap-2"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="global-btn flex items-center gap-2"
        >
          <Printer size={18} />
          Print / Save as PDF
        </button>
      </div>

      {/* INVOICE DOCUMENT */}
      <div className="invoice-paper mx-auto max-w-[1000px] bg-white p-6 text-gray-900 shadow-lg sm:p-10">

        {/* TITLE */}
        <div className="border-b-2 border-purple-800 pb-5 text-center">
          <h1 className="text-3xl font-extrabold tracking-wide text-purple-800">
            PERFORMA INVOICE
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Invoice Details
          </p>
        </div>

        {/* BASIC DETAILS */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">

          <div className="border-b border-gray-200 p-3">
            <p className="text-xs font-semibold uppercase text-gray-500">
              Invoice Number
            </p>
            <p className="mt-1 font-semibold">
              {invoiceNumber}
            </p>
          </div>

          <div className="border-b border-gray-200 p-3">
            <p className="text-xs font-semibold uppercase text-gray-500">
              Date
            </p>
            <p className="mt-1 font-semibold">
              {invoice.date || invoice.invoiceDate || "-"}
            </p>
          </div>

          <div className="border-b border-gray-200 p-3">
            <p className="text-xs font-semibold uppercase text-gray-500">
              Customer
            </p>
            <p className="mt-1 font-semibold">
              {invoice.customerName || invoice.customer || "-"}
            </p>
          </div>

          <div className="border-b border-gray-200 p-3">
            <p className="text-xs font-semibold uppercase text-gray-500">
              Payment Mode / Terms
            </p>
            <p className="mt-1 font-semibold">
              {invoice.paymentMode ||
                invoice.modeOfPayment ||
                invoice.paymentTerms ||
                "-"}
            </p>
          </div>

          <div className="border-b border-gray-200 p-3">
            <p className="text-xs font-semibold uppercase text-gray-500">
              Sales Person
            </p>
            <p className="mt-1 font-semibold">
              {invoice.salesPerson || "-"}
            </p>
          </div>

          <div className="border-b border-gray-200 p-3">
            <p className="text-xs font-semibold uppercase text-gray-500">
              Dispatched Through
            </p>
            <p className="mt-1 font-semibold">
              {invoice.dispatchedThrough || "-"}
            </p>
          </div>

          <div className="border-b border-gray-200 p-3">
            <p className="text-xs font-semibold uppercase text-gray-500">
              Destination
            </p>
            <p className="mt-1 font-semibold">
              {invoice.destination || "-"}
            </p>
          </div>

          <div className="border-b border-gray-200 p-3">
            <p className="text-xs font-semibold uppercase text-gray-500">
              Tax Type
            </p>
            <p className="mt-1 font-semibold">
              {invoice.taxType || "-"}
            </p>
          </div>

          <div className="border-b border-gray-200 p-3">
            <p className="text-xs font-semibold uppercase text-gray-500">
              Status
            </p>
            <p className="mt-1 font-semibold">
              {invoice.status || "Draft"}
            </p>
          </div>

        </div>

        {/* PRODUCT DETAILS */}
        <div className="mt-8">
          <h2 className="mb-3 text-lg font-bold text-purple-800">
            Product Details
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">

              <thead>
                <tr className="bg-purple-100">
                  <th className="border border-gray-300 p-3">
                    S.No.
                  </th>

                  <th className="border border-gray-300 p-3">
                    Product
                  </th>

                  <th className="border border-gray-300 p-3">
                    HSN
                  </th>

                  <th className="border border-gray-300 p-3">
                    Quantity
                  </th>

                  <th className="border border-gray-300 p-3">
                    Unit
                  </th>

                  <th className="border border-gray-300 p-3">
                    Rate
                  </th>

                  <th className="border border-gray-300 p-3">
                    Amount
                  </th>
                </tr>
              </thead>

              <tbody>
                {products.length > 0 ? (
                  products.map((item, index) => {
                    const quantity =
                      Number(item.quantity) || 0;

                    const rate =
                      Number(item.rate) || 0;

                    return (
                      <tr key={item.id ?? index}>
                        <td className="border border-gray-300 p-3">
                          {index + 1}
                        </td>

                        <td className="border border-gray-300 p-3">
                          {getProductName(item)}
                        </td>

                        <td className="border border-gray-300 p-3">
                          {typeof item === "string"
                            ? "-"
                            : item.hsn || "-"}
                        </td>

                        <td className="border border-gray-300 p-3">
                          {quantity}
                        </td>

                        <td className="border border-gray-300 p-3">
                          {typeof item === "string"
                            ? "-"
                            : item.uom || "-"}
                        </td>

                        <td className="border border-gray-300 p-3">
                          {formatCurrency(rate)}
                        </td>

                        <td className="border border-gray-300 p-3">
                          {formatCurrency(quantity * rate)}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={7}
                      className="border border-gray-300 p-4 text-center"
                    >
                      No products available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* DELIVERY TERMS */}
        <div className="mt-8 border border-gray-300 p-4">
          <h3 className="font-bold text-purple-800">
            Terms of Delivery
          </h3>

          <p className="mt-2 whitespace-pre-wrap text-sm leading-6">
            {invoice.termsOfDelivery ||
              invoice.deliveryTerms ||
              "-"}
          </p>
        </div>

        {/* TOTAL */}
        <div className="mt-7 flex justify-end">
          <div className="w-full max-w-[350px] space-y-3">

            <div className="flex justify-between gap-4 border-b border-gray-200 pb-2">
              <span className="text-gray-600">
                Subtotal
              </span>
              <span className="font-semibold">
                {formatCurrency(subtotal)}
              </span>
            </div>

            <div className="flex justify-between gap-4 border-b border-gray-200 pb-2">
              <span className="text-gray-600">
                Local Freight
              </span>
              <span className="font-semibold">
                {formatCurrency(freight)}
              </span>
            </div>

            <div className="flex justify-between gap-4 border-t-2 border-purple-800 pt-3 text-lg font-bold text-purple-800">
              <span>Total Amount</span>
              <span>{formatCurrency(total)}</span>
            </div>

          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-12 border-t border-gray-300 pt-5 text-center text-xs text-gray-500">
         
        </div>

      </div>

      {/* PRINT STYLES */}
      <style>{`
        @page {
          size: A4;
          margin: 12mm;
        }

        @media print {
          html,
          body {
            background: #ffffff !important;
            color: #111827 !important;
          }

          .no-print {
            display: none !important;
          }

          .invoice-paper {
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
          }

          table {
            width: 100% !important;
            border-collapse: collapse !important;
          }

          thead {
            display: table-header-group;
          }

          tr,
          .detail-item {
            break-inside: avoid;
          }

          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  );
}

export default InvoicePDF;
