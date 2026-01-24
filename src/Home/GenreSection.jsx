import React, { useEffect } from "react";
import { useNavigate } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";

const genres = [
  { name: "Action", icon: "🎬" },
  { name: "Drama", icon: "🎭" },
  { name: "Comedy", icon: "😂" },
  { name: "Horror", icon: "👻" },
  { name: "Romance", icon: "💕" },
  { name: "Thriller", icon: "🔪" },
  { name: "Sci-Fi", icon: "🚀" },
  { name: "Adventure", icon: "🧭" },
  { name: "Fantasy", icon: "🧙‍♂️" },
  { name: "Animation", icon: "🐭" },
];

const GenreSection = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const handleGenreClick = (genreName) => {
    // 👉 শুধু genre page এ navigate করবে
    navigate(`/genre/${encodeURIComponent(genreName)}`);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
        <hr className="flex-1 border-t-2 border-gray-200" />
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-indigo-600 whitespace-nowrap">
          Browse by <span className="text-pink-500">Genre</span>
        </h2>
        <hr className="flex-1 border-t-2 border-gray-200" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
        {genres.map((genre, index) => (
          <div
            key={index}
            data-aos="fade-up"
            onClick={() => handleGenreClick(genre.name)}
            className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer p-6 flex flex-col items-center justify-center hover:-translate-y-2"
          >
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
              {genre.icon}
            </div>
            <p className="text-lg sm:text-xl font-semibold text-gray-700 group-hover:text-indigo-600 transition-colors duration-300">
              {genre.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GenreSection;
