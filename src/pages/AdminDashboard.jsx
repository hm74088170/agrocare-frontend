import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const admin = JSON.parse(localStorage.getItem("admin"));

  const [stats, setStats] = useState({
    totalExperts: 0,
    totalDiseases: 0,
    totalPlants: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get("/admin/dashboard");

      if (response.data.success) {
        setStats(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  return (
    <div className="max-w-6xl mx-auto px-5 mt-10 mb-10">

      <div className="flex flex-col md:flex-row justify-between items-center">

        <div>
          <h1 className="text-4xl font-bold text-red-800">
            Admin Dashboard
          </h1>

          <p className="text-slate-700 text-lg mt-2">
            Welcome, {admin?.name}
          </p>

          <p className="text-slate-600">
            {admin?.email}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="mt-5 md:mt-0 bg-red-800 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="border-2 border-slate-400 rounded-lg p-6 text-center">
          <h2 className="text-5xl font-bold text-green-700">
            {stats.totalExperts}
          </h2>

          <p className="text-slate-700 font-semibold mt-4">
            Total Experts
          </p>
        </div>

        <div className="border-2 border-slate-400 rounded-lg p-6 text-center">
          <h2 className="text-5xl font-bold text-red-800">
            {stats.totalDiseases}
          </h2>

          <p className="text-slate-700 font-semibold mt-4">
            Total Diseases
          </p>
        </div>

        <div className="border-2 border-slate-400 rounded-lg p-6 text-center">
          <h2 className="text-5xl font-bold text-green-700">
            {stats.totalPlants}
          </h2>

          <p className="text-slate-700 font-semibold mt-4">
            Total Plants
          </p>
        </div>

      </div>

      <div className="flex flex-col md:flex-row justify-center gap-5 mt-12">

        <button
          onClick={() => navigate("/admin/experts")}
          className="bg-slate-300 hover:bg-slate-200 text-red-800 font-semibold px-6 py-3 rounded-lg"
        >
          Manage Experts
        </button>

        <button
          onClick={() => navigate("/admin/diseases")}
          className="bg-slate-300 hover:bg-slate-200 text-red-800 font-semibold px-6 py-3 rounded-lg"
        >
          Manage Diseases
        </button>

      </div>

    </div>
  );
};

export default AdminDashboard;