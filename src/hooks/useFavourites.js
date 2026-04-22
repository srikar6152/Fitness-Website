import { useState, useEffect } from 'react';

export const useFavourites = () => {
  const [favourites, setFavourites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ff_favourites') || '[]');
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('ff_favourites', JSON.stringify(favourites));
  }, [favourites]);

  const toggleFavourite = (exercise) => {
    setFavourites(prev =>
      prev.find(f => f.id === exercise.id)
        ? prev.filter(f => f.id !== exercise.id)
        : [...prev, exercise]
    );
  };

  const isFavourite = (id) => favourites.some(f => f.id === id);

  return { favourites, toggleFavourite, isFavourite };
};
