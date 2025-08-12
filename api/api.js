import axios from 'axios';

const API = axios.create({
  baseURL: 'https://api.themoviedb.org/3'
});

const API_KEY = import.meta.env.VITE_API_KEY;

export const getTopRatedMovies = (page) => API.get(`/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`);

export const searchMovies = (query) => API.get(`search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`);