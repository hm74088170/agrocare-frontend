import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

const DiseaseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [disease, setDisease] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDisease();
  }, []);

  const fetchDisease = async () => {
    try {
      const response = await api.get(`/disease/${id}`);
      setDisease(response.data);
    } catch (error) {
      console.log(error);
      setDisease(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-3xl font-bold text-red-800">
          Loading...
        </h2>
      </div>
    );
  }

  if (!disease) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-3xl font-bold text-red-800">
          Disease Not Found
        </h2>

        <button
          onClick={() => navigate(-1)}
          className="mt-6 bg-slate-400 hover:bg-slate-300 text-red-800 font-semibold px-6 py-2 rounded-lg"
        >
          ← Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-10 mb-10 px-5">

      <button
        onClick={() => navigate(-1)}
        className="bg-slate-300 hover:bg-slate-200 text-red-800 font-semibold px-5 py-2 rounded-lg"
      >
        ← Back to Dashboard
      </button>

      <h1 className="text-red-800 text-4xl font-bold text-center mt-8">
        {disease.disease_name}
      </h1>

      <div className="mt-10 border-2 border-slate-500 rounded-lg p-8">

        <div className="grid md:grid-cols-2 gap-10 items-start">

          <div className="flex justify-center">
            {disease.image ? (
              <img
                src={disease.image}
                alt={disease.disease_name}
                className="w-full max-w-md h-[420px] object-cover border-2 border-slate-400 rounded-lg"
              />
            ) : (
              <div className="w-full max-w-md h-[420px] border-2 border-slate-400 rounded-lg flex items-center justify-center text-slate-500">
                No Image Available
              </div>
            )}
          </div>

          <div className="space-y-6">

            <div>
              <h2 className="text-xl font-bold text-red-800 mb-2">
                Plant Name
              </h2>
              <p className="text-slate-700">
                {disease.plant_name}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-red-800 mb-2">
                Symptoms
              </h2>
              <p className="text-slate-700 leading-7">
                {disease.symptoms}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-red-800 mb-2">
                Medicine
              </h2>
              <p className="text-slate-700 leading-7">
                {disease.medicine}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-red-800 mb-2">
                Prevention
              </h2>
              <p className="text-slate-700 leading-7">
                {disease.prevention}
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default DiseaseDetails;