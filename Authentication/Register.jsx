import React, { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../src/Provider/AuthProvider";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase.init";
import Swal from "sweetalert2";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";

const Register = () => {
  const googleProvider = new GoogleAuthProvider();
  const { createUser, setUser, updateUser } = useContext(AuthContext);
  const [validPass, setValidPass] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    document.title = "Movie Master Pro | Register";
  }, []);

  const saveUserToDB = async (name, email) => {
    try {
      await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
    } catch (err) {
      console.error("User save failed:", err);
    }
  };

  const handleGoogleAcc = () => {
    signInWithPopup(auth, googleProvider)
      .then(async (res) => {
        const user = res.user;
        await saveUserToDB(user.displayName || "Anonymous", user.email);

        Swal.fire({
          title: "Registration Successfully!",
          icon: "success",
        });
        navigate("/");
      })
      .catch((e) => console.log(e));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    if (password.length < 6) {
      setError("Password must be at least 6 characters!");
      return;
    } else if (!/[A-Z]/.test(password)) {
      setError("Password must contain at least one uppercase letter!");
      return;
    } else if (!/[a-z]/.test(password)) {
      setError("Password must contain at least one lowercase letter!");
      return;
    } else {
      setValidPass("Password is valid, Registration Successfully!");
      setError("");
    }

    createUser(email, password)
      .then((res) => {
        const user = res.user;
        updateUser({ displayName: name, photoURL: photo })
          .then(async () => {
            setUser(user);
            await saveUserToDB(name, email);

            Swal.fire({
              title: "Registration Successfully!",
              icon: "success",
            });
            navigate("/");
          })
          .catch((e) => console.log(e));
      })
      .catch((e) => console.log(e));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-md rounded-xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Register
        </h1>

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            name="name"
            placeholder="Your Name"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
          <input
            name="photo"
            placeholder="Photo URL"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition pr-10"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-500 cursor-pointer"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {error && <p className="text-red-500">{error}</p>}
          {validPass && <p className="text-green-500">{validPass}</p>}

          <button className="w-full py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition">
            Register
          </button>

          <button
            type="button"
            onClick={handleGoogleAcc}
            className="w-full py-3 bg-red-500 text-white font-medium rounded-lg flex items-center justify-center gap-2 hover:bg-red-600 transition"
          >
            <FaGoogle /> Register with Google
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600">
          Already have an account?{" "}
          <Link
            to="/auth/login"
            className="text-blue-500 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
