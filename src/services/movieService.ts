import type { Movie } from "../types/movie";
import axios from "axios";

const API_TOKEN = import.meta.env.VITE_TMDB_TOKEN;

axios.defaults.baseURL = "https://api.themoviedb.org/3";
axios.defaults.headers.common["Authorization"] = `Bearer ${API_TOKEN}`;

interface MoviesResponse {
  results: Movie[];
  page: number;
  total_pages: number;
}

async function fetchMovies(
  query: string,
  page: number = 1
): Promise<MoviesResponse> {
  const params = {
    query,
    page,
  };
  const response = await axios.get<MoviesResponse>("/search/movie", { params });
  return response.data;
}
export default fetchMovies;
