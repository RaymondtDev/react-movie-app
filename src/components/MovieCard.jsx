import { FiHeart } from "react-icons/fi";
import { IconContext } from "react-icons";
import { useMovieContext } from "../contexts/MoviesContext";

function MovieCard({ movieData }) {
  const {addToFavorites,removeFromFavorites,isFavorite} = useMovieContext();
  const favorite = isFavorite(movieData.id);

  const onFavClick = (e) => {
    e.preventDefault();
    if (favorite) removeFromFavorites(movieData.id)
    else addToFavorites(movieData)
  }

  return (
    <IconContext.Provider value={{ size: "25px" }}>
      <div className="grid bg-[var(--card-bg)] text-white w-40 rounded-lg shadow shadow-gray-800 row-span-3 grid-rows-subgrid">
        <div className="relative w-40 min-w-40">
          <img src={`https://image.tmdb.org/t/p/w500${movieData.poster_path}`} alt={movieData.original_title} className="w-full min-h-[calc(160px*1.5)] h-[calc(160px*1.5)] rounded-lg"/>
          <div className="absolute w-full h-full top-0">
            <button
              className="grid aspect-square h-10 cursor-pointer place-items-center transition hover:scale-110 float-right"
              onClick={onFavClick}
            >
              <FiHeart className={`${favorite ? "fill-red-600 text-red-600":""}`}/>
            </button>
          </div>
        </div>
        <div className="grid row-span-2 grid-rows-subgrid py-2 px-1.5">
          <h3 className="text-[.90rem] font-bold">{movieData.title}</h3>
          <p>{movieData.release_date?.split("-")[0]}</p>
        </div>
      </div>
    </IconContext.Provider>
  );
}

export default MovieCard;
