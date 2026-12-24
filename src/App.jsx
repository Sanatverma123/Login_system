import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { ThemeProvider } from "./Pages/context/ThemeContext";

import Customers from "./Pages/Customers/Customers";
import Login from "./Pages/Login/Login";
import ThemeSettings from "./Pages/ThemeSettings/ThemeSettings";
import Dashboard from "./Pages/DashBoard/Dashboard";
import Toast from "./components/Toast";
import ConfirmDeleteModal from "./components/ConfirmDeleteModal/ConfirmDeleteModal.jsx";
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
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import { ROLE } from "./utils/permissions.js";
import Quotation from "./Pages/Quotation/Quotation.jsx";
import CreateQuotation from "./Pages/Quotation/AddQuotation/AddQuotation.jsx";
import PurchaseOrders from "./Pages/PurchaseOrders/PurchaseOrders.jsx";
import AddPurchase from "./Pages/PurchaseOrders/AddPurchase/AdPurchase.jsx";
import CampaignDashboard from "./Pages/WhatsApp/CampaignDashboard";
import Campaigns from "./Pages/WhatsApp/Campaigns";
import CreateCampaign from "./Pages/WhatsApp/CreateCampaign";
import Templates from "./Pages/WhatsApp/Templates";
import CampaignReports from "./Pages/WhatsApp/CampaignReports";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename="/Login_system">
        <Toast />
        <ConfirmDeleteModal />

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}><Route path="/dashboard" element={<Dashboard />} />

          <Route path="/customers" element={<Customers />} />
          <Route path="/theme-settings" element={<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><ThemeSettings /></ProtectedRoute>} />
          <Route path="/add-customer" element={<AddCustomer />} />
          <Route path="/edit-customer/:id" element={<EditCustomer />} />

          <Route path="/products" element={<Products />} />
          <Route path="/add-product" element={<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><AddProduct /></ProtectedRoute>} />
          <Route path="/edit-product/:id" element={<EditProduct />} />

          <Route path="/suppliers" element={<Suppliers />} />
          <Route path="/add-supplier" element={<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><AddSupplier /></ProtectedRoute>} />
          <Route path="/edit-supplier/:id" element={<EditSupplier />} />

          <Route path="/tasks" element={<Tasks />} />
          <Route path="/add-task" element={<AddTask />} />
          <Route path="/edit-task/:id" element={<EditTask />} />

          <Route path="/performa-invoice" element={<PerformaInvoice />} />
          <Route path="/add-invoice" element={<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><NewPerforma /></ProtectedRoute>} />
          <Route path="/performa-invoice/pdf" element={<InvoicePDF />} />

          {/* ADMIN ONLY EMPLOYEE ROUTES */}
          <Route path="/employees" element={<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><Employees /></ProtectedRoute>} />
          <Route path="/add-employee" element={<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><AddEmployee /></ProtectedRoute>} />
          <Route path="/edit-employee/:id" element={<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><EditEmployee /></ProtectedRoute>} />

          <Route path="/quotation"element={<ProtectedRoute><Quotation /></ProtectedRoute> }/>
          <Route path="/add-quotation"element={<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><CreateQuotation /></ProtectedRoute>}/>

           <Route path="/purchase-orders" element={<ProtectedRoute><PurchaseOrders /></ProtectedRoute>}/>
           <Route path="/add-purchase-order" element={<AddPurchase />}/>

           <Route path="/whatsapp" element={<CampaignDashboard />}/>
           <Route path="/whatsapp/dashboard" element={<CampaignDashboard />}/>
           <Route path="/whatsapp/campaigns" element={<Campaigns />}/>
           <Route path="/whatsapp/create" element={<CreateCampaign />}/>  
           <Route path="/whatsapp/templates" element={<Templates />}/>
           <Route path="/whatsapp/reports" element={<CampaignReports />}/>
          
           
          <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
