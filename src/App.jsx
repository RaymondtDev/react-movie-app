import { useState, useReducer, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import { getTopRatedMovies } from "../api/api";
import { moviesContext, searchContext } from "./Contexts";
import { MovieProvider } from "./contexts/MoviesContext";

function App() {
  const [apiData, setApiData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  let totalPages;

  useEffect(() => {

    const fetchData = async () => {
      try {
        const {data: response} = await getTopRatedMovies(currentPage);
        setApiData(response.results);
        totalPages = response.total_pages;
      } catch (error) {
        console.error(error.message);
      }
    };

    fetchData();
  }, [currentPage]);

  return (
    <searchContext.Provider value={{ search, setSearch }}>
    <moviesContext.Provider value={{ apiData, setApiData }}>
    <MovieProvider>
    <Routes>
      <Route path="/" element={<Header />}>
        <Route index element={<Home />}/>
        <Route path="favorites" element={<Favorites />}/>
      </Route>
    </Routes>
    </MovieProvider>
    </moviesContext.Provider>
    </searchContext.Provider>
  );
}

export default App;
