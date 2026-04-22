import React, { createContext, useContext } from 'react';
import { useFavourites } from '../hooks/useFavourites';

const FavCtx = createContext(null);

export const FavouritesProvider = ({ children }) => {
  const fav = useFavourites();
  return <FavCtx.Provider value={fav}>{children}</FavCtx.Provider>;
};

export const useFav = () => useContext(FavCtx);
