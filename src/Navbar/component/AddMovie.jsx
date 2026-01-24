import { useContext, useState } from "react";
// import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import { AuthContext } from "../../Provider/AuthProvider";
import Swal from "sweetalert2";

const AddMovie = () => {
  const { user } = useContext(AuthContext);
  // const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleAddMovie = async (e) => {
    e.preventDefault();
    setLoading(true);

    const movie = {
      title: e.target.title.value,
      genre: e.target.genre.value,
      releaseYear: Number(e.target.releaseYear.value),
      director: e.target.director.value,
      cast: e.target.cast.value,
      rating: Number(e.target.rating.value),
      duration: Number(e.target.duration.value),
      plotSummary: e.target.plotSummary.value,
      posterUrl: e.target.posterUrl.value,
      language: e.target.language.value,
      country: e.target.country.value,
      addedBy: user?.email || "user5@example.com",
    };

    try {
      const res = await fetch("http://localhost:3000/movie", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(movie),
      });

      const data = await res.json();

      if (data.insertedId) {
        Swal.fire({
          title: "🎉 Movie added successfully!",
          icon: "success",
          draggable: true,
        });
        // navigate("/movies/my-collection");
        e.target.reset();
      } else {
        toast.error("Failed to add movie");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center text-indigo-600 mb-8">
          Add Movie
        </h2>

        <form
          onSubmit={handleAddMovie}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <input
            name="title"
            placeholder="Movie Title"
            className="input"
            required
          />
          <input name="genre" placeholder="Genre" className="input" required />
          <input
            type="number"
            name="releaseYear"
            placeholder="Release Year"
            className="input"
            required
          />
          <input
            name="director"
            placeholder="Director"
            className="input"
            required
          />
          <input name="cast" placeholder="Cast" className="input" required />
          <input
            type="number"
            step="0.1"
            name="rating"
            placeholder="Rating (0-10)"
            className="input"
            required
          />
          <input
            type="number"
            name="duration"
            placeholder="Duration (minutes)"
            className="input"
            required
          />
          <input
            name="language"
            placeholder="Language"
            className="input"
            required
          />
          <input
            name="country"
            placeholder="Country"
            className="input"
            required
          />
          <input
            name="posterUrl"
            placeholder="Poster Image URL"
            className="input md:col-span-2"
            required
          />
          <textarea
            name="plotSummary"
            placeholder="Plot Summary"
            rows="4"
            className="input md:col-span-2"
            required
          ></textarea>

          <button
            disabled={loading}
            className="md:col-span-2 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            {loading ? "Adding Movie..." : "Add Movie"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMovie;
