import React from "react";
import { useLoaderData, Link, useNavigate } from "react-router";

const MovieDetails = () => {
  const movie = useLoaderData();
  const navigate = useNavigate();

  const {
    _id,
    title,
    posterUrl,
    genre,
    releaseYear,
    rating,
    duration,
    director,
    cast,
    plotSummary,
    language,
    country,
    addedBy,
  } = movie;

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this movie?",
    );
    if (!confirmDelete) return;

    const res = await fetch(`http://localhost:3000/movie/${_id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      alert("✅ Movie deleted successfully");
      navigate("/all-movie");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Back */}
        <Link
          to="/all-movie"
          className="inline-block mb-6 text-gray-300 hover:text-orange-500 transition"
        >
          ← Back to Movies
        </Link>

        <div className="grid lg:grid-cols-3 gap-10 items-start">
          {/* 🎬 Poster with Hover Effect */}
          <div className="group relative overflow-hidden rounded-2xl shadow-2xl">
            <img
              src={posterUrl}
              alt={title}
              className="w-full h-[520px] object-cover
                         transition-transform duration-700
                         group-hover:scale-110"
            />

            {/* Overlay */}
            <div
              className="absolute inset-0 bg-gradient-to-t
                         from-black/90 via-black/50 to-transparent
                         opacity-0 group-hover:opacity-100
                         transition duration-700"
            />

            {/* Hover Info */}
            <div
              className="absolute inset-0 flex flex-col justify-end p-6
                         translate-y-12 group-hover:translate-y-0
                         opacity-0 group-hover:opacity-100
                         transition-all duration-700"
            >
              <h2 className="text-2xl font-bold">{title}</h2>
              <p className="text-sm text-gray-300">
                {genre} • {releaseYear}
              </p>

              <div className="flex items-center gap-2 mt-2">
                <span className="text-yellow-400">⭐</span>
                <span className="font-semibold">{rating}</span>
                <span className="text-sm text-gray-300">/10</span>
              </div>
            </div>
          </div>

          {/* 📄 Movie Details */}
          <div className="lg:col-span-2">
            <span className="inline-block px-4 py-1 mb-3 rounded-full bg-indigo-600 text-sm">
              {genre}
            </span>

            <h1 className="text-4xl lg:text-5xl font-extrabold mb-4">
              {title}
            </h1>

            <div className="flex flex-wrap gap-6 text-gray-300 mb-6">
              <span>📅 {releaseYear}</span>
              <span>⏱ {duration} min</span>
              <span>🌍 {country}</span>
              <span>🗣 {language}</span>
            </div>

            <p className="text-lg leading-relaxed text-gray-300 mb-8">
              {plotSummary}
            </p>

            {/* Info Grid */}
            <div className="grid sm:grid-cols-2 gap-6 text-gray-300 mb-10">
              <p>
                <span className="font-semibold text-white">Director:</span>{" "}
                {director}
              </p>
              <p>
                <span className="font-semibold text-white">Cast:</span> {cast}
              </p>
              <p>
                <span className="font-semibold text-white">Rating:</span>{" "}
                {rating}/10
              </p>
              <p>
                <span className="font-semibold text-white">Added by:</span>{" "}
                {addedBy}
              </p>
            </div>

            {/* 🔥 Actions */}
            <div className="flex flex-wrap gap-4">
              <Link
                to={`/edit-movie/${_id}`}
                className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 rounded-lg font-semibold text-black transition"
              >
                ✏️ Edit Movie
              </Link>

              <button
                onClick={handleDelete}
                className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition"
              >
                🗑 Delete Movie
              </button>

              <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold transition">
                ▶ Watch Trailer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
