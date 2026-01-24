import React, { useContext, useEffect } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import userImg from "../assets/user.png";
import Swal from "sweetalert2";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  useEffect(() => {
    document.title = "Kids Toy Store | Nav";
  }, []);
  const userLogOut = () => {
    logOut().then(() => {
      Swal.fire({
        title: "LogOut Successfully!",
        icon: "success",
        draggable: true,
      });
    });
  };
  const activeClass = "border-l-2 border-r-2 border-teal-500 font-bold";
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown z-10">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? activeClass : "")}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/all-movie"
                className={({ isActive }) => (isActive ? activeClass : "")}
              >
                All Movie
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/my-collection"
                className={({ isActive }) => (isActive ? activeClass : "")}
              >
                My Collection
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/add-movie"
                className={({ isActive }) => (isActive ? activeClass : "")}
              >
                Add Movie
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/my-profile"
                className={({ isActive }) => (isActive ? activeClass : "")}
              >
                My Profile
              </NavLink>
            </li>
          </ul>
        </div>
        <Link
          to="/"
          className="btn btn-ghost text-[18px] sm:text-2xl md:text-3xl lg:text-3xl font-bold"
        >
          <span className="text-teal-500">Kids</span>{" "}
          <span className="text-pink-500">Toy</span>{" "}
          <span className="text-teal-500">Store</span>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-semibold text-gray-600">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? activeClass : "")}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/all-movie"
              className={({ isActive }) => (isActive ? activeClass : "")}
            >
              All Movie
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/my-collection"
              className={({ isActive }) => (isActive ? activeClass : "")}
            >
              My Collection
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/add-movie"
              className={({ isActive }) => (isActive ? activeClass : "")}
            >
              Add Movie
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/my-profile"
              className={({ isActive }) => (isActive ? activeClass : "")}
            >
              My Profile
            </NavLink>
          </li>
        </ul>
      </div>
      <div className="navbar-end flex items-center gap-2">
        {user ? (
          <div className="relative group">
            <img
              className="w-[45px] h-[45px] rounded-full cursor-pointer"
              src={user.photoURL || userImg}
              alt="User"
            />
            <span
              className="absolute bottom-[-30px] z-10 left-1/2 -translate-x-1/2 whitespace-nowrap
                       bg-gray-800 text-white text-sm px-2 py-1 rounded opacity-0
                       group-hover:opacity-100 transition-opacity"
            >
              {user.displayName || "User"}
            </span>
          </div>
        ) : (
          <img src={userImg} alt="User" />
        )}

        {user ? (
          <button
            onClick={userLogOut}
            className="btn btn-outline hover:bg-blue-500 hover:text-white"
          >
            LogOut
          </button>
        ) : (
          <NavLink to="/auth/login">
            <button className="btn btn-outline hover:bg-blue-500 hover:text-white">
              LogIn
            </button>
          </NavLink>
        )}
      </div>
    </div>
  );
};

export default Navbar;
