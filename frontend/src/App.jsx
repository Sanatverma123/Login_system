import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Customers from "./Pages/Customers/Customers";
import Login from "./Pages/Login/Login";
import ThemeSettings from "./Pages/ThemeSettings/ThemeSettings";
import Dashboard from "./Pages/DashBoard/Dashboard";
import Toast from "./components/Toast";
import AddCustomer from "./Pages/Customers/AddCustomer/AddCustomer";
import EditCustomer from "./Pages/Customers/EditCustomer/EditCustomer";
import NotFound from "./Pages/NotFound/NotFound";
import AddProduct from "./Pages/Products/AddProduct";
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
        <Route path="/products" element={<AddProduct />} />
        <Route path="/suppliers" element={<AddSupplier />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
