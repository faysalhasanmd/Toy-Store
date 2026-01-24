import { Link } from "react-router";

const MovieCard = ({ movie }) => {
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
  } = movie;

  return (
    <div
      className="max-w-sm m-2 bg-white rounded-xl shadow-lg overflow-hidden 
                    hover:scale-105 transition flex flex-col h-[620px]"
    >
      {/* Image */}
      <img src={posterUrl} alt={title} className="w-full h-72 object-cover" />

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-xl font-bold mb-1">{title}</h2>

        <p className="text-sm text-gray-500 mb-2">
          {genre} • {releaseYear} • {duration} min
        </p>

        <p className="text-sm mb-2">
          ⭐ <span className="font-semibold">{rating}</span>/10
        </p>

        <p className="text-sm mb-2">
          <span className="font-semibold">Director:</span> {director}
        </p>

        <p className="text-sm mb-2 line-clamp-2">
          <span className="font-semibold">Cast:</span> {cast}
        </p>

        <p className="text-sm text-gray-600 line-clamp-3">{plotSummary}</p>

        <div className="mt-3 text-xs text-gray-500">
          {language} | {country}
        </div>

        {/* ✅ Button always bottom */}
        <Link to={`/movie-details/${_id}`} className="mt-auto">
          <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;
