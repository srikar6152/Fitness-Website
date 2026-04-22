import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useFav } from '../context/FavouritesContext';

export default function Navbar() {
  const { favourites } = useFav();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        FIT<span>FORGE</span>
      </Link>

      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
          Home
        </NavLink>
        <NavLink to="/favourites" className={({ isActive }) => isActive ? 'active' : ''}>
          Favourites {favourites.length > 0 && `(${favourites.length})`}
        </NavLink>
        <a href="#exercises">Exercises</a>
        <button className="navbar-cta" onClick={() => navigate('/#exercises')}>
          Start Training
        </button>
      </div>
    </nav>
  );
}
