export async function getMovies() {
  const res = await fetch("http://localhost:3001/movies");

  if (!res.ok) {
    throw new Error("Failed to fetch movies");
  }

  return res.json();
}
export async function getMovie(id) {
  const res = await fetch(`http://localhost:3001/movies/${id}`);

  if (!res.ok) {
    throw new Error("Failed to fetch movie");
  }

  return res.json();
}
export async function createMovie(movie) {
  const res = await fetch("http://localhost:3001/movies", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(movie)
  });

  if (!res.ok) {
    throw new Error("Failed to create movie");
  }

  return res.json();
}