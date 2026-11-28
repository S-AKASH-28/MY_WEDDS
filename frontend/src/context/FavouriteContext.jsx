import { createContext, useContext, useState } from 'react';

const FavouriteContext = createContext();

export function FavouriteProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const toggleFavourite = (team) => {
    setFavourites((current) => {
      const alreadySaved = current.some(
        (item) => item.id === team.id
      );

      if (alreadySaved) {
        return current.filter((item) => item.id !== team.id);
      }

      return [...current, team];
    });
  };

  const isFavourite = (id) => {
    return favourites.some((team) => team.id === id);
  };

  return (
    <FavouriteContext.Provider
      value={{ favourites, toggleFavourite, isFavourite }}
    >
      {children}
    </FavouriteContext.Provider>
  );
}

export function useFavourites() {
  return useContext(FavouriteContext);
}