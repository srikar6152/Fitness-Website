import React, { useState, useEffect } from 'react';
import ExerciseCard from './ExerciseCard';

const PAGE_SIZE = 12;

export default function ExerciseList({ exercises, loading }) {
  const [page, setPage] = useState(1);

  // Reset to page 1 whenever exercises list changes
  useEffect(() => { setPage(1); }, [exercises]);

  if (loading) {
    return (
      <div className="loader-wrap">
        <div className="loader" />
        <div className="loader-text">Loading exercises...</div>
      </div>
    );
  }

  if (!exercises.length) {
    return (
      <div className="empty">
        <div className="icon">🏋️</div>
        <h3>No exercises found</h3>
        <p>Try a different search term or body part</p>
      </div>
    );
  }

  const totalPages = Math.ceil(exercises.length / PAGE_SIZE);
  const paginated  = exercises.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const scrollToExercises = () => {
    document.getElementById('exercises')?.scrollIntoView({ behavior: 'smooth' });
  };

  const goTo = (p) => { setPage(p); scrollToExercises(); };

  return (
    <>
      <div style={{ padding: '0 48px 16px', color: 'var(--text-muted)', fontSize: 14 }}>
        Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, exercises.length)} of{' '}
        <strong style={{ color: 'var(--accent)' }}>{exercises.length}</strong> exercises
      </div>

      <div className="exercise-grid">
        {paginated.map(ex => <ExerciseCard key={ex.id} exercise={ex} />)}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button className="page-btn" onClick={() => goTo(page - 1)} disabled={page === 1}>‹</button>
          {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
            let p = i + 1;
            if (totalPages > 7) {
              if (page <= 4)       p = i + 1;
              else if (page >= totalPages - 3) p = totalPages - 6 + i;
              else p = page - 3 + i;
            }
            return (
              <button
                key={p}
                className={`page-btn ${p === page ? 'active' : ''}`}
                onClick={() => goTo(p)}
              >
                {p}
              </button>
            );
          })}
          <button className="page-btn" onClick={() => goTo(page + 1)} disabled={page === totalPages}>›</button>
        </div>
      )}
    </>
  );
}
