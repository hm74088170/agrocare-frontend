import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const ExpertDashboard = () => {
  const [expert, setExpert] = useState(null);
  const [diseases, setDiseases] = useState([]);

  const navigate = useNavigate();

  const fetchDiseases = async (expertId) => {
    try {
      const response = await api.get(`/experts/${expertId}/diseases`);
      setDiseases(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("expert"));

    if (data) {
      setExpert(data);
      fetchDiseases(data.id);
    }
  }, []);

  if (!expert) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-3xl font-bold text-red-800">
          Loading...
        </h2>
      </div>
    );
  }

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this disease?"
    );

    if (!confirmDelete) return;

    try {
      const response = await api.delete(`/disease/${id}`);

      alert(response.data.message);

      fetchDiseases(expert.id);
    } catch (error) {
      console.log(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server Error");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("expert");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="max-w-6xl mx-auto px-5 mt-10 mb-10">

      <div className="flex flex-col md:flex-row justify-between items-center">

        <div>
          <h1 className="text-4xl font-bold text-red-800">
            Welcome Dr. {expert.name}
          </h1>

          <p className="text-slate-700 mt-2">
            {expert.email}
          </p>

          <p className="text-slate-700">
            Specialization : {expert.specialization}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="mt-5 md:mt-0 bg-red-800 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>

      <div className="flex justify-center mt-10">

        <Link to="/add-disease">
          <button className="bg-slate-300 hover:bg-slate-200 text-red-800 font-semibold px-6 py-3 rounded-lg">
            Add Disease
          </button>
        </Link>

      </div>

      <h2 className="text-3xl font-bold text-red-800 mt-12 mb-8 text-center">
        My Diseases
      </h2>

      {diseases.length === 0 ? (
        <p className="text-center text-slate-700 text-lg">
          No diseases added yet.
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">

          {diseases.map((disease) => (

            <div
              key={disease.id}
              className="border-2 border-slate-500 rounded-lg p-5"
            >

              <div className="flex flex-col md:flex-row gap-5">

                <div className="md:w-2/5">

                  {disease.image ? (
                    <img
                      src={disease.image}
                      alt={disease.disease_name}
                      className="w-full h-52 object-cover rounded-lg border-2 border-slate-400"
                    />
                  ) : (
                    <div className="w-full h-52 flex items-center justify-center border-2 border-slate-400 rounded-lg text-slate-500">
                      No Image
                    </div>
                  )}

                </div>

                <div className="md:w-3/5">

                  <h3 className="text-2xl font-bold text-red-800 mb-3">
                    {disease.disease_name}
                  </h3>

                  <p className="text-slate-700">
                    <strong>Plant :</strong> {disease.plant_name}
                  </p>

                  <p className="text-slate-700 mt-2">
                    <strong>Symptoms :</strong> {disease.symptoms}
                  </p>

                </div>

              </div>

              <div className="flex flex-wrap gap-3 mt-6">

                <Link to={`/disease/${disease.id}`}>
                  <button className="bg-slate-300 hover:bg-slate-200 text-red-800 font-semibold px-5 py-2 rounded-lg">
                    View
                  </button>
                </Link>

                <Link to={`/edit-disease/${disease.id}`}>
                  <button className="bg-slate-300 hover:bg-slate-200 text-red-800 font-semibold px-5 py-2 rounded-lg">
                    Edit
                  </button>
                </Link>

                <button
                  onClick={() => handleDelete(disease.id)}
                  className="bg-red-800 hover:bg-red-700 text-white font-semibold px-5 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
};

export default ExpertDashboard;