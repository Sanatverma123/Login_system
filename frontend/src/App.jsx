import { BrowserRouter, Routes, Route } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary.jsx";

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

const withPageBoundary = (element) => <ErrorBoundary>{element}</ErrorBoundary>;

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter basename="/Login_system">
        <Toast />
        <ConfirmDeleteModal />

        <ErrorBoundary>
        <Routes>
          <Route path="/" element={withPageBoundary(<Login />)} />
          <Route path="/login" element={withPageBoundary(<Login />)} />

          <Route element={<ProtectedRoute />}><Route path="/dashboard" element={withPageBoundary(<Dashboard />)} />

          <Route path="/customers" element={withPageBoundary(<Customers />)} />
          <Route path="/theme-settings" element={withPageBoundary(<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><ThemeSettings /></ProtectedRoute>)} />
          <Route path="/add-customer" element={withPageBoundary(<AddCustomer />)} />
          <Route path="/edit-customer/:id" element={withPageBoundary(<EditCustomer />)} />

          <Route path="/products" element={withPageBoundary(<Products />)} />
          <Route path="/add-product" element={withPageBoundary(<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><AddProduct /></ProtectedRoute>)} />
          <Route path="/edit-product/:id" element={withPageBoundary(<EditProduct />)} />

          <Route path="/suppliers" element={withPageBoundary(<Suppliers />)} />
          <Route path="/add-supplier" element={withPageBoundary(<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><AddSupplier /></ProtectedRoute>)} />
          <Route path="/edit-supplier/:id" element={withPageBoundary(<EditSupplier />)} />

          <Route path="/tasks" element={withPageBoundary(<Tasks />)} />
          <Route path="/add-task" element={withPageBoundary(<AddTask />)} />
          <Route path="/edit-task/:id" element={withPageBoundary(<EditTask />)} />

          <Route path="/performa-invoice" element={withPageBoundary(<PerformaInvoice />)} />
          <Route path="/add-invoice" element={withPageBoundary(<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><NewPerforma /></ProtectedRoute>)} />
          <Route path="/performa-invoice/pdf" element={withPageBoundary(<InvoicePDF />)} />

          {/* ADMIN ONLY EMPLOYEE ROUTES */}
          <Route path="/employees" element={withPageBoundary(<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><Employees /></ProtectedRoute>)} />
          <Route path="/add-employee" element={withPageBoundary(<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><AddEmployee /></ProtectedRoute>)} />
          <Route path="/edit-employee/:id" element={withPageBoundary(<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><EditEmployee /></ProtectedRoute>)} />

          <Route path="/quotation"element={withPageBoundary(<ProtectedRoute><Quotation /></ProtectedRoute>)}/>
          <Route path="/add-quotation"element={withPageBoundary(<ProtectedRoute roles={[ROLE.SUPER_ADMIN]}><CreateQuotation /></ProtectedRoute>)}/>

           <Route path="/purchase-orders" element={withPageBoundary(<ProtectedRoute><PurchaseOrders /></ProtectedRoute>)}/>
           <Route path="/add-purchase-order" element={withPageBoundary(<AddPurchase />)}/>

           <Route path="/whatsapp" element={withPageBoundary(<CampaignDashboard />)}/>
           <Route path="/whatsapp/dashboard" element={withPageBoundary(<CampaignDashboard />)}/>
           <Route path="/whatsapp/campaigns" element={withPageBoundary(<Campaigns />)}/>
           <Route path="/whatsapp/create" element={withPageBoundary(<CreateCampaign />)}/>  
           <Route path="/whatsapp/templates" element={withPageBoundary(<Templates />)}/>
           <Route path="/whatsapp/reports" element={withPageBoundary(<CampaignReports />)}/>
          
           
          <Route path="*" element={withPageBoundary(<NotFound />)} />
          </Route>
        </Routes>
        </ErrorBoundary>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
