import { useParams , useNavigate} from "react-router";
import { useMovie } from "../data/movies";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
    const { data: movie, isPending, isError, error } = useMovie(id);

  if (isPending) return <p>Loading...</p>;

  if (isError) return <p>{error.message}</p>;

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
