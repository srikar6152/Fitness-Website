import React, { useEffect, useState } from 'react';
import { fetchBodyPartList } from '../services/api';

const ICONS = {
  all: '💪', back: '🔙', cardio: '🏃', chest: '🫀',
  'lower arms': '💪', 'lower legs': '🦵',
  neck: '🔝', shoulders: '🏋️',
  'upper arms': '💪', 'upper legs': '🦵',
  waist: '⭕',
};

export default function BodyPartList({ selected, onSelect }) {
  const [bodyParts, setBodyParts] = useState(['all']);

  useEffect(() => {
    fetchBodyPartList()
      .then(data => setBodyParts(['all', ...data]))
      .catch(() => setBodyParts(['all', 'back', 'cardio', 'chest', 'shoulders', 'upper arms', 'upper legs', 'waist']));
  }, []);

  return (
    <div className="body-part-list">
      {bodyParts.map(part => (
        <button
          key={part}
          className={`body-part-chip ${selected === part ? 'active' : ''}`}
          onClick={() => onSelect(part)}
        >
          <span style={{ marginRight: 6 }}>{ICONS[part] || '🏋️'}</span>
          {part === 'all' ? 'All Exercises' : part}
        </button>
      ))}
    </div>
  );
}
