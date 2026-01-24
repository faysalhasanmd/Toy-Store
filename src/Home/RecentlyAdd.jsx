import React, { useEffect } from "react";
import { useLoaderData, Link } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";

const RecentlyAdd = () => {
  const recent = useLoaderData();

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const recentSix = recent?.slice(0, 6);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 rounded-3xl">
      {/* <h1 className="text-3xl sm:text-4xl font-extrabold mb-10 text-center text-gray-800">
        🎬 Recently Added Movies
      </h1> */}

      {recentSix?.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No recent movies found.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {recentSix.map((movie) => (
            <div
              key={movie._id}
              data-aos="fade-up"
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition duration-300 overflow-hidden"
            >
              {/* Poster */}
              <div className="relative group">
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <Link
                    to={`/movie-details/${movie._id}`}
                    className="bg-white text-black px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-200 transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 text-center sm:text-left">
                <h2 className="text-lg sm:text-xl font-bold mb-1 line-clamp-1 text-gray-700 hover:text-gray-900 transition">
                  {movie.title}
                </h2>

                <p className="text-sm text-gray-500 mb-2">
                  {movie.genre} • {movie.releaseYear}
                </p>

                <p className="text-sm mb-2">
                  ⭐ <span className="font-semibold">{movie.rating}</span> / 10
                </p>

                <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                  {movie.plotSummary}
                </p>

                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{movie.duration} min</span>
                  <span>{movie.language}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default RecentlyAdd;
