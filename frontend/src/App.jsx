import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Customers from "./Pages/Customers/Customers";
import Login from "./Pages/Login/Login";

import Dashboard from "./Pages/DashBoard/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="*" element={<Navigate to="/login" replace />} />
        <Route path="/customers" element={<Customers />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;