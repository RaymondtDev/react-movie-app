import { useState, useContext } from "react";
import { Link, Outlet } from "react-router-dom";
import { SlMagnifier } from "react-icons/sl";
import { IconContext } from "react-icons";
import { searchContext, moviesContext } from "../Contexts";
import { searchMovies } from "../../api/api";

function Header() {
  const [display, setDisplay] = useState(false);
  const { search, setSearch } = useContext(searchContext);
  const {setApiData} = useContext(moviesContext);

  async function handleSearch(e) {
    e.preventDefault();
    if (!search.trim()) return;

    try {
      const {data: response} = await searchMovies(search);
      setApiData(response.results);
      console.log(response.results)
    } catch (error) {
      console.error(error.message);
    }

    setSearch("");
  }

  return (
    <IconContext.Provider value={{ color:"white", size:"25px", className:"hover:scale-110" }}>
      <header className="sticky top-0 flex w-full items-center justify-between bg-[var(--header-bg)] px-1.5 py-2 text-white z-50">
        <Link to="/">
          <h1 className="font-bold text-red-500">Movies</h1>
        </Link>
        <form
          className={`h-fit absolute top-full left-0 right-0 mx-auto flex w-fit gap-2.5 pr-3.5 mt-2 bg-[var(--search-bg)] rounded-r-full rounded-l-full origin-top scale-y-0 items-center justify-center transition-all ${display ? "opcaity-1 pointer-events-auto scale-y-100" : "pointer-events-none transform-none opacity-0 transition-none"} sm:pointer-events-auto sm:static sm:scale-y-100 sm:transform-none sm:opacity-100 sm:transition-none`}
          onSubmit={handleSearch}
        >
          <input
            type="text"
            name="search"
            id="search"
            className="rounded-l-full bg-white py-1 pl-2.5 text-black"
            placeholder="Search for movies..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
            }}
          />
          <button
            className="grid aspect-square cursor-pointer place-items-center rounded-r-fulls"
            type="submit"
          >
            <SlMagnifier/>
          </button>
        </form>
        <nav className="flex items-center">
          <button
            className="ml-1.5 grid aspect-square h-fit cursor-pointer place-items-center sm:hidden"
            onClick={() => setDisplay(!display)}
          >
            <SlMagnifier />
          </button>
          <Link to="/favorites">
            <p>Favorites</p>
          </Link>
        </nav>
      </header>
      <Outlet />
    </IconContext.Provider>
  );
}

export default Header;
