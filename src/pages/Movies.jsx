import { useState } from "react";
import { Link } from "react-router";
import { useMovies, useCreateMovie } from "../data/movies";

function Movies() {
  const { data: movies, isPending, isError } = useMovies();

  const createMovieMutation = useCreateMovie();

  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [genre, setGenre] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    createMovieMutation.mutate({
      title,
      year: Number(year),
      genre,
    });

    setTitle("");
    setYear("");
    setGenre("");
  }

  if (isPending) return <p>Loading...</p>;

  if (isError) return <p>Failed to load movies</p>;

  return (
    <>
      <h2>הוספת סרט חדש</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="שם הסרט"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="שנה"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          required
        />

        <input
          placeholder="ז'אנר"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          required
        />

        <button type="submit" disabled={createMovieMutation.isPending}>
          {createMovieMutation.isPending ? "Saving..." : "הוסף סרט"}
        </button>
      </form>

      {createMovieMutation.isError && <p>שגיאה בהוספת הסרט</p>}

      {movies.map((movie) => (
        <div key={movie.id}>
          <Link to={`/movies/${movie.id}`}>
            {movie.title}, {movie.year}, {movie.genre}
          </Link>
        </div>
      ))}
    </>
  );
}

export default Movies;
