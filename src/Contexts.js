import { createContext, useContext } from "react";

export const moviesContext = createContext(null);
export const searchContext = createContext("");
export const favoritesContext = createContext([]);