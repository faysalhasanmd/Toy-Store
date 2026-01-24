import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-700 pt-16 pb-10 shadow-md">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <h2 className="text-3xl font-bold text-teal-500">MovieMaster Pro</h2>
          <p className="text-sm mt-3 text-gray-500">
            Discover, watch, and track your favorite movies — all in one place.
          </p>
        </div>

        {/* Movies Section */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3 text-lg">Movies</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-teal-500 cursor-pointer">
              <Link to="/movies">All Movies</Link>
            </li>
            <li className="hover:text-teal-500 cursor-pointer">
              <Link to="/top-rated">Top Rated</Link>
            </li>
            <li className="hover:text-teal-500 cursor-pointer">
              <Link to="/genres">Genres</Link>
            </li>
            <li className="hover:text-teal-500 cursor-pointer">
              <Link to="/recently-added">Recently Added</Link>
            </li>
          </ul>
        </div>

        {/* About Section */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3 text-lg">About Us</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-teal-500 cursor-pointer">
              <Link to="/about">Who We Are</Link>
            </li>
            <li className="hover:text-teal-500 cursor-pointer">
              <Link to="/contact">Contact</Link>
            </li>
            <li className="hover:text-teal-500 cursor-pointer">
              <Link to="/careers">Careers</Link>
            </li>
            <li className="hover:text-teal-500 cursor-pointer">
              <Link to="/faq">FAQ</Link>
            </li>
          </ul>
        </div>

        {/* Social Section */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3 text-lg">
            Get in Touch
          </h3>
          <p className="text-sm text-gray-500">
            Follow us on social media and stay updated with the latest movies!
          </p>

          <div className="flex gap-4 mt-4 text-xl">
            <a
              href="https://www.facebook.com/"
              className="hover:bg-teal-500 hover:text-white p-2 rounded-full bg-blue-600 text-white transition"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/"
              className="hover:bg-teal-500 hover:text-white p-2 rounded-full bg-pink-500 text-white transition"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.twitter.com/"
              className="hover:bg-teal-500 hover:text-white p-2 rounded-full bg-blue-400 text-white transition"
            >
              <FaTwitter />
            </a>

            <a
              href="https://www.youtube.com/"
              className="hover:bg-teal-500 hover:text-white p-2 rounded-full bg-red-500 text-white transition"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200 mt-14 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} MovieMaster Pro. All Rights Reserved.
        <div className="mt-2">
          <Link to="/terms" className="hover:text-teal-500">
            Terms of Service
          </Link>{" "}
          |
          <Link to="/privacy" className="hover:text-teal-500 ml-2">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
