import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router";

const GenreMovies = () => {
  const { genre } = useParams();
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:3000/movie/genre/${genre}`)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Genre fetch error:", err);
        setLoading(false);
      });
  }, [genre]);

  if (loading) {
    return (
      <p className="text-center py-10 text-gray-500">
        Loading {decodeURIComponent(genre)} movies...
      </p>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center gap-2 bg-orange-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition"
      >
        ⟵ Back
      </button>

      <h1 className="text-3xl font-bold mb-8 text-center text-indigo-600">
        🎬 {decodeURIComponent(genre)} Movies
      </h1>

      {movies.length === 0 ? (
        <p className="text-center text-gray-500">
          No movies found in this genre.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <Link
              key={movie._id}
              to={`/movie/${movie._id}`}
              className="bg-white rounded-xl shadow hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-4">
                <h2 className="text-lg font-semibold truncate">
                  {movie.title}
                </h2>
                <p className="text-sm text-gray-500">
                  {movie.genre} • {movie.releaseYear}
                </p>
                <p className="text-sm text-yellow-500 mt-1">
                  ⭐ {movie.rating}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default GenreMovies;
