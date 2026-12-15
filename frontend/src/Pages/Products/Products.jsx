
import { useMemo, useState } from "react";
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
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar.jsx";
import Sidebar from "../../components/Sidebar/Sidebar.jsx";
import { showSuccess } from "../../components/Toast.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

function Products() {
  const navigate = useNavigate();
  const { darkMode } = useTheme();

  const [products, setProducts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("products") || "[]");
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  // SEARCH PRODUCTS
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      [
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
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    const updatedProducts = products.filter(
      (product) => String(product.id) !== String(id)
    );

    setProducts(updatedProducts);

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );

    showSuccess("Product deleted successfully!");
  };

  // DOWNLOAD REPORT
  const downloadReport = () => {
    const headers = [
      "Image Name",
      "Description",
      "HSN/UOM",
      "Rate",
      "UOM",
    ];

    const rows = filteredProducts.map((product) => [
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

  const cardClass = darkMode
    ? "border-gray-700 bg-gray-900"
    : "border-gray-200 bg-white";

  const textClass = darkMode
    ? "text-gray-100"
    : "text-gray-800";

  const mutedClass = darkMode
    ? "text-gray-400"
    : "text-gray-500";

  const inputClass = darkMode
    ? "border-gray-700 bg-gray-800 text-white placeholder-gray-400"
    : "border-gray-300 bg-white text-gray-800 placeholder-gray-400";

  const rowClass = darkMode
    ? "border-gray-700 hover:bg-gray-800"
    : "border-gray-200 hover:bg-purple-50/60";

  const primaryButton =
    "flex h-11 items-center justify-center gap-2 bg-gradient-to-r from-indigo-700 via-violet-700 to-purple-800 px-5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:brightness-125";

  return (
    <div
      className={`flex min-h-screen w-full overflow-x-hidden ${
        darkMode ? "bg-gray-950" : "bg-gray-50"
      }`}
    >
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
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`flex h-10 w-10 items-center justify-center text-white transition hover:brightness-125 lg:hidden ${
                darkMode ? "bg-purple-700" : "bg-indigo-700"
              }`}
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-gradient-to-br from-indigo-700 to-purple-600 text-white shadow-md">
              <Package size={22} />
            </div>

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
            <div className={`flex h-11 min-w-0 items-center gap-2 border px-3 sm:w-64 ${inputClass}`}>
              <Search size={18} className={mutedClass} />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent text-sm outline-none"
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
        <div className={`w-full overflow-hidden border shadow-lg ${cardClass}`}>
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[850px] border-collapse text-left">

              {/* TABLE HEADER */}
              <thead>
                <tr className="bg-gradient-to-r from-indigo-800 via-violet-800 to-purple-700 text-white">
                  {[
                    "Image",
                    "Description",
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
                  filteredProducts.map((product) => (
                    <tr
                      key={product.id}
                      className={`border-b transition-colors ${rowClass}`}
                    >
                      {/* IMAGE */}
                      <td className="px-5 py-4">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.imageName || "Product"}
                            className="h-12 w-12 border border-gray-300 object-cover"
                          />
                        ) : (
                          <div
                            className={`flex h-12 w-12 items-center justify-center ${
                              darkMode
                                ? "bg-gray-800 text-gray-400"
                                : "bg-gray-100 text-gray-400"
                            }`}
                          >
                            <Package size={20} />
                          </div>
                        )}
                      </td>

                      {/* DESCRIPTION */}
                      <td className={`max-w-xs px-5 py-4 text-sm ${textClass}`}>
                        <div
                          className="line-clamp-2"
                          dangerouslySetInnerHTML={{
                            __html: product.description || "-",
                          }}
                        />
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
                        <span
                          className={`inline-block px-3 py-1 text-xs font-semibold ${
                            darkMode
                              ? "bg-purple-500/15 text-purple-300"
                              : "bg-purple-100 text-purple-700"
                          }`}
                        >
                          {product.uom || "-"}
                        </span>
                      </td>

                      {/* ACTIONS */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">

                          <button
                            type="button"
                            title="View"
                            onClick={() =>
                              navigate(`/product/${product.id}`)
                            }
                            className="flex h-9 w-9 items-center justify-center bg-blue-500/10 text-blue-500 transition hover:bg-blue-600 hover:text-white"
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            type="button"
                            title="Edit"
                            onClick={() =>
                              navigate(`/edit-product/${product.id}`)
                            }
                            className="flex h-9 w-9 items-center justify-center bg-purple-500/10 text-purple-500 transition hover:bg-purple-700 hover:text-white"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            title="Delete"
                            onClick={() => handleDelete(product.id)}
                            className="flex h-9 w-9 items-center justify-center bg-red-500/10 text-red-500 transition hover:bg-red-600 hover:text-white"
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className={`px-5 py-12 text-center text-sm ${mutedClass}`}
                    >
                      No Products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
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
