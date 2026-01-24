import React from "react";
import { Link, useParams } from "react-router";

const MovieUpdateSuccess = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white flex items-center justify-center px-4">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-2xl text-center max-w-md w-full">
        <div className="text-6xl mb-4">✅</div>

        <h1 className="text-3xl font-bold mb-4">Movie Updated Successfully!</h1>

        <p className="text-gray-300 mb-8">
          Your movie information has been updated without any issues.
        </p>

        <div className="flex flex-col gap-4">
          <Link
            to={`/movie-details/${id}`}
            className="bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg font-semibold transition"
          >
            🎬 View Movie Details
          </Link>

          <Link
            to="/all-movie"
            className="bg-gray-700 hover:bg-gray-600 py-3 rounded-lg font-semibold transition"
          >
            📂 Back to All Movies
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MovieUpdateSuccess;
