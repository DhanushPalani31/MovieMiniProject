const API_KEY = '2a55849e';
const BASE_URL = 'https://www.omdbapi.com/';

export const fetchMovies = async (query) => {
  const res = await fetch(`${BASE_URL}?s=${query}&apikey=${API_KEY}`);
  const data = await res.json();
  return data.Search || [];
};

export const fetchMovieDetails = async (id) => {
  const res = await fetch(`${BASE_URL}?i=${id}&apikey=${API_KEY}`);
  return await res.json();
};
