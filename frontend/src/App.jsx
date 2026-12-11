import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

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
import AddSupplier from "./Pages/Suppliers/AddSupplier";

function App() {
  return (
    <BrowserRouter basename="/Login_system">
    <Toast />
      <Routes>
         
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="*" element={<NotFound />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/theme-settings" element={<ThemeSettings />} />
        <Route path="/add-customer" element={<AddCustomer />} />
        <Route path="/edit-customer/:id" element={<EditCustomer />} />

        <Route path="/products" element={<Products />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/edit-product/:id" element={<EditProduct />} />
        
        <Route path="/suppliers" element={<AddSupplier />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
