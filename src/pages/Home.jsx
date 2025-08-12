import { React, useContext } from "react";
import MovieCard from "../components/MovieCard";
import { moviesContext, searchContext } from "../Contexts";

function Home() {
  const {apiData} = useContext(moviesContext);
  const { search, setSearch } = useContext(searchContext);

  return (
    <main>
      <div className="grid grid-cols-2 auto-rows-[calc(160px*1.5)_auto_auto] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 bg-[var(--primary-bg)] p-2 gap-2 m-auto w-fit">
        {apiData.map(movie => 
          <MovieCard movieData={movie} key={movie.id}/>
        )}
      </div>
    </main>
  );
}

export default Home;