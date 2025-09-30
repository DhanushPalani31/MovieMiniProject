import React from "react";
import { useNavigate } from "react-router-dom";
import StarRating from "./StarRating";

const MovieCard = ({ movie, avgRating = 0, onRate }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png"}
        alt={movie.Title}
        className="rounded-t w-full h-64 object-cover"
        onClick={() => navigate(`/movie/${movie.imdbID}`)}
      />
      <div className="p-4">
        <h2 className="font-bold text-lg">{movie.Title}</h2>
        <p className="text-sm text-gray-500">{movie.Year}</p>
        <StarRating rating={avgRating} onRate={onRate} />
      </div>
    </div>
  );
};

export default MovieCard;
