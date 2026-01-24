import React from "react";
import { useLoaderData } from "react-router";
import MovieCard from "./MovieCard";

const AllMovie = () => {
  const movies = useLoaderData();
  console.log(movies);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">🎬 All Movies</h1>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {movies.map((movie) => (
          <MovieCard movie={movie}></MovieCard>
        ))}
      </div>
    </div>
  );
};

export default AllMovie;
