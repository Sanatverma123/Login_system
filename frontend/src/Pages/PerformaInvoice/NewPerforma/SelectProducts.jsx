
import { Plus, Trash2 } from "lucide-react";

export default function SelectProducts({
  products = [],
  selectedProducts = [],
  productToAdd,
  setProductToAdd,
  getProductName,
  handleAddProduct,
  updateProduct,
  removeProduct,
  formatCurrency,
}) {
  // CALCULATE SUBTOTAL
  const subtotal = selectedProducts.reduce(
    (sum, item) =>
      sum +
      (Number(item.quantity) || 0) *
        (Number(item.rate) || 0),
    0
  );

  // ADD PRODUCT
  const addProduct = () => {
    handleAddProduct();
  };

  return (
    <div className="global-card p-5 sm:p-7">

      {/* HEADER */}
      <div className="mb-6">
        <label className="mb-2 block text-sm font-semibold">
            Select Products <span className="text-red-500">*</span>
          </label>

        
      </div>

      {/* PRODUCT SELECT */}
      <div className="flex flex-col gap-3 sm:flex-row">

        <select
          value={productToAdd}
          onChange={(e) => setProductToAdd(e.target.value)}
          className="global-input flex-1"
        >
          <option value="">Select Product</option>

          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {getProductName(product)}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={addProduct}
          className="global-btn flex items-center justify-center gap-2 px-5"
        >
          <Plus size={18} />
          Add Product
        </button>

      </div>

      {/* NO PRODUCTS MESSAGE */}
      {products.length === 0 && (
        <p className="mt-3 text-sm text-red-500">
          No products found. Please add products first.
        </p>
      )}

      {/* SELECTED PRODUCTS TABLE */}
      <div className="mt-6 w-full overflow-x-auto">

        <table className="global-table min-w-[750px]">

          

          <tbody>

            {selectedProducts.map((item) => (
              <tr key={item.productId}>

                <td className="font-semibold">
                  {item.productName}
                </td>

                <td>
                  {item.hsn || "—"}
                </td>

                <td>
                  <input
                    type="number"
                    min="0.01"
                    step="any"
                    value={item.quantity}
                    onChange={(e) =>
                      updateProduct(
                        item.productId,
                        "quantity",
                        e.target.value
                      )
                    }
                    className="global-input w-24"
                    required
                  />
                </td>

                <td>
                  {item.uom}
                </td>

                <td>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    value={item.rate}
                    onChange={(e) =>
                      updateProduct(
                        item.productId,
                        "rate",
                        e.target.value
                      )
                    }
                    className="global-input w-28"
                    required
                  />
                </td>

                <td className="font-semibold">
                  {formatCurrency(
                    (Number(item.quantity) || 0) *
                    (Number(item.rate) || 0)
                  )}
                </td>

                <td>
                  <button
                    type="button"
                    onClick={() =>
                      removeProduct(item.productId)
                    }
                    className="flex h-9 w-9 items-center justify-center text-red-500"
                    style={{
                      background: "rgba(239,68,68,0.10)",
                    }}
                    title="Remove Product"
                    aria-label="Remove product"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>

              </tr>
            ))}

          </tbody>
        </table>

      </div>

    </div>
  );
}
