import React, { useState } from "react";
import { useLoaderData, useNavigate } from "react-router";

const EditMovie = () => {
  const movie = useLoaderData();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(movie || {});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`http://localhost:3000/movie/${movie._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        navigate(`/movie-updated/${movie._id}`); // 🔥 Success page
      } else {
        alert("❌ Failed to update movie");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1); // আগের পেজে যাবে
    // অথবা:
    // navigate(`/movie/${movie._id}`);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-12">
      <div className="max-w-3xl mx-auto bg-gray-800 p-8 rounded-xl shadow-lg">
        {/* 🔙 Back Button */}
        <button
          onClick={handleBack}
          className="mb-6 inline-flex items-center gap-2 text-gray-300 hover:text-orange-500 transition"
        >
          ← Back
        </button>

        <h1 className="text-3xl font-bold mb-6">✏️ Edit Movie</h1>

        <form onSubmit={handleUpdate} className="space-y-4">
          {[
            ["title", "Title"],
            ["posterUrl", "Poster URL"],
            ["genre", "Genre"],
            ["releaseYear", "Release Year"],
            ["rating", "Rating"],
            ["duration", "Duration"],
            ["director", "Director"],
            ["cast", "Cast"],
            ["language", "Language"],
            ["country", "Country"],
          ].map(([key, label]) => (
            <div key={key}>
              <label className="block mb-1">{label}</label>
              <input
                type="text"
                name={key}
                value={formData[key] || ""}
                onChange={handleChange}
                className="w-full p-2 rounded bg-gray-700 outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </div>
          ))}

          <div>
            <label className="block mb-1">Plot Summary</label>
            <textarea
              name="plotSummary"
              value={formData.plotSummary || ""}
              onChange={handleChange}
              className="w-full p-2 rounded bg-gray-700 outline-none focus:ring-2 focus:ring-yellow-500"
              rows="4"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold transition ${
              loading
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-yellow-500 hover:bg-yellow-600 text-black"
            }`}
          >
            {loading ? "⏳ Updating..." : "💾 Update Movie"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditMovie;
