import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useFav } from '../context/FavouritesContext';

export default function ExerciseCard({ exercise }) {
  const navigate = useNavigate();
  const { toggleFavourite, isFavourite } = useFav();
  const fav = isFavourite(exercise.id);

  const handleFav = (e) => {
    e.stopPropagation();
    toggleFavourite(exercise);
  };

  return (
    <div
      className="exercise-card"
      onClick={() => navigate(`/exercise/${exercise.id}`)}
    >
      <div className="exercise-card-img-wrap">
        <img
          src={exercise.gifUrl}
          alt={exercise.name}
          className="exercise-card-img"
          loading="lazy"
        />
      </div>

      <button
        className={`fav-btn ${fav ? 'active' : ''}`}
        onClick={handleFav}
        title={fav ? 'Remove from favourites' : 'Add to favourites'}
      >
        {fav ? '❤️' : '🤍'}
      </button>

      <div className="exercise-card-body">
        <div className="exercise-card-tags">
          <span className="tag tag-body">{exercise.bodyPart}</span>
          <span className="tag tag-equip">{exercise.equipment}</span>
        </div>
        <div className="exercise-card-name">{exercise.name}</div>
        <div className="exercise-card-target">Target: {exercise.target}</div>
      </div>
    </div>
  );
}
