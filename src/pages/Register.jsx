import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import api from "../services/api";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const firebase_uid = userCredential.user.uid;

      await api.post("/experts/register", {
        firebase_uid,
        name,
        email,
        specialization,
      });

      alert("Registration Successful!");

      navigate("/login");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 mb-10 px-5">
        <h1 className="text-4xl text-red-800 font-bold text-center mb-8">
          Expert Registration
        </h1>

      <div className="flex flex-col items-center border-2 border-slate-500 rounded-lg p-8">

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 mb-4 border-2 border-slate-400 rounded-lg text-slate-700 focus:outline-none"
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-4 border-2 border-slate-400 rounded-lg text-slate-700 focus:outline-none"
        />

        <input
          type="text"
          placeholder="Specialization"
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
          className="w-full p-2 mb-4 border-2 border-slate-400 rounded-lg text-slate-700 focus:outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-6 border-2 border-slate-400 rounded-lg text-slate-700 focus:outline-none"
        />

        <button
          onClick={handleRegister}
          className="bg-red-700 text-white hover:bg-red-900 font-semibold max-w-28 px-5 py-2 rounded-lg"
        >
          Register
        </button>

      </div>

    </div>
  );
};

export default Register;