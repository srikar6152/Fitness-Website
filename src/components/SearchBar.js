import React, { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <div className="search-section" id="exercises">
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div className="section-tag">Find Your Exercise</div>
        <h2 className="section-title" style={{ fontSize: 36 }}>
          SEARCH 1,300+ MOVES
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: 15, marginTop: 8 }}>
          Search by name, muscle group, or equipment
        </p>
      </div>

      <form className="search-wrapper" onSubmit={handleSearch}>
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          type="text"
          placeholder="e.g. bench press, biceps, dumbbells..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>
    </div>
  );
}
