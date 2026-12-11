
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
import "./Products.css";

function Products() {
  const navigate = useNavigate();

  const [products, setProducts] = useState(() => {
    return JSON.parse(localStorage.getItem("products") || "[]");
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
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    );
  }, [products, search]);

  // DELETE PRODUCT
  const handleDelete = (id) => {
    const updatedProducts = products.filter(
      (product) => product.id !== id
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

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Products-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="products-page">

      {/* SIDEBAR */}
      <Sidebar
        activeMenu="Products"
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <Navbar />
      {/* MAIN CONTENT */}
      <main className="products-main page-content">

        {/* HEADER */}
        <div className="products-header">

          <div className="products-heading">

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="products-mobile-menu"
              aria-label="Toggle sidebar"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <div className="products-heading-icon">
              <Package size={21} />
            </div>

            <div>
              <h1>All Products</h1>
              <p>Manage your product information</p>
            </div>

          </div>

          {/* ACTIONS */}
          <div className="products-actions">

            <div className="products-search">
              <Search size={18} />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
              />
            </div>

            <button
              onClick={downloadReport}
              className="products-action-btn products-download-btn"
            >
              <Download size={18} />
              Download Reports
            </button>

            <button
              onClick={() => navigate("/add-product")}
              className="products-action-btn products-add-btn"
            >
              <Plus size={19} />
              Add Product
            </button>

          </div>
        </div>

        {/* PRODUCT TABLE */}
        <div className="products-table-card">

          <div className="products-table-scroll">

            <table className="products-table">

              <thead>
                <tr>
                  <th>Image</th>
                  <th>Description</th>
                  <th>HSN/UOM</th>
                  <th>Rate</th>
                  <th>UOM</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <tr key={product.id}>

                      <td>
                        {product.image ? (
                          <img
                            src={product.image}
                            alt="Product"
                            className="products-table-image"
                          />
                        ) : (
                          <div className="products-no-image">
                            <Package size={20} />
                          </div>
                        )}
                      </td>

                      <td className="products-description">
                        <div
                          dangerouslySetInnerHTML={{
                            __html: product.description || "-",
                          }}
                        />
                      </td>

                      <td>{product.hsn || "-"}</td>

                      <td>{product.rate ?? "-"}</td>

                      <td>
                        <span className="products-uom-badge">
                          {product.uom || "-"}
                        </span>
                      </td>

                      <td>
                        <div className="products-row-actions">

                          <button
                            title="View"
                            className="products-icon-btn products-view-btn"
                            onClick={() =>
                              navigate(`/product/${product.id}`)
                            }
                          >
                            <Eye size={16} />
                          </button>

                          <button
                            title="Edit"
                            className="products-icon-btn products-edit-btn"
                            onClick={() =>
                              navigate(`/edit-product/${product.id}`)
                            }
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            title="Delete"
                            className="products-icon-btn products-delete-btn"
                            onClick={() => handleDelete(product.id)}
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="products-empty">
                      No Products found.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>

          </div>
        </div>

      </main>
    </div>
  );
}

export default Products;
