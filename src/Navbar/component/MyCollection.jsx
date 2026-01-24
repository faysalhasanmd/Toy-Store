import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";

const MyCollection = () => {
  const { user } = useContext(AuthContext);
  const [myMovies, setMyMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  // If user not logged in
  if (!user) {
    return (
      <p className="text-center py-10 text-red-500">
        Please login to see your movie collection.
      </p>
    );
  }

  // Fetch movies when user is available
  useEffect(() => {
    fetch(`http://localhost:3000/movie/my-collection?email=${user.email}`)
      .then((res) => res.json())
      .then((data) => {
        setMyMovies(data);
        setLoading(false);
      });
  }, [user]);

  // 🗑 Delete handler
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this movie?",
    );
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:3000/movie/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setMyMovies((prev) => prev.filter((m) => m._id !== id));
        alert("✅ Movie deleted successfully");
      } else {
        alert("❌ Failed to delete movie");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Something went wrong");
    }
  };

  if (loading) {
    return <p className="text-center py-10 text-gray-500">Loading movies...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 text-center">
        🎥 My Movie Collection
      </h1>

      {myMovies.length === 0 ? (
        <p className="text-center text-gray-500">
          You haven't added any movies yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {myMovies.map((movie) => (
            <div
              key={movie._id}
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

                <div className="mt-4 flex justify-between gap-2">
                  {/* ✅ Details (FIXED) */}
                  <Link
                    to={`/movie/${movie._id}`}
                    className="flex-1 text-center px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                  >
                    Details
                  </Link>

                  {/* Edit */}
                  <Link
                    to={`/edit-movie/${movie._id}`}
                    className="flex-1 text-center px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                  >
                    Edit
                  </Link>

                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(movie._id)}
                    className="flex-1 text-center px-3 py-2 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCollection;
