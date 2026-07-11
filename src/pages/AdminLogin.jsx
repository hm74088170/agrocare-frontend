import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/admin/login", formData);

      if (response.data.success) {
        localStorage.setItem(
          "admin",
          JSON.stringify(response.data.admin)
        );

        alert(response.data.message);

        navigate("/admin/dashboard");
      }
    } catch (error) {
      console.log(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server Error");
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 mb-10 px-5">

      <h1 className="text-red-800 text-4xl font-bold text-center">
        Admin Login
      </h1>

      <p className="text-slate-700 text-lg text-center mt-4">
        Login to manage experts and plant diseases.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center mt-10 p-5 border-2 border-slate-500 rounded-lg"
      >

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full md:w-90 mt-2 p-2 text-slate-700 border-2 border-slate-400 rounded-lg"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          className="w-full md:w-90 mt-4 p-2 text-slate-700 border-2 border-slate-400 rounded-lg"
          required
        />

        <button
          type="submit"
          className="mt-6 bg-red-700 text-white hover:bg-red-900 font-semibold px-8 py-2 rounded-lg"
        >
          Login
        </button>

      </form>

    </div>
  );
};

export default AdminLogin;