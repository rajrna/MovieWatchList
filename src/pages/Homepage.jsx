import MovieCard from "../components/MovieCard";
import { useState } from "react";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const movies = [
    { id: 1, title: "Inception", release_date: 2010, poster: "inception.jpg" },
    { id: 2, title: "The Matrix", release_date: 1999, poster: "matrix.jpg" },
    {
      id: 3,
      title: "Interstellar",
      release_date: 2014,
      poster: "interstellar.jpg",
    },
    {
      id: 4,
      title: "The Dark Knight",
      release_date: 2008,
      poster: "dark_knight.jpg",
    },
    {
      id: 5,
      title: "Pulp Fiction",
      release_date: 1994,
      poster: "pulp_fiction.jpg",
    },
  ];

  const handleSearch = (e) => {
    alert(`Searching for: ${searchTerm}`);
    e.preventDefault();
  };
  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search movies..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>
      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
