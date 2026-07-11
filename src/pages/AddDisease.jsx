import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AddDisease = () => {
  const navigate = useNavigate();

  const expert = JSON.parse(localStorage.getItem("expert"));

  const [formData, setFormData] = useState({
    disease_name: "",
    plant_name: "",
    symptoms: "",
    medicine: "",
    prevention: "",
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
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
      data.append("expert_id", expert.id);

      if (image) {
        data.append("image", image);
      }

      const response = await api.post("/diseases", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert(response.data.message);

      setFormData({
        disease_name: "",
        plant_name: "",
        symptoms: "",
        medicine: "",
        prevention: "",
      });

      setImage(null);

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

  return (
    <div className="max-w-4xl mx-auto mt-10 mb-10 px-5">

      <h1 className="text-red-800 text-4xl font-bold text-center">
        Add Plant Disease
      </h1>

      <p className="text-slate-700 text-lg text-center mt-4">
        Enter complete disease information for farmers.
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
            Upload Disease Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full border-2 border-slate-400 rounded-lg p-2"
          />
        </div>

        {image && (
          <div className="mt-6 text-center">

            <p className="text-red-800 font-semibold mb-3">
              Image Preview
            </p>

            <img
              src={URL.createObjectURL(image)}
              alt="Preview"
              className="w-72 mx-auto rounded-lg border-2 border-slate-400"
            />

          </div>
        )}

        <div className="flex gap-4 mt-8">

          <button
            type="button"
            onClick={() => navigate("/expert")}
            className="bg-slate-400 hover:bg-slate-300 text-red-800 font-semibold px-6 py-2 rounded-lg"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="bg-slate-400 hover:bg-slate-300 text-red-800 font-semibold px-6 py-2 rounded-lg"
          >
            Save Disease
          </button>

        </div>

      </form>

    </div>
  );
};

export default AddDisease;