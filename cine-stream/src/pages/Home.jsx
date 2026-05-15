import { useEffect, useState } from "react";
import {
  fetchPopularMovies,
  searchMovies,
} from "../api/tmdb";

import SearchBar from "../components/SearchBar";
import MovieGrid from "../components/MovieGrid";

import useDebounce from "../hooks/useDebounce";
import useInfiniteScroll from "../hooks/useInfiniteScroll";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const debouncedQuery = useDebounce(query, 500);

  const loadMovies = async () => {
    setIsLoading(true);
    try {
      let data;

      if (debouncedQuery) {
        data = await searchMovies(debouncedQuery, page);
      } else {
        data = await fetchPopularMovies(page);
      }

      setMovies((prev) => [...prev, ...data.results]);
    } catch (error) {
      console.error("Error loading movies:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setMovies([]);
    setPage(1);
  }, [debouncedQuery]);

  useEffect(() => {
    loadMovies();
  }, [page, debouncedQuery]);

  const lastElementRef = useInfiniteScroll(() => {
    setPage((prev) => prev + 1);
  });

  return (
    <div className="home-container">
      <SearchBar
        value={query}
        onChange={setQuery}
      />

      <div className="movies-section">
        <h2 className="section-title">
          {query ? `Search Results for "${query}"` : "Popular Movies"}
        </h2>
        <MovieGrid
          movies={movies}
          lastElementRef={lastElementRef}
        />
      </div>
    </div>
  );
};

export default Home;