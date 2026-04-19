import React, { useEffect, useState } from "react";

function MovieCard({ movie }) {
  return (
    <div className="text-white">
      <div className="relative">
        <img
          src={movie.card_picture}
          alt={movie.title}
          className="rounded-xl w-full h-[260px] object-cover"
        />
        <div className="absolute bottom-2 right-2 flex gap-2 text-xs">
          <span className="bg-black/70 px-2 py-1 rounded">👁</span>
          <span className="bg-black/70 px-2 py-1 rounded text-red-500">❤</span>
        </div>
      </div>

      <h3 className="mt-2 text-sm font-medium">{movie.title}</h3>
      <p className="text-gray-400 text-xs">{movie.year}</p>

      <div className="flex items-center justify-between mt-2">
        <span className="bg-yellow-500 text-black text-xs px-2 py-1 rounded">
          IMDb
        </span>
        <span className="text-yellow-400 text-sm">⭐ {movie.rating}</span>
      </div>
    </div>
  );
}

export default function MovieGrid() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://mocki.io/v1/6cc73696-145c-49ea-821b-53abd1250d85")
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="bg-black text-white flex justify-center items-center min-h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen px-6 py-10">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {movies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <button className="bg-yellow-500 text-black px-6 py-2 rounded-full font-medium hover:opacity-90">
          Show More
        </button>
      </div>
    </div>
  );
}
