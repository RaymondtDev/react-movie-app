import CarouselCard from "../components/Carousel";
import MovieCard from "../components/MovieCard";
import { useMovieContext } from "../contexts/MoviesContext";

function Favorites() {
  const {favoritesList} = useMovieContext();

  if (favoritesList.length > 0) {
    return (
      <main>
        <div className="m-auto grid w-fit auto-rows-[calc(160px*1.5)_auto_auto] grid-cols-2 gap-2 bg-[var(--primary-bg)] p-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {favoritesList.map((movie) => (
            <MovieCard movieData={movie} key={movie.id} />
          ))}
        </div>
      </main>
    );
  }

  return (
    <main className="text-white flex flex-col items-center justify-center size-full">
      <h1>No Favorite Movies Yet...</h1>
    </main>
  );
}

export default Favorites;
