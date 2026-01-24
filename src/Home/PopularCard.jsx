import React, { useEffect } from "react";
import { useLoaderData, useNavigate } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";

const PopularCard = () => {
  const popular = useLoaderData();
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const handleCardClick = (id) => {
    navigate(`/movie-details/${id}`);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 rounded-3xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {popular
          .filter((movie) => movie.rating >= 9)
          .map((movie) => (
            <div
              key={movie._id}
              data-aos="fade-up"
              onClick={() => handleCardClick(movie._id)}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl 
                         transform hover:-translate-y-2 transition duration-300 
                         overflow-hidden cursor-pointer"
            >
              <div className="relative">
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="w-full h-64 sm:h-72 md:h-80 object-cover"
                />
                <span className="absolute top-2 left-2 bg-yellow-400 text-black font-semibold text-sm px-2 py-1 rounded-md shadow-md">
                  ⭐ {movie.rating}
                </span>
              </div>

              <div className="p-4 text-center">
                <h3 className="text-lg sm:text-xl font-bold text-gray-700 hover:text-gray-900 transition">
                  {movie.title}
                </h3>
                <p className="text-gray-500 text-sm mt-2">
                  {movie.genre} • {movie.releaseYear}
                </p>
              </div>
            </div>
          ))}
      </div>
    </section>
  );
};

export default PopularCard;
