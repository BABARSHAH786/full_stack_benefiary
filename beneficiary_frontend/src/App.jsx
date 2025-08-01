

// new
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import BeneficiaryManagement from "./components/BeneficiaryManagement.jsx";
import StaffManagement from "./components/StaffManagement.jsx";
import BeneficiaryDetail from "./components/BeneficiaryDetail.jsx";
import ReceptionistDashboard from "./components/ReceptionistDashboard.jsx";
import StaffDashboard from "./components/StaffDashboard.jsx";

export default function App() {
  const token = localStorage.getItem("token");

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={token ? <AdminDashboard /> : <Navigate to="/login" />}
      />
      <Route path="/beneficiaries" element={token ? <BeneficiaryManagement /> : <Navigate to="/login" />} />
      <Route
        path="/staff"
        element={token ? <StaffManagement /> : <Navigate to="/login" />}
      />
      <Route path="/beneficiaries/:id" element={<BeneficiaryDetail />} />
      <Route path="/receptionist" element={<ReceptionistDashboard />} />
      <Route path="/staff/dashboard" element={<StaffDashboard />} />



    </Routes>
    
  );
}
