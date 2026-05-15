import { useContext } from "react";
import { FavoritesContext } from "../context/FavoritesContext";

import MovieGrid from "../components/MovieGrid";

const Favorites = () => {
  const { favorites } = useContext(FavoritesContext);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        My Favorites
      </h1>

      <MovieGrid movies={favorites} />
    </div>
  );
};

export default Favorites;