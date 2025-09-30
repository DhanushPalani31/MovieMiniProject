import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchMovieDetails } from "../api.js";
import StarRating from "./StarRating";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [userRating, setUserRating] = useState(() => {
    const saved = localStorage.getItem("movieRatings");
    const ratings = saved ? JSON.parse(saved) : {};
    return ratings[id] || 0;
  });

  useEffect(() => {
    fetchMovieDetails(id).then(setMovie);
  }, [id]);

  useEffect(() => {
    const saved = localStorage.getItem("movieRatings");
    const ratings = saved ? JSON.parse(saved) : {};
    ratings[id] = userRating;
    localStorage.setItem("movieRatings", JSON.stringify(ratings));
  }, [userRating, id]);

  if (!movie) return <p className="text-center mt-10">Loading movie details...</p>;

  return (
    <div className="container mx-auto p-6 flex flex-col md:flex-row gap-6">
      <div className="md:w-1/3 flex-shrink-0">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png"}
          alt={movie.Title}
          className="rounded shadow-lg w-full object-cover"
        />
      </div>
      <div className="flex-1 space-y-4">
        <h1 className="text-3xl font-bold">{movie.Title}</h1>
        <p><span className="font-semibold">Year:</span> {movie.Year}</p>
        <p><span className="font-semibold">Genre:</span> {movie.Genre}</p>
        <p><span className="font-semibold">Director:</span> {movie.Director}</p>
        <p><span className="font-semibold">Actors:</span> {movie.Actors}</p>
        <p><span className="font-semibold">Language:</span> {movie.Language}</p>
        <p><span className="font-semibold">Runtime:</span> {movie.Runtime}</p>
        <p><span className="font-semibold">IMDB Rating:</span> {movie.imdbRating}</p>
        <p><span className="font-semibold">Plot:</span> {movie.Plot}</p>
        <div className="flex items-center gap-4">
          <span className="font-semibold">Your Rating:</span>
          <StarRating rating={userRating} onRate={setUserRating} />
        </div>
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default MovieDetails;
