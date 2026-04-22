import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchExerciseById, fetchExercisesByBodyPart } from '../services/api';
import YoutubeVideos from '../components/YoutubeVideos';
import ExerciseCard  from '../components/ExerciseCard';
import { useFav }    from '../context/FavouritesContext';

export default function ExercisePage() {
  const { id }       = useParams();
  const navigate     = useNavigate();
  const { toggleFavourite, isFavourite } = useFav();

  const [exercise, setExercise]   = useState(null);
  const [related,  setRelated]    = useState([]);
  const [loading,  setLoading]    = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    fetchExerciseById(id)
      .then(data => {
        setExercise(data);
        return fetchExercisesByBodyPart(data.bodyPart);
      })
      .then(rel => setRelated(rel.filter(e => e.id !== id).slice(0, 6)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="loader-wrap" style={{ minHeight: '60vh' }}>
      <div className="loader" />
      <div className="loader-text">Loading exercise...</div>
    </div>
  );

  if (!exercise) return (
    <div className="empty" style={{ minHeight: '60vh' }}>
      <div className="icon">❌</div>
      <h3>Exercise not found</h3>
    </div>
  );

  const fav = isFavourite(exercise.id);

  return (
    <div className="detail-page">
      <button className="detail-back" onClick={() => navigate(-1)}>
        ← Back
      </button>

      {/* Hero */}
      <div className="detail-hero">
        <div className="detail-img-wrap">
          <img src={exercise.gifUrl} alt={exercise.name} className="detail-img" />
        </div>

        <div className="detail-info">
          <div className="detail-name">{exercise.name}</div>

          <div className="detail-tags">
            <span className="tag tag-body" style={{ fontSize: 13, padding: '5px 14px' }}>
              {exercise.bodyPart}
            </span>
            <span className="tag tag-equip" style={{ fontSize: 13, padding: '5px 14px' }}>
              {exercise.equipment}
            </span>
          </div>

          <div className="detail-meta">
            {[
              { label: 'Target Muscle', value: exercise.target },
              { label: 'Body Part',     value: exercise.bodyPart },
              { label: 'Equipment',     value: exercise.equipment },
              { label: 'Secondary',     value: exercise.secondaryMuscles?.join(', ') || 'N/A' },
            ].map(m => (
              <div className="detail-meta-card" key={m.label}>
                <div className="label">{m.label}</div>
                <div className="value">{m.value}</div>
              </div>
            ))}
          </div>

          <button
            onClick={() => toggleFavourite(exercise)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '12px 24px', borderRadius: 10,
              background: fav ? 'rgba(255,68,68,.15)' : 'var(--surface)',
              border: `1.5px solid ${fav ? 'var(--red)' : 'var(--border)'}`,
              color: fav ? 'var(--red)' : 'var(--text)',
              fontWeight: 600, fontSize: 14, alignSelf: 'flex-start',
              transition: 'all .2s',
            }}
          >
            {fav ? '❤️ Saved' : '🤍 Save Exercise'}
          </button>
        </div>
      </div>

      {/* Instructions */}
      {exercise.instructions?.length > 0 && (
        <div className="detail-instructions">
          <div className="section-header">
            <div className="section-tag">How To Do It</div>
            <h2 className="section-title" style={{ fontSize: 36 }}>INSTRUCTIONS</h2>
          </div>
          {exercise.instructions.map((step, i) => (
            <div className="instruction-step" key={i}>
              <div className="step-num">{i + 1}</div>
              <div className="step-text">{step}</div>
            </div>
          ))}
        </div>
      )}

      {/* YouTube Videos */}
      <div style={{ marginBottom: 64 }}>
        <div className="section-header">
          <div className="section-tag">Learn From The Best</div>
          <h2 className="section-title" style={{ fontSize: 36 }}>VIDEO TUTORIALS</h2>
          <p className="section-subtitle">Watch {exercise.name} tutorials from top fitness channels</p>
        </div>
        <YoutubeVideos exerciseName={exercise.name} />
      </div>

      {/* Related Exercises */}
      {related.length > 0 && (
        <div>
          <div className="section-header">
            <div className="section-tag">Same Body Part</div>
            <h2 className="section-title" style={{ fontSize: 36 }}>RELATED EXERCISES</h2>
          </div>
          <div className="exercise-grid" style={{ padding: 0 }}>
            {related.map(ex => <ExerciseCard key={ex.id} exercise={ex} />)}
          </div>
        </div>
      )}
    </div>
  );
}
