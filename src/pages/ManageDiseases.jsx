import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const ManageDiseases = () => {
  const [diseases, setDiseases] = useState([]);

  useEffect(() => {
    fetchDiseases();
  }, []);

  const fetchDiseases = async () => {
    try {
      const response = await api.get("/admin/diseases");

      if (response.data.success) {
        setDiseases(response.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteDisease = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this disease?"
    );

    if (!confirmDelete) return;

    try {
      const response = await api.delete(`/admin/diseases/${id}`);

      alert(response.data.message);

      fetchDiseases();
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
    <div className="max-w-7xl mx-auto px-5 mt-10 mb-10">

      <div className="flex flex-col md:flex-row justify-between items-center mb-8">

        <h1 className="text-4xl font-bold text-red-800">
          Manage Diseases
        </h1>

        <Link to="/admin/dashboard">
          <button className="mt-4 md:mt-0 bg-slate-300 hover:bg-slate-200 text-red-800 font-semibold px-6 py-2 rounded-lg">
            Back
          </button>
        </Link>

      </div>

      <div className="overflow-x-auto border-2 border-slate-500 rounded-lg">

        <table className="min-w-full border-collapse">

          <thead className="bg-slate-300">

            <tr>

              <th className="border border-slate-500 px-4 py-3 text-red-800">
                ID
              </th>

              <th className="border border-slate-500 px-4 py-3 text-red-800">
                Disease
              </th>

              <th className="border border-slate-500 px-4 py-3 text-red-800">
                Plant
              </th>

              <th className="border border-slate-500 px-4 py-3 text-red-800">
                Medicine
              </th>

              <th className="border border-slate-500 px-4 py-3 text-red-800">
                Expert
              </th>

              <th className="border border-slate-500 px-4 py-3 text-red-800">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {diseases.length === 0 ? (

              <tr>
                <td
                  colSpan="6"
                  className="text-center py-6 text-slate-700"
                >
                  No Diseases Found
                </td>
              </tr>

            ) : (

              diseases.map((disease, index) => (

                <tr
                  key={disease.id}
                  className={`${
                    index % 2 === 0 ? "bg-white" : "bg-slate-100"
                  } hover:bg-slate-200 transition`}
                >

                  <td className="border border-slate-300 px-4 py-3 text-center text-slate-700">
                    {disease.id}
                  </td>

                  <td className="border border-slate-300 px-4 py-3 text-slate-700">
                    {disease.disease_name}
                  </td>

                  <td className="border border-slate-300 px-4 py-3 text-slate-700">
                    {disease.plant_name}
                  </td>

                  <td className="border border-slate-300 px-4 py-3 text-slate-700">
                    {disease.medicine}
                  </td>

                  <td className="border border-slate-300 px-4 py-3 text-slate-700">
                    {disease.expert?.name || "N/A"}
                  </td>

                  <td className="border border-slate-300 px-4 py-3 text-center">

                    <button
                      onClick={() => deleteDisease(disease.id)}
                      className="bg-red-800 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default ManageDiseases;