import React from 'react';

export default function Footer() {
  return (
    <footer>
      <div className="brand">FIT<span>FORGE</span></div>
      <p>Built with ExerciseDB & YouTube API · React.js</p>
      <p style={{ fontSize: 12 }}>© {new Date().getFullYear()} FitForge. All rights reserved.</p>
    </footer>
  );
}
