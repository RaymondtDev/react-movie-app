import {createContext, useContext, useState, useReducer, useEffect} from 'react';

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_FAVORITES":
      return [...state, action.payload];
    case "REMOVE_FROM_FAVORITES":
      return state.filter(movie => movie.id !== action.payload.id);
    case "IS_FAVORITE":
      return state.some(movie => movie.id === action.payload.id);
    default:
      return state;
  }
}

export const MovieProvider = ({children}) => {
  const [favorites, dispatch] = useReducer(reducer, []);
  const [favoritesList, setFavoritesList] = useState([]);

  useEffect(() => {
    const storedFavorites = localStorage.getItem("favorites");

    if (storedFavorites) setFavoritesList(JSON.parse(storedFavorites));
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favoritesList))
  }, [favoritesList]);

  const addToFavorites = (movie) => {
    setFavoritesList(prev => [...prev, movie]);
  };

  const removeFromFavorites = (movieId) => {
    setFavoritesList(prev => prev.filter(movie => movie.id !== movieId));
  };

  const isFavorite = (movieId) => {
    return favoritesList.some(movie => movie.id === movieId);
  };

  const value = {
    favorites,
    dispatch,
    favoritesList,
    addToFavorites,
    removeFromFavorites,
    isFavorite
  }

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  )
}