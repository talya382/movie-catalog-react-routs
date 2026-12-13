import { useParams } from "react-router";
import { movies } from "../data/movies";
import { useNavigate } from "react-router";
function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((movie) => movie.id === Number(id));

  if (!movie) {
    return <h2>Movie not found</h2>;
  }

  return (
    <div>
      <h1>{movie.title}</h1>
      <p>{movie.year}</p>
      <p>{movie.genre}</p>
      <button onClick={() => navigate(-1)}>חזרה</button>
    </div>
  );
}

export default MovieDetails;
