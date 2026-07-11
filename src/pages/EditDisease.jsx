import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const EditDisease = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    disease_name: "",
    plant_name: "",
    symptoms: "",
    medicine: "",
    prevention: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDisease();
  }, []);

  const fetchDisease = async () => {
    try {
      const response = await api.get(`/disease/${id}`);

      setFormData({
        disease_name: response.data.disease_name,
        plant_name: response.data.plant_name,
        symptoms: response.data.symptoms,
        medicine: response.data.medicine,
        prevention: response.data.prevention,
      });

      setPreview(response.data.image);
    } catch (error) {
      console.log(error);
      alert("Failed to load disease.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    setImage(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      data.append("disease_name", formData.disease_name);
      data.append("plant_name", formData.plant_name);
      data.append("symptoms", formData.symptoms);
      data.append("medicine", formData.medicine);
      data.append("prevention", formData.prevention);

      if (image) {
        data.append("image", image);
      }

      data.append("_method", "PUT");

      const response = await api.post(`/disease/${id}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert(response.data.message);

      navigate("/expert");
    } catch (error) {
      console.log(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server Error");
      }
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

  return (
    <div className="max-w-4xl mx-auto mt-10 mb-10 px-5">

      <h1 className="text-red-800 text-4xl font-bold text-center">
        Edit Plant Disease
      </h1>

      <p className="text-slate-700 text-lg text-center mt-4">
        Update disease information.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center mt-10 p-8 border-2 border-slate-500 rounded-lg"
      >

        <input
          type="text"
          name="disease_name"
          placeholder="Disease Name"
          value={formData.disease_name}
          onChange={handleChange}
          className="w-full md:w-96 mt-2 p-3 text-slate-700 border-2 border-slate-400 rounded-lg"
          required
        />

        <input
          type="text"
          name="plant_name"
          placeholder="Plant Name"
          value={formData.plant_name}
          onChange={handleChange}
          className="w-full md:w-96 mt-4 p-3 text-slate-700 border-2 border-slate-400 rounded-lg"
          required
        />

        <textarea
          rows="4"
          name="symptoms"
          placeholder="Symptoms"
          value={formData.symptoms}
          onChange={handleChange}
          className="w-full md:w-96 mt-4 p-3 text-slate-700 border-2 border-slate-400 rounded-lg"
          required
        />

        <textarea
          rows="3"
          name="medicine"
          placeholder="Medicine"
          value={formData.medicine}
          onChange={handleChange}
          className="w-full md:w-96 mt-4 p-3 text-slate-700 border-2 border-slate-400 rounded-lg"
          required
        />

        <textarea
          rows="3"
          name="prevention"
          placeholder="Prevention"
          value={formData.prevention}
          onChange={handleChange}
          className="w-full md:w-96 mt-4 p-3 text-slate-700 border-2 border-slate-400 rounded-lg"
          required
        />

        <div className="w-full md:w-96 mt-5">
          <label className="block text-slate-700 font-semibold mb-2">
            Change Disease Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border-2 border-slate-400 rounded-lg p-2"
          />
        </div>

        {preview && (
          <div className="mt-6 text-center">

            <p className="text-red-800 font-semibold mb-3">
              Image Preview
            </p>

            <img
              src={preview}
              alt="Preview"
              className="w-72 mx-auto border-2 border-slate-400 rounded-lg"
            />

          </div>
        )}

        <div className="flex gap-4 mt-8">

          <button
            type="button"
            onClick={() => navigate("/expert")}
            className="bg-slate-300 hover:bg-slate-200 text-red-800 font-semibold px-6 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="bg-slate-300 hover:bg-slate-200 text-red-800 font-semibold px-6 py-2 rounded-lg"
          >
            Update Disease
          </button>

        </div>

      </form>

    </div>
  );
};

export default EditDisease;