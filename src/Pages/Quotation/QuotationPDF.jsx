
const escapeHTML = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

export function downloadQuotationPDF(item, formatDate) {
  if (!item) {
    alert("Quotation details not found.");
    return;
  }

  const quotationNo =
    item.quotationNo || item.quotationNumber || "Quotation";

  const customer =
    item.customerName || item.customer?.name || "-";

  const phone =
    item.mobileNo || item.phone || item.customer?.phone || "-";

  const salesPerson = item.salesPerson || "-";
  const date = formatDate(item.createdDate || item.date) || "-";

  const products = Array.isArray(item.products) ? item.products : [];

  const productRows = products.length
    ? products.map((product, index) => {
        if (typeof product === "string") {
          return `
            <tr>
              <td>${index + 1}</td>
              <td>${escapeHTML(product)}</td>
              <td>-</td>
              <td>-</td>
              <td>-</td>
            </tr>`;
        }

        const name =
          product.name ||
          product.productName ||
          product.description ||
          "-";

        const quantity = product.quantity ?? product.qty ?? "-";
        const rate = product.rate ?? product.price ?? "-";
        const amount =
          product.amount ??
          (Number(product.quantity ?? product.qty) *
            Number(product.rate ?? product.price));

        return `
          <tr>
            <td>${index + 1}</td>
            <td>${escapeHTML(name)}</td>
            <td>${escapeHTML(quantity)}</td>
            <td>${escapeHTML(rate)}</td>
            <td>${escapeHTML(amount ?? "-")}</td>
          </tr>`;
      }).join("")
    : `<tr><td colspan="5">No product details available</td></tr>`;

  const total =
    item.grandTotal ??
    item.totalAmount ??
    item.total ??
    "";

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <title>${escapeHTML(quotationNo)}</title>

      <style>
        * {
          box-sizing: border-box;
        }

        body {
          font-family: Arial, sans-serif;
          padding: 35px;
          color: #211538;
          font-size: 13px;
        }

        h1 {
          color: #6500c9;
          margin-bottom: 5px;
        }

        .sub {
          color: #666;
        }

        .details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px 25px;
          margin: 25px 0;
        }

        .details p {
          margin: 5px 0;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 18px;
        }

        td, th {
          padding: 10px;
          border: 1px solid #ddd;
          text-align: left;
        }

        th {
          background: #6500c9;
          color: white;
        }

        .total {
          text-align: right;
          font-weight: bold;
          margin-top: 18px;
        }

        @media print {
          body {
            padding: 15px;
          }
        }
      </style>
    </head>

    <body>
      <h1>QUOTATION</h1>
      <p class="sub">${escapeHTML(quotationNo)}</p>

      <div class="details">
        <p><strong>Customer:</strong> ${escapeHTML(customer)}</p>
        <p><strong>Mobile:</strong> ${escapeHTML(phone)}</p>
        <p><strong>Sales Person:</strong> ${escapeHTML(salesPerson)}</p>
        <p><strong>Date:</strong> ${escapeHTML(date)}</p>
      </div>

      <table>
        <thead>
          <tr>
            <th>S.No.</th>
            <th>Product</th>
            <th>Quantity</th>
            <th>Rate</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          ${productRows}
        </tbody>
      </table>

      ${
        total !== ""
          ? `<p class="total">Total: ${escapeHTML(total)}</p>`
          : ""
      }
    </body>
    </html>
  `;

  const printWindow = window.open("", "_blank");

  if (!printWindow) {
    alert("Please allow pop-ups in your browser.");
    return;
  }

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();

  printWindow.onload = () => {
    printWindow.focus();
    printWindow.print();
  };
}
