import { createContext, useContext } from "react"

export const FavouritesContext = createContext();

export function useAdmin(){
  return useContext(FavouritesContext);
};