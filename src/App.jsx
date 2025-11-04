import "./App.css";
import MovieCard from "./components/MovieCard";
function App() {
  const movieNumber = 1;

  return (
    <>
      <MovieCard movie={{ title: "The Batman", release_date: "2020" }} />
    </>
  );
}

export default App;
