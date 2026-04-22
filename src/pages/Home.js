import React, { useState, useEffect, useCallback } from 'react';
import HeroSection   from '../components/HeroSection';
import SearchBar     from '../components/SearchBar';
import BodyPartList  from '../components/BodyPartList';
import ExerciseList  from '../components/ExerciseList';
import { fetchExercisesByBodyPart, searchExercises } from '../services/api';

export default function Home() {
  const [exercises,   setExercises]   = useState([]);
  const [loading,     setLoading]     = useState(false);
  const [bodyPart,    setBodyPart]    = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const loadExercises = useCallback(async (part) => {
    setLoading(true);
    setSearchQuery('');
    try {
      const data = await fetchExercisesByBodyPart(part);
      setExercises(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadExercises('all'); }, [loadExercises]);

  const handleBodyPartSelect = (part) => {
    setBodyPart(part);
    loadExercises(part);
  };

  const handleSearch = async (query) => {
    setLoading(true);
    setBodyPart('all');
    setSearchQuery(query);
    try {
      const data = await searchExercises(query);
      setExercises(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }

    document.getElementById('exercises')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToExercises = () => {
    document.getElementById('exercises')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <HeroSection onExplore={scrollToExercises} />
      <SearchBar onSearch={handleSearch} />

      <div style={{ padding: '32px 48px 16px' }}>
        <div className="section-tag">Filter by Body Part</div>
        {searchQuery && (
          <div style={{ marginTop: 8, color: 'var(--text-muted)', fontSize: 14 }}>
            Results for "<strong style={{ color: 'var(--text)' }}>{searchQuery}</strong>"
            <button
              onClick={() => loadExercises('all')}
              style={{
                marginLeft: 12, background: 'none', color: 'var(--accent)',
                fontSize: 13, fontWeight: 600, textDecoration: 'underline'
              }}
            >
              Clear
            </button>
          </div>
        )}
      </div>

      <BodyPartList selected={bodyPart} onSelect={handleBodyPartSelect} />
      <ExerciseList exercises={exercises} loading={loading} />
    </>
  );
}
