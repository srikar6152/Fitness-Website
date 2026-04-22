import React from 'react';
import { useFav } from '../context/FavouritesContext';
import ExerciseCard from '../components/ExerciseCard';

export default function FavouritesPage() {
  const { favourites } = useFav();

  return (
    <div className="favs-page">
      <div className="section-header">
        <div className="section-tag">Your Collection</div>
        <h1 className="section-title">SAVED EXERCISES</h1>
        <p className="section-subtitle">{favourites.length} exercise(s) saved</p>
      </div>

      {favourites.length === 0 ? (
        <div className="empty">
          <div className="icon">🤍</div>
          <h3>No favourites yet</h3>
          <p>Tap the heart on any exercise to save it here</p>
        </div>
      ) : (
        <div className="exercise-grid" style={{ padding: 0, marginTop: 32 }}>
          {favourites.map(ex => <ExerciseCard key={ex.id} exercise={ex} />)}
        </div>
      )}
    </div>
  );
}
