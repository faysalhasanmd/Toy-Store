import React, { useEffect, useState } from "react";
import Loading from "../../Loading/Loading";

const Statistics = () => {
  const [totalMovies, setTotalMovies] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // 🎬 Movies count
        const movieRes = await fetch("http://localhost:3000/movie");
        const movies = await movieRes.json();
        setTotalMovies(movies.length);

        // 👤 Users count
        const userRes = await fetch("http://localhost:3000/users");
        const userData = await userRes.json();
        setTotalUsers(userData.length);

        setLoading(false);
      } catch (err) {
        console.error("Stats fetch error:", err);
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="py-20 text-center text-gray-400">
        <Loading></Loading>
      </div>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Platform Statistics
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
          {/* Total Movies */}
          <div className="bg-white rounded-xl shadow p-8">
            <h3 className="text-5xl font-bold text-indigo-600">
              {totalMovies}
            </h3>
            <p className="mt-2 text-gray-500">Total Movies</p>
          </div>

          {/* Total Users */}
          <div className="bg-white rounded-xl shadow p-8">
            <h3 className="text-5xl font-bold text-indigo-600">{totalUsers}</h3>
            <p className="mt-2 text-gray-500">Total Users</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Statistics;
