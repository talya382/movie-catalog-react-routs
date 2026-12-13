import { movies } from "../data/movies";
import { Link } from "react-router";
function Movies() {
  return (
    <>
      {movies.map((movie) => (
        <Link to={`/movies/${movie.id}`}>
          {movie.title}, {movie.year}, {movie.genre}
        </Link>
      ))}
    </>
  );
}

export default Movies;
