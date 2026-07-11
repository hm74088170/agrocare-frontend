import { useState } from "react";
import api from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const firebaseUser = userCredential.user;

      const response = await api.post("/experts/login", {
        firebase_uid: firebaseUser.uid,
      });

      localStorage.setItem(
        "expert",
        JSON.stringify(response.data.expert)
      );

      alert("Login Successful");

      navigate("/expert");
    } catch (error) {
      console.log(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert(error.message);
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 mb-10 px-5">

      <h1 className="text-4xl text-red-800 font-bold text-center mb-8">
          Expert Login
        </h1>

      <div className=" flex flex-col items-center border-2 border-slate-500 rounded-lg p-8">

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
          onClick={handleLogin}
          className="bg-red-700 text-white hover:bg-red-900 font-semibold max-w-28 px-5 py-2 rounded-lg"
        >
          Login
        </button>

        <p className="text-center text-slate-700 mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-red-800 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;