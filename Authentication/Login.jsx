import React, { useRef, useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../src/Provider/AuthProvider";
import {
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithPopup,
} from "firebase/auth";
import Swal from "sweetalert2";
import { auth } from "../firebase.init";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";

const Login = () => {
  const { loggedIn } = useContext(AuthContext);
  const emailRef = useRef();
  const googleProvider = new GoogleAuthProvider();
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Movie Master Pro | Login";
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

  const loginHandler = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    loggedIn(email, password)
      .then(() => {
        Swal.fire({ title: "LogIn Successfully!", icon: "success" });
        navigate("/");
      })
      .catch((e) => console.log(e));
  };

  const handleGoogle = () => {
    signInWithPopup(auth, googleProvider)
      .then(async (res) => {
        const user = res.user;
        await saveUserToDB(user.displayName || "Anonymous", user.email);
        Swal.fire({ title: "LogIn Successfully!", icon: "success" });
        navigate("/");
      })
      .catch((e) => console.log(e));
  };

  const forgetPassword = () => {
    const email = emailRef.current.value;
    if (!email) {
      return Swal.fire({
        title: "Please enter your email first!",
        icon: "warning",
      });
    }
    sendPasswordResetEmail(auth, email)
      .then(() => {
        Swal.fire({ title: "Please check your email!", icon: "info" });
        window.open("https://mail.google.com/mail/u/0/#inbox", "_blank");
      })
      .catch((e) => console.log(e));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-md rounded-xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Login
        </h1>

        <form onSubmit={loginHandler} className="space-y-4">
          <input
            type="email"
            name="email"
            ref={emailRef}
            placeholder="Email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            required
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition pr-10"
              required
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-500 cursor-pointer"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button
            type="button"
            onClick={forgetPassword}
            className="text-sm text-blue-500 hover:underline"
          >
            Forgot password?
          </button>

          <button className="w-full py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition">
            Login with Email
          </button>

          <button
            type="button"
            onClick={handleGoogle}
            className="w-full py-3 bg-red-500 text-white font-medium rounded-lg flex items-center justify-center gap-2 hover:bg-red-600 transition"
          >
            <FaGoogle /> Login with Google
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600">
          New User?{" "}
          <Link
            to="/auth/register"
            className="text-blue-500 font-medium hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
