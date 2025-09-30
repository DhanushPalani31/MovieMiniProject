import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import { fetchMovies, fetchMovieDetails } from "../api.js";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("Batman");
  const [filters, setFilters] = useState({ genre: "", year: "", rating: 0 });
  const [ratings, setRatings] = useState(() => {
    const saved = localStorage.getItem("movieRatings");
    return saved ? JSON.parse(saved) : {};
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    localStorage.setItem("movieRatings", JSON.stringify(ratings));
  }, [ratings]);

  useEffect(() => {
    const fetchMoviesWithDetails = async () => {
      setLoading(true);
      try {
        const searchResults = await fetchMovies(searchQuery);
        const moviesFull = await Promise.all(
          searchResults.map((movie) => fetchMovieDetails(movie.imdbID))
        );
        setMovies(moviesFull);
      } catch (error) {
        console.error(error);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };
    fetchMoviesWithDetails();
  }, [searchQuery]);

  const filteredMovies = movies.filter((movie) => {
    const titleMatch = movie.Title.toLowerCase().includes(searchQuery.toLowerCase());

    const genreMatch = filters.genre
      ? movie.Genre.split(",").map((g) => g.trim().toLowerCase()).includes(filters.genre.toLowerCase())
      : true;

    const yearMatch = filters.year ? movie.Year === filters.year : true;

    const ratingMatch = filters.rating ? (ratings[movie.imdbID] || 0) >= Number(filters.rating) : true;

    return titleMatch && genreMatch && yearMatch && ratingMatch;
  });

  return (
    <div className="container mx-auto p-6">
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Filter filters={filters} setFilters={setFilters} />

      {loading ? (
        <p className="text-center mt-10">Loading movies...</p>
      ) : filteredMovies.length > 0 ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMovies.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              avgRating={ratings[movie.imdbID]}
              onRate={(rating) => setRatings({ ...ratings, [movie.imdbID]: rating })}
            />
          ))}
        </div>
      ) : (
        <p className="text-center mt-10 text-gray-500">No movies found.</p>
      )}
    </div>
  );
};

export default Home;
