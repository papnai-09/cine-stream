import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

const MovieCard = ({ movie }) => {
  const { favorites, toggleFavorite } =
    useContext(FavoritesContext);

  const isFavorite = favorites.some(
    (fav) => fav.id === movie.id
  );

  const releaseYear = movie.release_date?.split("-")[0] || "N/A";
  const rating = movie.vote_average?.toFixed(1) || "N/A";

  return (
    <div className="movie-card">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="movie-poster"
        loading="lazy"
      />

      <div className="movie-info">
        <div className="movie-header">
          <h2 className="movie-title">{movie.title}</h2>
          <button
            onClick={() => toggleFavorite(movie)}
            className={`favorite-btn ${isFavorite ? "active" : ""}`}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            {isFavorite ? "❤️" : "🤍"}
          </button>
        </div>

        <div className="movie-meta">
          <span className="release-year">{releaseYear}</span>
          <span className="rating">⭐ {rating}</span>
        </div>

        <p className="movie-overview">
          {movie.overview || "No description available."}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;