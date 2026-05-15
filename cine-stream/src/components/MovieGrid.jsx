import MovieCard from "./MovieCard";

const MovieGrid = ({ movies, lastElementRef }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {movies.map((movie, index) => {
        if (movies.length === index + 1) {
          return (
            <div ref={lastElementRef} key={movie.id}>
              <MovieCard movie={movie} />
            </div>
          );
        }

        return (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        );
      })}
    </div>
  );
};

export default MovieGrid;