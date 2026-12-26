import DataTable from "../../components/common/DataTable.jsx";
import { confirmDelete } from "../../components/ConfirmDeleteModal/ConfirmDeleteModal.jsx";
import { getCurrentUser, ROLE } from "../../utils/permissions.js";

import { Fragment, useMemo, useState } from "react";
import {
  Search,
  Download,
  Plus,
  Menu,
  X,
  Package,
  Eye,
  Pencil,
  Trash2,
  EyeOff,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar.jsx";
import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import { showSuccess } from "../../components/Toast.jsx";

function Products() {
  const isSuperAdmin = getCurrentUser()?.role === ROLE.SUPER_ADMIN;
  const navigate = useNavigate();

  const [products, setProducts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("products") || "[]");
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  // EXPANDED PRODUCT
  const [expandedProductId, setExpandedProductId] = useState(null);

  // TOGGLE PRODUCT DETAILS
  const handleView = (id) => {
    setExpandedProductId((previousId) =>
      String(previousId) === String(id) ? null : id
    );
  };

  // SEARCH PRODUCTS
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      [
        product.productName,
        product.name,
        product.description,
        product.hsn,
        product.rate,
        product.uom,
        product.imageName,
      ].some((value) =>
        String(value || "")
          .replace(/<[^>]*>/g, "")
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    );
  }, [products, search]);

  // DELETE PRODUCT
  const handleDelete = async (id) => {
    const confirmed = await confirmDelete(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    const updatedProducts = products.filter(
      (product) => String(product.id) !== String(id)
    );

    setProducts(updatedProducts);

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );

    if (String(expandedProductId) === String(id)) {
      setExpandedProductId(null);
    }

    showSuccess("Product deleted successfully!");
  };

  // DOWNLOAD REPORT
  const downloadReport = () => {
    const headers = [
      "Product Name",
      "Image Name",
      "Description",
      "HSN/UOM",
      "Rate",
      "UOM",
    ];

    const rows = filteredProducts.map((product) => [
      product.productName || product.name || "",
      product.imageName,
      product.description?.replace(/<[^>]*>/g, ""),
      product.hsn,
      product.rate,
      product.uom,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Products-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  // GLOBAL STYLES
  const cardClass = `
    global-card w-full overflow-hidden
    shadow-[var(--global-shadow)]
  `;

  const textClass = "text-[var(--app-heading)]";

  const mutedClass = "text-[var(--app-muted)]";

  const inputClass = `
    flex h-11 min-w-0 items-center gap-2
    rounded-[var(--global-radius)]
    border border-[var(--app-border)]
    bg-[var(--app-input)]
    px-3
    text-[var(--app-heading)]
    transition
    focus-within:border-[var(--primary)]
    sm:w-64
  `;

  const rowClass = `
    border-b border-[var(--app-border)]
    text-[var(--app-text)]
    transition-colors
    hover:bg-[var(--app-surface-soft)]
  `;

  const primaryButton = `
    flex h-11 items-center justify-center gap-2
    rounded-[var(--global-radius)]
    bg-[var(--primary)]
    px-5
    text-sm font-semibold text-white
    shadow-[var(--global-shadow)]
    transition duration-300
    hover:bg-[var(--primary-hover)]
  `;

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[var(--app-bg)] text-[var(--app-heading)] transition-colors duration-300">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Products"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* NAVBAR */}
      <Navbar onMenuClick={() => setMobileOpen(true)} />

      {/* MAIN CONTENT */}
      <main className="ml-0 min-h-screen w-full min-w-0 flex-1 box-border px-4 pb-10 pt-[100px] sm:px-6 lg:ml-[250px] lg:w-[calc(100%-250px)] lg:px-8">

        {/* HEADER */}
        <div className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-center">

          <div className="flex items-center gap-3">
            {/* ICON */}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--global-radius)] bg-[var(--primary)] text-white shadow-[var(--global-shadow)]">
              <Package size={22} />
            </div>

            {/* TITLE */}
            <div>
              <h1 className={`text-xl font-bold sm:text-2xl ${textClass}`}>
                All Products
              </h1>

              <p className={`mt-1 text-sm ${mutedClass}`}>
                Manage your product information
              </p>
            </div>

          </div>

          {/* ACTIONS */}
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">

            {/* SEARCH */}
            <div className={inputClass}>
              <Search size={18} className={mutedClass} />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[var(--app-muted)]"
              />
            </div>

            {/* DOWNLOAD */}
            <button
              type="button"
              onClick={downloadReport}
              className={primaryButton}
            >
              <Download size={18} />
              Download Reports
            </button>

            {/* ADD PRODUCT */}
            <button
              type="button"
              onClick={() => navigate("/add-product")}
              className={primaryButton}
            >
              <Plus size={19} />
              Add Product
            </button>

          </div>
        </div>

        {/* PRODUCT TABLE */}
        <div className={cardClass}>

          <div className="w-full overflow-x-auto">
            <DataTable className="w-full min-w-[850px] border-collapse text-left">

              {/* TABLE HEADER */}
              <thead>
                <tr className="bg-[var(--primary)] text-white">
                  {[
                    "Image",
                    "Product / Description",
                    "HSN/UOM",
                    "Rate",
                    "UOM",
                    "Action",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap px-5 py-4 text-sm font-semibold"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              {/* TABLE BODY */}
              <tbody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => {
                    const isExpanded =
                      String(expandedProductId) === String(product.id);

                    return (
                      <Fragment key={product.id}>

                        {/* MAIN PRODUCT ROW */}
                        <tr className={rowClass}>

                          {/* IMAGE */}
                          <td className="px-5 py-4">
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.imageName || "Product"}
                                className="h-12 w-12 rounded-[var(--global-radius)] border border-[var(--app-border)] object-cover"
                              />
                            ) : (
                              <div className="flex h-12 w-12 items-center justify-center rounded-[var(--global-radius)] bg-[var(--app-surface-soft)] text-[var(--app-muted)]">
                                <Package size={20} />
                              </div>
                            )}
                          </td>

                          {/* DESCRIPTION */}
                          <td className={`max-w-xs px-5 py-4 text-sm ${textClass}`}>
                            <div className="flex flex-col gap-1">
                              <span className="font-semibold text-[var(--app-heading)]">
                                {product.productName || product.name || "Unnamed Product"}
                              </span>
                              <div
                                className="line-clamp-2 text-xs text-[var(--app-muted)]"
                                dangerouslySetInnerHTML={{
                                  __html: product.description || "No description",
                                }}
                              />
                            </div>
                          </td>

                          {/* HSN */}
                          <td className={`px-5 py-4 text-sm ${textClass}`}>
                            {product.hsn || "-"}
                          </td>

                          {/* RATE */}
                          <td className={`px-5 py-4 text-sm font-semibold ${textClass}`}>
                            {product.rate ?? "-"}
                          </td>

                          {/* UOM */}
                          <td className="px-5 py-4">
                            <span className="inline-block rounded-[var(--global-radius)] bg-[var(--app-surface-soft)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                              {product.uom || "-"}
                            </span>
                          </td>

                          {/* ACTIONS */}
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">

                              {/* VIEW */}
                              <button
                                type="button"
                                title={isExpanded ? "Hide Details" : "View Details"}
                                onClick={() => handleView(product.id)}
                                className={`flex h-9 w-9 items-center justify-center rounded-[var(--global-radius)] transition ${
                                  isExpanded
                                    ? "bg-blue-600 text-white"
                                    : "bg-blue-500/10 text-blue-500 hover:bg-blue-600 hover:text-white"
                                }`}
                              >
                                {isExpanded ? (
                                  <EyeOff size={16} />
                                ) : (
                                  <Eye size={16} />
                                )}
                              </button>

                              {/* EDIT */}
                              <button
                                type="button"
                                title="Edit"
                                onClick={() =>
                                  navigate(`/edit-product/${product.id}`)
                                }
                                className="flex h-9 w-9 items-center justify-center rounded-[var(--global-radius)] bg-[var(--primary)]/10 text-[var(--primary)] transition hover:bg-[var(--primary)] hover:text-white"
                              >
                                <Pencil size={16} />
                              </button>

                              {/* DELETE */}
                              {isSuperAdmin && <button
                                type="button"
                                title="Delete"
                                onClick={() => handleDelete(product.id)}
                                className="flex h-9 w-9 items-center justify-center rounded-[var(--global-radius)] bg-red-500/10 text-red-500 transition hover:bg-red-600 hover:text-white"
                              >
                                <Trash2 size={16} />
                              </button>}

                            </div>
                          </td>

                        </tr>

                        {/* EXPANDED PRODUCT DETAILS */}
                        {isExpanded && (
                          <tr className="border-b border-[var(--app-border)] bg-[var(--app-surface-soft)]">
                            <td colSpan={6} className="px-5 py-6">

                              <div className="w-full">

                                {/* DETAILS HEADER */}
                                <div className="mb-5 flex items-center gap-2">
                                  <div className="flex h-9 w-9 items-center justify-center bg-[var(--primary)] text-white">
                                    <Package size={18} />
                                  </div>

                                  <div>
                                    <h3 className={`font-bold ${textClass}`}>
                                      Product Details
                                    </h3>

                                    <p className={`text-xs ${mutedClass}`}>
                                      Complete product information
                                    </p>
                                  </div>
                                </div>

                                {/* DETAILS CONTENT */}
                                <div className="grid grid-cols-1 gap-5 md:grid-cols-[180px_1fr]">

                                  {/* PRODUCT IMAGE */}
                                  <div>
                                    <p className={`mb-2 text-xs font-semibold uppercase ${mutedClass}`}>
                                      Product Image
                                    </p>

                                    {product.image ? (
                                      <img
                                        src={product.image}
                                        alt={product.imageName || "Product"}
                                        className="h-40 w-full border border-[var(--app-border)] bg-[var(--app-surface)] object-contain p-2"
                                      />
                                    ) : (
                                      <div className="flex h-40 w-full items-center justify-center border border-[var(--app-border)] bg-[var(--app-surface)] text-[var(--app-muted)]">
                                        <Package size={35} />
                                      </div>
                                    )}
                                  </div>

                                  {/* PRODUCT INFORMATION */}
                                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                                    {/* IMAGE NAME */}
                                    <div className="border border-[var(--app-border)] bg-[var(--app-surface)] p-4">
                                      <p className={`mb-2 text-xs font-semibold uppercase ${mutedClass}`}>
                                        Image Name
                                      </p>

                                      <p className={`break-words text-sm font-medium ${textClass}`}>
                                        {product.imageName || "-"}
                                      </p>
                                    </div>

                                    {/* HSN */}
                                    <div className="border border-[var(--app-border)] bg-[var(--app-surface)] p-4">
                                      <p className={`mb-2 text-xs font-semibold uppercase ${mutedClass}`}>
                                        HSN Code
                                      </p>

                                      <p className={`text-sm font-medium ${textClass}`}>
                                        {product.hsn || "-"}
                                      </p>
                                    </div>

                                    {/* RATE */}
                                    <div className="border border-[var(--app-border)] bg-[var(--app-surface)] p-4">
                                      <p className={`mb-2 text-xs font-semibold uppercase ${mutedClass}`}>
                                        Product Rate
                                      </p>

                                      <p className="text-sm font-bold text-[var(--primary)]">
                                        {product.rate ?? "-"}
                                      </p>
                                    </div>

                                    {/* UOM */}
                                    <div className="border border-[var(--app-border)] bg-[var(--app-surface)] p-4">
                                      <p className={`mb-2 text-xs font-semibold uppercase ${mutedClass}`}>
                                        Unit of Measurement
                                      </p>

                                      <p className={`text-sm font-medium ${textClass}`}>
                                        {product.uom || "-"}
                                      </p>
                                    </div>

                                    {/* PRODUCT ID */}
                                    <div className="border border-[var(--app-border)] bg-[var(--app-surface)] p-4">
                                      <p className={`mb-2 text-xs font-semibold uppercase ${mutedClass}`}>
                                        Product ID
                                      </p>

                                      <p className={`text-sm font-medium ${textClass}`}>
                                        {product.id || "-"}
                                      </p>
                                    </div>

                                    {/* DESCRIPTION */}
                                    <div className="border border-[var(--app-border)] bg-[var(--app-surface)] p-4 sm:col-span-2 lg:col-span-3">
                                      <p className={`mb-2 text-xs font-semibold uppercase ${mutedClass}`}>
                                        Complete Description
                                      </p>

                                      <div
                                        className={`break-words text-sm leading-6 ${textClass}`}
                                        dangerouslySetInnerHTML={{
                                          __html: product.description || "-",
                                        }}
                                      />
                                    </div>

                                  </div>
                                </div>

                              </div>
                            </td>
                          </tr>
                        )}

                      </Fragment>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={6}
                      className={`px-5 py-12 text-center text-sm ${mutedClass}`}
                    >
                      No Products found.
                    </td>
                  </tr>
                )}
              </tbody>

            </DataTable>
          </div>
        </div>

        {/* TOTAL PRODUCTS */}
        <div className={`mt-4 text-sm ${mutedClass}`}>
          Showing {filteredProducts.length} of {products.length} products
        </div>

      </main>
    </div>
  );
}

export default Products;
