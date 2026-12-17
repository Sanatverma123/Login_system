import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { ThemeProvider } from "./Pages/context/ThemeContext";

import Customers from "./Pages/Customers/Customers";
import Login from "./Pages/Login/Login";
import ThemeSettings from "./Pages/ThemeSettings/ThemeSettings";
import Dashboard from "./Pages/DashBoard/Dashboard";
import Toast from "./components/Toast";
import AddCustomer from "./Pages/Customers/AddCustomer/AddCustomer";
import EditCustomer from "./Pages/Customers/EditCustomer/EditCustomer";
import NotFound from "./Pages/NotFound/NotFound";
import Products from "./Pages/Products/Products";
import AddProduct from "./Pages/Products/AddProduct/AddProduct";
import EditProduct from "./Pages/Products/EditProducts/EditProduct";
import Suppliers from "./Pages/Suppliers/Suppliers";
import AddSupplier from "./Pages/Suppliers/AddSuppliers/AddSupplier";
import EditSupplier from "./Pages/Suppliers/EditSupplier/EditSupplier";
import Tasks from "./Pages/Tasks/Tasks";
import AddTask from "./Pages/Tasks/AddTask/AddTask.jsx";
import EditTask from "./Pages/Tasks/EditTask/EditTask";
import Employees from "./Pages/Employees/Employees";
import AddEmployee from "./Pages/Employees/AddEmployee/AddEmployee";
import EditEmployee from "./Pages/Employees/EditEmployee/EditEmployee";
import PerformaInvoice from "./Pages/PerformaInvoice/PerformaInvoice.jsx";
import NewPerforma from "./Pages/PerformaInvoice/NewPerforma/NewPerforma.jsx";
import InvoicePDF from "./Pages/PerformaInvoice/InvoicePDF.jsx";

// ADMIN ACCESS CHECK
function AdminRoute({ children }) {
  let user = {};

  try {
    const savedUser =
      localStorage.getItem("loggedInUser") ||
      sessionStorage.getItem("loggedInUser");

    user = savedUser ? JSON.parse(savedUser) : {};
  } catch {
    user = {};
  }

  if (user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename="/Login_system">
        <Toast />

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/customers" element={<Customers />} />
          <Route path="/theme-settings" element={<ThemeSettings />} />
          <Route path="/add-customer" element={<AddCustomer />} />
          <Route path="/edit-customer/:id" element={<EditCustomer />} />

          <Route path="/products" element={<Products />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/edit-product/:id" element={<EditProduct />} />

          <Route path="/suppliers" element={<Suppliers />} />
          <Route path="/add-supplier" element={<AddSupplier />} />
          <Route path="/edit-supplier/:id" element={<EditSupplier />} />

          <Route path="/tasks" element={<Tasks />} />
          <Route path="/add-task" element={<AddTask />} />
          <Route path="/edit-task/:id" element={<EditTask />} />

          <Route path="/performa-invoice" element={<PerformaInvoice />} />
          <Route path="/add-performa-invoice" element={<NewPerforma />} />
          <Route path="/performa-invoice/pdf" element={<InvoicePDF />} />

          {/* ADMIN ONLY EMPLOYEE ROUTES */}
          <Route
            path="/employees"
            element={
              <AdminRoute>
                <Employees />
              </AdminRoute>
            }
          />

          <Route
            path="/add-employee"
            element={
              <AdminRoute>
                <AddEmployee />
              </AdminRoute>
            }
          />

          <Route
            path="/edit-employee/:id"
            element={
              <AdminRoute>
                <EditEmployee />
              </AdminRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
