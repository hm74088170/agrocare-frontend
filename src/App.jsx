import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SearchResult from "./pages/SearchResult";
import DiseaseDetails from "./pages/DiseaseDetails";
import Login from "./pages/Login";
import ExpertDashboard from "./pages/ExpertDashboard";
import Home from "./pages/Home";
import Register from "./pages/Register";
import AddDisease from "./pages/AddDisease";
import EditDisease from "./pages/EditDisease";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ManageExperts from "./pages/ManageExperts";
import ManageDiseases from "./pages/ManageDiseases";
import AdminProtectedRoute from "./components/AdminProtectedRoute";


const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResult />} />
        <Route path="/disease/:id" element={<DiseaseDetails />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/expert"
          element={
            <ProtectedRoute>
              <ExpertDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/register" element={<Register />} />
        <Route
          path="/add-disease"
          element={
            <ProtectedRoute>
              <AddDisease />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-disease/:id"
          element={
            <ProtectedRoute>
              <EditDisease />
            </ProtectedRoute>
          }
        />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/experts"
          element={
            <AdminProtectedRoute>
              <ManageExperts />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/diseases"
          element={
            <AdminProtectedRoute>
              <ManageDiseases />
            </AdminProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
