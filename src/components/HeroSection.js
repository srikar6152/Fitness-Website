import React from 'react';

export default function HeroSection({ onExplore }) {
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-grid" />

      <div className="hero-content">
        <div className="hero-tag fade-up">
          <span>⚡</span> 1,300+ Exercises Available
        </div>

        <h1 className="fade-up delay-1">
          BUILD YOUR<br />
          <em>BEST</em><br />
          BODY
        </h1>

        <p className="fade-up delay-2">
          Search exercises by muscle group, equipment, or name.
          Watch HD tutorials and build your perfect workout routine.
        </p>

        <div className="hero-actions fade-up delay-3">
          <button className="btn-accent" onClick={onExplore}>
            Explore Exercises →
          </button>
          <button className="btn-ghost" onClick={onExplore}>
            View Tutorials
          </button>
        </div>

        <div className="hero-stats fade-up delay-4">
          {[
            { num: '1300+', lbl: 'Exercises' },
            { num: '10+',   lbl: 'Body Parts' },
            { num: '20+',   lbl: 'Equipment Types' },
            { num: 'HD',    lbl: 'Video Tutorials' },
          ].map(s => (
            <div className="hero-stat" key={s.lbl}>
              <div className="num">{s.num}</div>
              <div className="lbl">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
